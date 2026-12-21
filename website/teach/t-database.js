// Relational Databases (entities, keys, ER diagrams, normalisation to 3NF, SQL, transactions) — STEM Arcade Teacher Board topic.
// One file = one topic: scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. All data is fictional; SQL on the canvas is plain text, never run.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='database', tx0=TB.tr(ID);
const LG=()=>(window.TEACH&&window.TEACH.lang)||'en', NL=()=>/^(hi|te|ta|kn)$/.test(LG());
// code stays code: in hi/te/ta/kn a word joiner (U+2060) sits inside Latin keywords so they are not read as untranslated English
const WJ=w=>w.replace(/([A-Za-z]{2})(?=[A-Za-z])/g,'$1\u2060');
const JA=s=>String(s).replace(/[A-Za-z]{3,}/g,WJ), JN=s=>NL()?JA(s):String(s);
// all=true marks code: joined in every language but English, so code identical to the English code is not read as untranslated text
const J=(s,all)=>all?(LG()==='en'?String(s):JA(s)):(NL()?String(s).replace(/\b[A-Z]{3,}\b/g,WJ):String(s));
const tx=(k,v)=>J(tx0(k,v),/^k\./.test(k));
const txt=(c,s,x,y,col,size,al,mw)=>{ c.fillStyle=col; c.font='800 '+size+'px '+CF; c.textAlign=al||'center'; c.textBaseline='middle'; c.fillText(s,x,y,mw); };
const MODES=['🗂️ ▦ 🔑','🔗 1 : ∞','🧹 1NF → 3NF','🔎 ⋈ Σ','🔁 ✔ / ↩'], md=v=>Math.max(0,MODES.indexOf(v));
const MK=[72,58,91,66,84,49,77,95,63,88,54,70], FM=['12A','12B','12A','13C','12B','13C','12A','13C','12B','12A','13C','12B'];
const G=[12,5,21,3,17,8,0,25,14,9,6,19,2,11,23,7,15,4,10,18];
const IDN={
 en:{Pupil:'Pupil',PupilID:'PupilID',Name:'Name',Mark:'Mark',Form:'Form',FormID:'FormID',Tutor:'Tutor',Member:'Member',MemberID:'MemberID',Book:'Book',BookID:'BookID',Loan:'Loan',Due:'Due',Title:'Title',
  Player:'Player',Team:'Team',TeamID:'TeamID',Goals:'Goals',Train:'Train',Free:'Free',TrainNo:'TrainNo',Booking:'Booking',Seats:'Seats',
  Order:'Orders',OrderID:'OrderID',Date:'Date',CustomerID:'CustomerID',CustName:'CustName',Town:'Town',ProductID:'ProductID',PName:'PName',Price:'Price',Qty:'Qty',Customer:'Customer',Product:'Product',OrderLine:'OrderLine'},
 es:{Pupil:'Alumno',PupilID:'AlumnoID',Name:'Nombre',Mark:'Nota',Form:'Grupo',FormID:'GrupoID',Tutor:'Tutor',Member:'Socio',MemberID:'SocioID',Book:'Libro',BookID:'LibroID',Loan:'Prestamo',Due:'Vence',Title:'Titulo',
  Player:'Jugador',Team:'Equipo',TeamID:'EquipoID',Goals:'Goles',Train:'Tren',Free:'Libres',TrainNo:'TrenNum',Booking:'Reserva',Seats:'Plazas',
  Order:'Pedidos',OrderID:'PedidoID',Date:'Fecha',CustomerID:'ClienteID',CustName:'NomCliente',Town:'Ciudad',ProductID:'ProductoID',PName:'NomProd',Price:'Precio',Qty:'Cant',Customer:'Cliente',Product:'Producto',OrderLine:'LineaPedido'}};
const I=()=>IDN[LG()==='es'?'es':'en'];
const SQL=(m,r)=>{ const d=I(); return [
 [`CREATE TABLE ${d.Form} (`,`  ${d.FormID} CHAR(3) PRIMARY KEY,`,`  ${d.Tutor} VARCHAR(30));`,`CREATE TABLE ${d.Pupil} (`,`  ${d.PupilID} INT PRIMARY KEY,`,`  ${d.Name} VARCHAR(30) NOT NULL,`,`  ${d.Mark} INT CHECK (${d.Mark} BETWEEN 0 AND 100),`,`  ${d.FormID} CHAR(3) REFERENCES ${d.Form}(${d.FormID}));`],
 [`CREATE TABLE ${d.Loan} (`,`  ${d.MemberID} INT REFERENCES ${d.Member},`,`  ${d.BookID} INT REFERENCES ${d.Book},`,`  ${d.Due} DATE,`,`  PRIMARY KEY (${d.MemberID}, ${d.BookID}));`,`SELECT m.${d.Name}, b.${d.Title} FROM ${d.Loan} l`,`  JOIN ${d.Member} m ON l.${d.MemberID} = m.${d.MemberID}`,`  JOIN ${d.Book} b ON l.${d.BookID} = b.${d.BookID};`],
 [`${d.OrderID} → ${d.Date}, ${d.CustomerID}`,`${d.CustomerID} → ${d.CustName}, ${d.Town}`,`${d.ProductID} → ${d.PName}, ${d.Price}`,`(${d.OrderID}, ${d.ProductID}) → ${d.Qty}`,`${d.Customer}(${d.CustomerID}, ${d.CustName}, ${d.Town})`,`${d.Product}(${d.ProductID}, ${d.PName}, ${d.Price})`,`${d.Order}(${d.OrderID}, ${d.Date}, ${d.CustomerID})`,`${d.OrderLine}(${d.OrderID}, ${d.ProductID}, ${d.Qty})`],
 [`SELECT t.${d.Name}, COUNT(*), SUM(p.${d.Goals})`,`FROM ${d.Player} p`,`JOIN ${d.Team} t ON p.${d.TeamID} = t.${d.TeamID}`,`WHERE p.${d.Goals} > ${r.w}`,`GROUP BY t.${d.Name}`,`ORDER BY SUM(p.${d.Goals}) DESC;`,`-- WHERE p.${d.Goals} >`,`   (SELECT AVG(${d.Goals}) FROM ${d.Player})`],
 [`BEGIN TRANSACTION;`,`SELECT ${d.Free} FROM ${d.Train} WHERE ${d.TrainNo} = 12;`,`-- ${d.Free} = ${r.w}, ${r.n} ?`,`UPDATE ${d.Train} SET ${d.Free} = ${d.Free} − ${r.n}`,`  WHERE ${d.TrainNo} = 12;`,`INSERT INTO ${d.Booking} VALUES (12, ${r.n});`,r.n<=r.w?'COMMIT;':'ROLLBACK;']][m]; };
TB.topic({
id:ID, subj:'math', ord:150, short:'🔑 PK · FK · ⋈ · 3NF · Σ',
hint:[],
route:[{re:'relational database|\\bdatabases?\\b|\\bsql\\b|primary key|foreign key|entity[- ]relationship|\\ber diagram|normali[sz]ation to|third normal form|\\b3nf\\b|\\b(1|2)nf\\b|select .* from|inner join|data dictionary|database transaction|acid propert|base de datos|bases de datos|clave primaria|clave for[aá]nea|tercera forma normal|डेटाबेस|प्राथमिक कुंजी|विदेशी कुंजी|सामान्यीकरण|దత్తాంశ నిధి|డేటాబేస్|ప్రాథమిక కీ|విదేశీ కీ|தரவுத்தளம்|முதன்மைச் சாவி|அயல் சாவி|ದತ್ತಸಂಚಯ|ಡೇಟಾಬೇಸ್|ಪ್ರಾಥಮಿಕ ಕೀಲಿ|ವಿದೇಶಿ ಕೀಲಿ',s:30}],
formula:'PK = unique key · FK → PK · M : N ⇒ link table · 1NF → 2NF → 3NF · SELECT … FROM … JOIN … WHERE … GROUP BY …',
params:{ m:{l:'p.m',choice:MODES}, n:{l:'p.n',u:'',min:1,max:20,step:1}, w:{l:'p.w',u:'',min:0,max:120,step:1} },
examples:[
  {id:'school',set:{m:MODES[0],n:6,w:85}},
  {id:'library',set:{m:MODES[1],n:5,w:30}},
  {id:'shop',set:{m:MODES[2],n:4,w:5}},
  {id:'league',set:{m:MODES[3],n:12,w:10}},
  {id:'train',set:{m:MODES[4],n:4,w:6}}
],
calc(p){ const m=md(p.m), n=Math.round(clamp(+p.n||1,1,20)), w=Math.round(clamp(+p.w||0,0,120));
  const pupils=Math.min(n,12), valid=w<=100;
  const loans=[]; for(let i=0;i<n;i++) loans.push(i%3+1); const L=loans.reduce((a,b)=>a+b,0);
  const lines=L, cust=Math.ceil(n/2), flat=lines*9, norm=cust*3+5*3+n*3+lines*3, rep=lines*4-(cust*2+5*2);
  const pl=G.slice(0,n).map((g,i)=>({id:i+1,t:i%4,g})), hit=pl.filter(x=>x.g>w), byT=[0,1,2,3].map(t=>({t,c:hit.filter(x=>x.t===t).length,s:hit.filter(x=>x.t===t).reduce((a,x)=>a+x.g,0)})).filter(x=>x.c>0).sort((a,b)=>b.s-a.s);
  const avg=pl.reduce((a,x)=>a+x.g,0)/n, above=pl.filter(x=>x.g>avg).length;
  return {m,n,w,pupils,valid,loans,L,nulls:3*n-L,lines,cust,flat,norm,rep,pl,hit,byT,avg,above,ok:n<=w,left:n<=w?w-n:w}; },
vals(p,r,ex){ return this.vals0(p,r,ex).map(([a,b])=>[J(a),J(b)]); },
vals0(p,r,ex){ const m=r.m;
  if(m===0) return [[tx('v.rows'),fmt(r.pupils)],[tx('v.new',{w:fmt(r.w)}),r.valid?tx('c.acc'):tx('c.rej')],[tx('v.keys'),'PK, FK']];
  if(m===1) return [[tx('v.mem'),fmt(r.n)],[tx('v.loans'),fmt(r.L)],[tx('v.nulls'),fmt(r.nulls)]];
  if(m===2) return [[tx('v.orders'),fmt(r.n)],[tx('v.lines'),fmt(r.lines)],[tx('v.flat'),fmt(r.flat)],[tx('v.norm'),fmt(r.norm)]];
  if(m===3) return [[tx('v.players'),fmt(r.n)],[tx('v.where',{w:fmt(r.w)}),fmt(r.hit.length)],[tx('v.groups'),fmt(r.byT.length)],[J('AVG',1),fmt(r.avg,1)]];
  return [[tx('v.free'),fmt(r.w)],[tx('v.ask'),fmt(r.n)],[tx('v.result'),r.ok?tx('w.commit')+' ✔':tx('w.rollback')+' ↩'],[tx('v.after'),fmt(r.left)]]; },
simple(p,r,ex){ const out=[], m=r.m, pl=(n,a,b)=>n+' '+(n===1?a:b);
  if(m===0){ out.push(`A school keeps its pupils in a database table: each row is one pupil, each column one fact (name, mark, form). The board shows ${pl(r.pupils,'pupil','pupils')}.`);
    out.push('A <b>database</b> stores data in tables. Each row has a <b>primary key</b>: an ID no other row shares. A <b>foreign key</b> is an ID that points to a row in another table.');
    out.push('Each pupil has a unique PupilID (the primary key). Their FormID is a foreign key: it points to one row of the Form table, which says who the tutor is.');
    out.push(`A new mark of ${r.w} is ${r.valid?'<b>accepted</b>: it is between 0 and 100.':'<b>rejected</b>: a rule in the table says marks must be between 0 and 100.'} Rules like this keep bad data out.`);
    out.push('Try it: set the new mark above 100. The database refuses it.'); return out; }
  if(m===1){ out.push(`A library has ${pl(r.n,'member','members')} who have borrowed ${pl(r.L,'book','books')} in total.`);
    out.push('One member can borrow many books, and one book is borrowed by many members over time. A middle <b>link table</b> (Loan) stores each member-book pair as one row.');
    out.push(`The Loan table has <b>${r.L} rows</b>, one per loan, each pointing to one member and one book.`);
    out.push(`Without it, a wide table with 3 book slots per member would have ${pl(r.nulls,'empty cell','empty cells')}, and nobody could borrow a 4th book.`);
    out.push('Try it: add members. The Loan table grows one row per loan, with no empty cells.'); return out; }
  if(m===2){ out.push(`A shop has ${pl(r.n,'order','orders')} with ${pl(r.lines,'order line','order lines')} (one line per product bought).`);
    out.push('<b>Normalising</b> splits one big table into smaller ones, so that each fact (like a customer\'s town) is stored only once.');
    out.push(`One big table: ${pl(r.lines,'line','lines')} × 9 columns = <b>${fmt(r.flat)} cells</b>, with customer names and prices repeated again and again.`);
    out.push(`Split into Customer, Product, Order and OrderLine tables: <b>${fmt(r.norm)} cells</b>. ${r.norm<r.flat?'Smaller, and':'Not always smaller, but'} a change (a new town) is made in one place only.`);
    out.push('Try it: add more orders. The repeated data in the big table piles up fast.'); return out; }
  if(m===3){ out.push(`A football league stores ${pl(r.n,'player','players')}, each with a team and a number of goals.`);
    out.push('A <b>query</b> asks the database a question: pick the rows you want, join tables together, group them and add them up.');
    out.push(`Pick players with more than ${r.w} goals: <b>${r.hit.length} of ${r.n}</b>.${r.hit.length?' Join each to their team\'s row to get the team name.':''}`);
    out.push(r.hit.length?`Group by team: ${pl(r.byT.length,'team','teams')}, listed with the biggest total first. (The average for all players is ${fmt(r.avg,1)} goals.)`:`No player scored more than ${r.w}, so the answer is empty. (The average is ${fmt(r.avg,1)} goals.)`);
    out.push('Try it: lower the goals limit. More players pass the test.'); return out; }
  out.push(`A train has ${pl(r.w,'free seat','free seats')}. Someone asks to book ${pl(r.n,'seat','seats')}.`);
  out.push('A <b>transaction</b> is all-or-nothing: either every step happens (commit) or none does (rollback). Then two bookings can never mix up the seat count.');
  out.push(`Check: ${r.n} ${r.ok?'≤':'>'} ${r.w}.`);
  out.push(r.ok?`Enough seats: take ${r.n} off and add the booking, then <b>COMMIT</b>. ${pl(r.left,'seat is','seats are')} left.`:`Not enough seats: <b>ROLLBACK</b>. Nothing changes; there are still ${r.w} free.`);
  out.push('Try it: ask for more seats than are free. The booking is undone completely.'); return out; },
talk(p,r,ex){ const m=r.m, o={n:fmt(r.n),w:fmt(r.w),p:fmt(r.pupils),l:fmt(r.L),z:fmt(r.nulls),li:fmt(r.lines),f:fmt(r.flat),q:fmt(r.norm),h:fmt(r.hit.length),g:fmt(r.byT.length),a:fmt(r.avg,1),b:fmt(r.above),x:fmt(r.left)};
  const t1=m===0?tx(r.valid?'t1.m0':'t1.m0x',o):m===4?tx(r.ok?'t1.m4':'t1.m4x',o):tx('t1.m'+m,o);
  return [t1,tx('t2.m'+m),tx('t3.m'+m),tx('t4.'+ex.id),tx('t5')]; },
grid(c,x,y,cols,rows,cw,rh,hl){ cols.forEach((h,j)=>{ c.fillStyle=THEME.vel; c.fillRect(x+cw.slice(0,j).reduce((a,b)=>a+b,0),y,cw[j]-2,rh-2); txt(c,h,x+cw.slice(0,j).reduce((a,b)=>a+b,0)+cw[j]/2,y+rh/2,'#1e2240',12,'center',cw[j]-6); });
  rows.forEach((row,i)=>row.forEach((v,j)=>{ const xx=x+cw.slice(0,j).reduce((a,b)=>a+b,0), yy=y+(i+1)*rh; c.fillStyle=hl&&hl(i)?'rgba(255,201,77,0.28)':THEME.panel; c.fillRect(xx,yy,cw[j]-2,rh-2); txt(c,String(v),xx+cw[j]/2,yy+rh/2,THEME.ink,12,'center',cw[j]-6); })); },
box(c,x,y,w,name,rows,hi){ const h=28+rows.length*20; c.fillStyle=THEME.panel; rr(c,x,y,w,h,8); c.fill(); c.strokeStyle=hi?THEME.gold:THEME.muted; c.lineWidth=hi?3:1.5; rr(c,x,y,w,h,8); c.stroke();
  c.fillStyle=hi?THEME.gold:THEME.vel; rr(c,x,y,w,26,8); c.fill(); txt(c,name,x+w/2,y+13,'#1e2240',13,'center',w-8); rows.forEach((s,i)=>txt(c,s,x+8,y+40+i*20,THEME.ink,12,'left',w-14)); return h; },
crow(c,x,y,dir){ c.beginPath(); c.moveTo(x+dir*14,y); c.lineTo(x,y-9); c.moveTo(x+dir*14,y); c.lineTo(x,y); c.moveTo(x+dir*14,y); c.lineTo(x,y+9); c.stroke(); },
draw(c,W,H,p,r,t,ex){
  const m=r.m, done=t>=999, ink=THEME.ink, d=I(), K=s=>J(s,1), nm=tx('c.nm').split(','), tm=tx('c.teams').split(',');
  sky(c,W,H); label(c,tx('ex.'+ex.id),300,24,THEME.gold,17);
  let code=SQL(m,r).map(K), hl=done?code.length-1:Math.floor(t*0.8)%code.length;
  if(m===0){ txt(c,tx('c.dd'),20,56,THEME.muted,12,'left',300);
    this.grid(c,20,66,[tx('c.f'),tx('c.ty'),tx('c.sz'),tx('c.val'),tx('c.key')],[[K(d.PupilID),K('INT'),'—',tx('c.uniq'),'PK'],[K(d.Name),K('VARCHAR'),'30',tx('c.pres'),'—'],[K(d.Mark),K('INT'),'—','0–100','—'],[K(d.FormID),K('CHAR'),'3',tx('c.look'),'FK']],[100,90,50,190,60],24,i=>i===Math.floor(t*0.8)%4);
    const rows=[]; for(let i=0;i<r.pupils;i++) rows.push([String(101+i),nm[i]||'—',MK[i],FM[i]]);
    this.grid(c,20,200,[K(d.PupilID),K(d.Name),K(d.Mark),K(d.FormID)],rows.slice(0,8),[100,140,80,90],24,i=>i===(done?-1:Math.floor(t*1.1)%Math.min(8,r.pupils)));
    if(r.pupils>8) txt(c,tx('c.more',{k:fmt(r.pupils-8)}),250,200+9*24+12,THEME.muted,12);
    label(c,K('INSERT')+': '+K(d.Mark)+' = '+r.w+' → '+(r.valid?'✔ '+tx('c.acc'):'✘ '+tx('c.rej')),300,490,r.valid?THEME.good:THEME.force,15);
    hl=r.valid?(done?7:Math.floor(t*0.8)%8):6;
  } else if(m===1){ const on=done?2:Math.floor(t*0.7)%3;
    txt(c,K(d.Member)+'  >—<  '+K(d.Book),300,64,THEME.force,15); c.strokeStyle=THEME.force; c.lineWidth=2; c.beginPath(); c.moveTo(200,64); c.lineTo(400,64); c.stroke(); txt(c,tx('c.mn'),300,86,THEME.muted,12,'center',560);
    this.box(c,20,110,160,K(d.Member),['🔑 '+K(d.MemberID),K(d.Name)],on===0); this.box(c,220,110,160,K(d.Loan),['🔑 '+K(d.MemberID)+' FK','🔑 '+K(d.BookID)+' FK',K(d.Due)],on===1); this.box(c,420,110,160,K(d.Book),['🔑 '+K(d.BookID),K(d.Title)],on===2);
    c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); c.moveTo(180,140); c.lineTo(220,140); c.moveTo(380,140); c.lineTo(420,140); c.stroke(); this.crow(c,220,140,-1); this.crow(c,380,140,1);
    txt(c,'1',186,126,THEME.gold,13); txt(c,'∞',208,126,THEME.gold,13); txt(c,'∞',392,126,THEME.gold,13); txt(c,'1',414,126,THEME.gold,13);
    const rows=[]; let k=0; for(let i=0;i<r.n&&rows.length<9;i++) for(let j=0;j<r.loans[i]&&rows.length<9;j++){ rows.push([String(201+i),String(501+(i*3+j)%Math.max(1,r.w||1)),'0'+(1+(i+j)%9)+'/07']); k++; }
    this.grid(c,120,236,[K(d.MemberID),K(d.BookID),K(d.Due)],rows,[120,120,120],24,i=>!done&&i===Math.floor(t*1.5)%Math.max(1,rows.length));
    if(r.L>9) txt(c,tx('c.more',{k:fmt(r.L-9)}),300,236+10*24+12,THEME.muted,12);
    label(c,tx('c.link',{l:fmt(r.L),z:fmt(r.nulls)}),300,505,THEME.good,14);
  } else if(m===2){ const st=done?3:Math.floor(t*0.5)%4, nf=['UNF','1NF','2NF','3NF'];
    nf.forEach((s,i)=>{ c.fillStyle=i===st?THEME.gold:THEME.panel; rr(c,30+i*140,50,120,34,10); c.fill(); txt(c,K(s),90+i*140,67,i===st?'#1e2240':ink,15); if(i<3) txt(c,'→',160+i*140,67,THEME.muted,16); });
    txt(c,tx('c.st'+st),300,104,THEME.good,13,'center',570);
    const tabs=st===0?[[K(d.Order),[d.OrderID,d.Date,d.CustomerID,d.CustName,d.Town,'('+d.ProductID+', '+d.PName+', '+d.Price+', '+d.Qty+')*']]]
      :st===1?[[K(d.Order),[d.OrderID,d.ProductID,d.Date,d.CustomerID,d.CustName,d.Town,d.PName,d.Price,d.Qty]]]
      :st===2?[[K(d.Order),[d.OrderID,d.Date,d.CustomerID,d.CustName,d.Town]],[K(d.Product),[d.ProductID,d.PName,d.Price]],[K(d.OrderLine),[d.OrderID,d.ProductID,d.Qty]]]
      :[[K(d.Customer),[d.CustomerID,d.CustName,d.Town]],[K(d.Order),[d.OrderID,d.Date,d.CustomerID]],[K(d.Product),[d.ProductID,d.PName,d.Price]],[K(d.OrderLine),[d.OrderID,d.ProductID,d.Qty]]];
    tabs.forEach(([nm2,cols],i)=>{ const y=130+i*70; txt(c,nm2,30,y,THEME.vel,14,'left',140); c.font='800 11px '+CF; const ws=cols.map(col=>c.measureText(K(col)).width+14), sc=Math.min(1,(450-4*cols.length)/ws.reduce((a,b)=>a+b,0)); let x=150; cols.forEach((col,j)=>{ const s=K(col), w=ws[j]*sc; const key=(j===0)||(st>=1&&nm2===K(st===1?d.Order:d.OrderLine)&&j===1); c.fillStyle=key?'rgba(255,201,77,0.3)':THEME.panel; c.fillRect(x,y-13,w,26); txt(c,s,x+w/2,y,ink,11,'center',w-4); x+=w+4; }); });
    label(c,tx('c.cells',{f:fmt(r.flat),q:fmt(r.norm)}),300,450,THEME.gold,14); label(c,tx('c.rep',{x:fmt(Math.max(0,r.rep))}),300,492,THEME.muted,13);
    hl=st===0?0:st===1?3:st===2?2:1;
  } else if(m===3){ const rows=r.pl.slice(0,14).map(x=>[String(x.id),tm[x.t]||'—',x.g]);
    this.grid(c,20,56,['ID',K(d.Team),K(d.Goals)],rows,[50,110,70],24,i=>r.pl[i].g>r.w);
    if(r.n>14) txt(c,tx('c.more',{k:fmt(r.n-14)}),135,56+15*24+12,THEME.muted,12);
    const res=r.byT.map(x=>[tm[x.t],x.c,x.s]), sh=done?res.length:Math.min(res.length,Math.floor(t*1.2)%(res.length+3));
    txt(c,tx('c.res'),280,62,THEME.muted,12,'left',300);
    this.grid(c,280,74,[K(d.Team),K('COUNT(*)'),K('SUM')],res.slice(0,sh),[110,90,80],26);
    if(!res.length) txt(c,tx('c.none'),420,120,THEME.force,13,'center',300);
    label(c,K('AVG')+' = '+fmt(r.avg,1)+' · '+K('MAX')+' = '+Math.max(...r.pl.map(x=>x.g))+' · '+tx('c.above',{b:fmt(r.above)}),420,330,THEME.good,13);
    label(c,tx('c.whereH',{h:fmt(r.hit.length),n:fmt(r.n)}),420,380,THEME.gold,14);
    hl=done?5:Math.floor(t*0.8)%8;
  } else { const ph=done?5:Math.floor(t*0.9)%7, A=['🧑‍💼 A','🧑‍💼 B'];
    txt(c,'🚆 12',300,62,ink,20); txt(c,tx('c.seats',{w:fmt(r.w)}),300,92,THEME.vel,15,'center',560);
    A.forEach((a,i)=>{ const y=150+i*150; txt(c,a,40,y,ink,16,'left',100);
      const steps=i===0?['BEGIN',tx('c.lock'),'UPDATE',r.ok?tx('w.commit')+' ✔':tx('w.rollback')+' ↩']:['BEGIN',tx('c.wait'),tx('c.wait'),tx('c.read',{x:fmt(r.left)})];
      steps.forEach((s,j)=>{ const on=j<=ph-(i?1:0); c.fillStyle=on?(s.indexOf('ROLLBACK')>=0?'rgba(255,95,168,0.35)':i&&j>0&&j<3?'rgba(255,201,77,0.25)':'rgba(61,220,151,0.25)'):THEME.panel; rr(c,140+j*112,y-18,104,36,8); c.fill(); txt(c,K(s),192+j*112,y,ink,12,'center',98); }); });
    label(c,r.ok?tx('c.okmsg',{n:fmt(r.n),x:fmt(r.left)}):tx('c.nomsg',{n:fmt(r.n),w:fmt(r.w)}),300,420,r.ok?THEME.good:THEME.force,15);
    label(c,tx('c.acid'),300,470,THEME.muted,13);
    hl=done?6:Math.min(6,ph);
  }
  c.fillStyle=THEME.panel; rr(c,612,56,336,290,12); c.fill();
  txt(c,tx(m===2?'c.fd':'c.sql'),626,74,THEME.muted,13,'left',300);
  code.forEach((s,i)=>{ if(i===hl){ c.fillStyle='rgba(255,201,77,0.22)'; c.fillRect(616,88+i*31,328,29); } txt(c,s,622,103+i*31,i===hl?THEME.gold:ink,12,'left',320); });
  readout(c,this.vals(p,r,ex).map(a=>a[0]+': '+a[1]),612,362); },
problems(p,r,ex){ const m=r.m, d=I(), K=s=>J(s,1), n=fmt(r.n), w=fmt(r.w); let cur;
  if(m===0) cur={from:true,q:tx('q1.m0',{w,f:K(d.Mark)}),steps:[tx('s1.m0a'),tx(r.valid?'s1.m0b':'s1.m0c',{w})],ans:r.valid?tx('c.acc'):tx('c.rej')};
  else if(m===1) cur={from:true,q:tx('q1.m1',{n}),steps:[r.loans.slice(0,8).join(' + ')+(r.n>8?' + …':'')+' = '+fmt(r.L),tx('s1.m1',{n,z:fmt(r.nulls)})],ans:tx('a1.m1',{l:fmt(r.L),z:fmt(r.nulls)})};
  else if(m===2) cur={from:true,q:tx('q1.m2',{n,li:fmt(r.lines)}),steps:[tx('s1.m2a',{li:fmt(r.lines),f:fmt(r.flat)}),tx('s1.m2b',{c:fmt(r.cust),n,li:fmt(r.lines),q:fmt(r.norm)})],ans:tx('a1.m2',{f:fmt(r.flat),q:fmt(r.norm)})};
  else if(m===3) cur={from:true,q:tx('q1.m3',{n,w,g:K(d.Goals)}),steps:[tx('s1.m3a',{h:fmt(r.hit.length),l:r.hit.slice(0,8).map(x=>x.g).join(', ')||'—'}),tx('s1.m3b',{g:fmt(r.byT.length)})],ans:tx('a1.m3',{h:fmt(r.hit.length),g:fmt(r.byT.length)})};
  else cur={from:true,q:tx('q1.m4',{n,w}),steps:[`${n} ≤ ${w} ? ${r.ok?'✔':'✘'}`,r.ok?`${w} − ${n} = ${fmt(r.left)} → `+tx('w.commit'):tx('w.rollback')+' → '+w],ans:r.ok?tx('w.commit')+'; '+fmt(r.left):tx('w.rollback')+'; '+w};
  const v=[pick([3,8,12]),pick([5,9,14]),pick([0,7,20]),pick([4,10,16])], S=v.reduce((a,b)=>a+b,0);
  const q2={q:tx('q2',{l:v.join(', '),g:K(d.Goals)}),steps:[tx('s2a',{s:S}),tx('s2b',{s:S,a:fmt(S/4,2),m:Math.max(...v)})],ans:'4; '+S+'; '+fmt(S/4,2)+'; '+Math.max(...v)};
  const nf=pick([1,2,3]);
  const q3={q:tx('q3.'+nf),steps:[tx('s3.'+nf+'a'),tx('s3.'+nf+'b')],ans:K(nf+'NF')};
  const s4=pick([200,350,500]), k4=pick([2,3,4]);
  const q4={q:tx('q4',{s:s4,k:k4}),steps:[tx('s4a'),`${s4} × ${k4} = ${s4*k4}`],ans:tx('a4',{x:s4*k4})};
  const f5=pick([5,8,10]), a5=pick([3,4,6]), b5=pick([3,5,7]), okb=a5+b5<=f5;
  const q5={q:tx('q5',{f:f5,a:a5,b:b5}),steps:[tx('s5a',{f:f5,a:a5,x:f5-a5}),tx(okb?'s5b':'s5c',{b:b5,x:f5-a5,y:f5-a5-b5})],ans:okb?tx('w.commit')+' + '+tx('w.commit')+'; '+(f5-a5-b5):tx('w.commit')+' + '+tx('w.rollback')+'; '+(f5-a5)};
  return [cur,q2,q3,q4,q5].map(o=>Object.assign(o,{q:J(o.q),steps:o.steps.map(x=>J(x)),ans:J(o.ans)})); },
parse(q,nums,setP,x){ const bare=nums.filter(n=>!n.kind); if(!bare.length) return;
  const a=bare.find(n=>n.v>=1&&n.v<=20&&Number.isInteger(n.v)); if(a){ setP('n',a.v); a.kind='used'; }
  const b=bare.find(n=>n.kind!=='used'&&n.v>=0&&n.v<=120); if(b){ setP('w',b.v); b.kind='used'; } },
tests:[
  ["en","database primary key and foreign key: pupil table with 6 rows, data dictionary, enter mark 85","school",{"m":MODES[0],"n":6,"w":85}],
  ["en","er diagram for a library database: many-to-many members and books, 5 members, 30 books","library",{"m":MODES[1],"n":5,"w":30}],
  ["en","normalisation to 3nf of a shop orders table with 4 orders","shop",{"m":MODES[2],"n":4}],
  ["en","sql select with join, where and group by: league of 12 players, goals more than 10","league",{"m":MODES[3],"n":12,"w":10}],
  ["en","database transaction: railway booking 4 seats when 6 are free, commit or rollback","train",{"m":MODES[4],"n":4,"w":6}],
  ["es","base de datos: consulta sql de una liga con 16 jugadores y más de 8 goles","league",{"m":MODES[3],"n":16,"w":8}],
  ["es","base de datos: tercera forma normal para pedidos de una tienda, 6 pedidos","shop",{"m":MODES[2],"n":6}],
  ["hi","डेटाबेस: रेल आरक्षण लेन-देन, 3 सीटें, 2 खाली","train",{"m":MODES[4],"n":3,"w":2}],
  ["hi","डेटाबेस: प्राथमिक कुंजी और विदेशी कुंजी, विद्यार्थी तालिका","school",{"m":MODES[0]}],
  ["te","డేటాబేస్: గ్రంథాలయ సభ్యులు, పుస్తకాలు, 8 సభ్యులు","library",{"m":MODES[1],"n":8}],
  ["te","డేటాబేస్: లీగ్ ఆటగాళ్ల ప్రశ్న, 10 ఆటగాళ్లు","league",{"m":MODES[3],"n":10}],
  ["ta","தரவுத்தளம்: கடை ஆர்டர்கள் இயல்பாக்கம், 5 ஆர்டர்கள்","shop",{"m":MODES[2],"n":5}],
  ["ta","தரவுத்தளம்: ரயில் முன்பதிவுப் பரிவர்த்தனை, 2 இருக்கைகள்","train",{"m":MODES[4],"n":2}],
  ["kn","ಡೇಟಾಬೇಸ್: ವಿದ್ಯಾರ್ಥಿ ಕೋಷ್ಟಕ, ಪ್ರಾಥಮಿಕ ಕೀಲಿ, 9 ಸಾಲುಗಳು","school",{"m":MODES[0],"n":9}],
  ["kn","ಡೇಟಾಬೇಸ್: ಗ್ರಂಥಾಲಯ ಸದಸ್ಯರು ಮತ್ತು ಪುಸ್ತಕಗಳು","library",{"m":MODES[1]}]
],
i18n:{
 en:{
  "w.commit":"COMMIT","w.rollback":"ROLLBACK","s2a":"COUNT(*) = 4, SUM = {s}","s2b":"AVG = {s} ÷ 4 = {a}, MAX = {m}",
  "name":"Relational Databases: Keys, ER Diagrams, Normalisation and SQL",
  "fsub":"data lives in tables linked by keys; normalise to 3NF so each fact is stored once; SQL asks questions; transactions keep data correct",
  "idea":"A relational database stores each entity (pupil, book, order) in its own table. A primary key identifies each row; a foreign key in another table points to it. An entity-relationship (ER) diagram shows the links: one-to-many links are drawn with a crow's foot, and a many-to-many link is split by a link table. Normalisation (1NF → 2NF → 3NF) removes repeated data so each fact is stored once. SQL queries select, join, filter and summarise rows, and transactions make a group of changes all-or-nothing. All data here is made up.",
  "p.m":"idea shown","p.n":"rows / members / orders / players / seats asked","p.w":"value (mark, books, goals limit, seats free)",
  "ex.school":"🏫 Keys and data dictionary: pupils","ex.library":"📚 ER diagram: library loans","ex.shop":"🛒 Normalisation: shop orders","ex.league":"⚽ SQL query: sports league","ex.train":"🚆 Transaction: railway booking",
  "v.rows":"rows in Pupil","v.new":"new mark {w}","v.keys":"keys","v.mem":"members","v.loans":"rows in the link table","v.nulls":"empty cells avoided","v.orders":"orders","v.lines":"order lines","v.flat":"cells in one flat table","v.norm":"cells after 3NF","v.players":"players","v.where":"rows with goals > {w}","v.groups":"groups (teams)","v.free":"seats free","v.ask":"seats asked","v.result":"result","v.after":"seats free after",
  "c.acc":"accepted","c.rej":"rejected by validation","c.dd":"data dictionary","c.f":"field","c.ty":"type","c.sz":"size","c.val":"validation","c.key":"key","c.uniq":"unique, not empty","c.pres":"presence check","c.look":"must exist in Form","c.more":"+ {k} more rows",
  "c.nm":"Asha,Ben,Chen,Divya,Eli,Farah,Gopal,Hana,Ivan,Jaya,Kofi,Lena","c.teams":"Lions,Hawks,Comets,Rivers",
  "c.mn":"many-to-many cannot be stored directly → link entity","c.link":"link table: {l} rows · {z} empty cells avoided",
  "c.st0":"repeating groups of products inside one order","c.st1":"1NF: atomic values, no repeating groups; key (OrderID, ProductID)","c.st2":"2NF: no attribute depends on only part of the key","c.st3":"3NF: no attribute depends on another non-key attribute",
  "c.cells":"one flat table {f} cells → 3NF {q} cells","c.rep":"{x} repeated customer and product cells removed","c.fd":"dependencies and 3NF tables",
  "c.res":"result","c.none":"no rows","c.above":"{b} above average","c.whereH":"WHERE keeps {h} of {n} rows","c.sql":"SQL (shown, not run)",
  "c.seats":"seats free: {w}","c.lock":"lock row","c.wait":"waits…","c.read":"reads {x}","c.okmsg":"✔ committed: {n} seats booked, {x} left","c.nomsg":"↩ rolled back: {n} seats asked, only {w} free","c.acid":"ACID: atomic · consistent · isolated · durable",
  "t1.m0":"The Pupil table has {p} rows, each with a unique PupilID (primary key). A new mark of {w} passes the 0–100 range check.","t1.m0x":"A new mark of {w} breaks the range check 0–100, so the database rejects it before it is stored.",
  "t1.m1":"{n} members hold {l} loans. A Loan link table turns the many-to-many link into two one-to-many links and avoids {z} empty book columns.",
  "t1.m2":"{n} orders with {li} order lines: one flat table needs {f} cells, the four 3NF tables need {q}, and each customer's town is stored once.",
  "t1.m3":"WHERE goals > {w} keeps {h} rows; GROUP BY turns them into {g} team totals. The average is {a} goals, and {b} players are above it.",
  "t1.m4":"{n} seats are asked and {w} are free: the transaction commits and {x} seats are left. The second clerk waits for the lock, so no seat is sold twice.","t1.m4x":"{n} seats are asked but only {w} are free: the transaction rolls back, so nothing changes — all or nothing.",
  "t2.m0":"A primary key is unique for every row; a foreign key must match a primary key in another table (referential integrity). The data dictionary records each field's type, size and validation.",
  "t2.m1":"In an ER diagram each entity is a box; the crow's foot marks the 'many' end. A many-to-many relationship needs a link entity with a composite key.",
  "t2.m2":"3NF rule: every non-key attribute depends on the key, the whole key and nothing but the key. Then updating a customer's town changes one cell, not dozens.",
  "t2.m3":"SELECT picks columns, FROM … JOIN combines tables on matching keys, WHERE filters rows, GROUP BY with COUNT, SUM, AVG, MAX summarises, ORDER BY sorts. A subquery can supply a value such as the average.",
  "t2.m4":"A transaction is all-or-nothing (atomic), leaves data valid (consistent), is not disturbed by others (isolated, via record locking) and survives a crash once committed (durable).",
  "t3.m0":"Ask: could a pupil's name be the primary key? What goes wrong if two pupils share a name?",
  "t3.m1":"Ask: why can a Member table not simply have columns Book1, Book2, Book3?",
  "t3.m2":"Ask: a customer moves town. How many cells change in the flat table, and how many after 3NF?",
  "t3.m3":"Ask: what changes if WHERE is replaced by HAVING SUM(goals) > 30? (HAVING filters groups, WHERE filters rows.)",
  "t3.m4":"Ask: two clerks read 'one seat free' at the same moment. What could happen without locking?",
  "t4.school":"School systems keep pupils, forms and marks in linked tables like these.","t4.library":"Libraries record each loan as a row linking one member and one book.","t4.shop":"Online shops normalise orders so prices and addresses are stored once.","t4.league":"Sports websites build league tables with SQL queries that group and sum results.","t4.train":"Railway and airline booking systems use transactions so a seat is never sold twice.",
  "t5":"Not every database is relational: key-value stores, document databases and graph databases (alternative or NoSQL databases) trade strict tables for speed or flexibility.",
  "q1.m0":"On the board: the data dictionary says {f} is an integer from 0 to 100. A clerk types {w}. Is it stored?","s1.m0a":"validation: range check 0 ≤ value ≤ 100","s1.m0b":"{w} is inside the range","s1.m0c":"{w} is outside the range",
  "q1.m1":"On the board: {n} members; member i borrows (i mod 3) + 1 books. How many rows does the Loan link table have, and how many empty cells are avoided compared with 3 book columns per member?","s1.m1":"3 × {n} slots − loans = {z} empty","a1.m1":"{l} rows; {z} empty cells avoided",
  "q1.m2":"On the board: {n} orders with {li} order lines. A flat table has 9 columns. Compare the cells with the 3NF design (Customer, Product, Order, OrderLine, 3 columns each, 5 products).","s1.m2a":"flat: {li} × 9 = {f}","s1.m2b":"3NF: {c} × 3 + 5 × 3 + {n} × 3 + {li} × 3 = {q}","a1.m2":"{f} → {q} cells",
  "q1.m3":"On the board: {n} players. SELECT … WHERE {g} > {w} GROUP BY team. How many rows pass WHERE, and how many groups are returned?","s1.m3a":"rows kept: {h} ({l})","s1.m3b":"teams with at least one row: {g}","a1.m3":"{h} rows, {g} groups",
  "q1.m4":"On the board: {w} seats are free and a booking transaction asks for {n}. Commit or roll back, and how many seats are free afterwards?",
  "q2":"A {g} column holds {l}. What do COUNT(*), SUM, AVG and MAX return?",
  "q3.1":"A Student table has columns Phone1, Phone2, Phone3. Which normal form does it break?","s3.1a":"repeating group of the same kind of value","s3.1b":"move phones to their own table: 1NF",
  "q3.2":"OrderLine(OrderID, ProductID, Qty, ProductName) has key (OrderID, ProductID). Which normal form does ProductName break?","s3.2a":"ProductName depends on ProductID only: part of the key","s3.2b":"a partial dependency breaks 2NF",
  "q3.3":"Order(OrderID, CustomerID, CustomerTown): the town depends on the customer. Which normal form is broken?","s3.3a":"CustomerTown depends on CustomerID, a non-key attribute","s3.3b":"a transitive dependency breaks 3NF",
  "q4":"A school has {s} pupils and each may join up to {k} clubs; a club has many pupils. How is this stored, and what is the largest number of rows in the link table?","s4a":"many-to-many → Membership(PupilID, ClubID) link table","a4":"{x} rows at most",
  "q5":"{f} seats are free. Clerk A books {a} and clerk B books {b} at the same moment, each in a transaction with locking. What happens?","s5a":"A locks the row first: {f} − {a} = {x}","s5b":"B then reads {x}, books {b}: {y} left, both commit","s5c":"B then reads {x} < {b}: B rolls back"
 },
 es:{
  "w.commit":"COMMIT (confirmar)","w.rollback":"ROLLBACK (deshacer)","s2a":"COUNT(*) = 4, SUM (suma) = {s}","s2b":"AVG (media) = {s} ÷ 4 = {a}, MAX (máximo) = {m}",
  "name":"Bases de datos relacionales: claves, diagramas E-R, normalización y SQL",
  "fsub":"los datos viven en tablas unidas por claves; se normaliza hasta 3FN para guardar cada dato una vez; SQL hace preguntas; las transacciones mantienen los datos correctos",
  "idea":"Una base de datos relacional guarda cada entidad (alumno, libro, pedido) en su propia tabla. Una clave primaria identifica cada fila; una clave foránea en otra tabla apunta a ella. Un diagrama entidad-relación (E-R) muestra los vínculos: los de uno a muchos se dibujan con pata de gallo y uno de muchos a muchos se divide con una tabla de enlace. La normalización (1FN → 2FN → 3FN) quita datos repetidos para guardar cada dato una vez. Las consultas SQL seleccionan, unen, filtran y resumen filas, y las transacciones hacen que un grupo de cambios ocurra todo o nada. Todos los datos son inventados.",
  "p.m":"idea mostrada","p.n":"filas / socios / pedidos / jugadores / plazas pedidas","p.w":"valor (nota, libros, límite de goles, plazas libres)",
  "ex.school":"🏫 Claves y diccionario de datos: alumnos","ex.library":"📚 Diagrama E-R: préstamos de biblioteca","ex.shop":"🛒 Normalización: pedidos de una tienda","ex.league":"⚽ Consulta SQL: liga deportiva","ex.train":"🚆 Transacción: reserva de tren",
  "v.rows":"filas en Alumno","v.new":"nota nueva {w}","v.keys":"claves","v.mem":"socios","v.loans":"filas en la tabla de enlace","v.nulls":"celdas vacías evitadas","v.orders":"pedidos","v.lines":"líneas de pedido","v.flat":"celdas en una tabla plana","v.norm":"celdas tras 3FN","v.players":"jugadores","v.where":"filas con goles > {w}","v.groups":"grupos (equipos)","v.free":"plazas libres","v.ask":"plazas pedidas","v.result":"resultado","v.after":"plazas libres después",
  "c.acc":"aceptada","c.rej":"rechazada por la validación","c.dd":"diccionario de datos","c.f":"campo","c.ty":"tipo","c.sz":"tamaño","c.val":"validación","c.key":"clave","c.uniq":"única, no vacía","c.pres":"control de presencia","c.look":"debe existir en Grupo","c.more":"+ {k} filas más",
  "c.nm":"Ana,Beto,Carla,Diego,Elena,Fabio,Gema,Hugo,Inés,Juan,Karla,Luis","c.teams":"Leones,Halcones,Cometas,Ríos",
  "c.mn":"muchos a muchos no se guarda directamente → entidad de enlace","c.link":"tabla de enlace: {l} filas · {z} celdas vacías evitadas",
  "c.st0":"grupos repetidos de productos dentro de un pedido","c.st1":"1FN: valores atómicos, sin grupos repetidos; clave (PedidoID, ProductoID)","c.st2":"2FN: ningún atributo depende solo de parte de la clave","c.st3":"3FN: ningún atributo depende de otro atributo que no es clave",
  "c.cells":"una tabla plana {f} celdas → 3FN {q} celdas","c.rep":"{x} celdas repetidas de clientes y productos eliminadas","c.fd":"dependencias y tablas en 3FN",
  "c.res":"resultado","c.none":"ninguna fila","c.above":"{b} sobre la media","c.whereH":"WHERE conserva {h} de {n} filas","c.sql":"SQL (se muestra, no se ejecuta)",
  "c.seats":"plazas libres: {w}","c.lock":"bloquear fila","c.wait":"espera…","c.read":"lee {x}","c.okmsg":"✔ confirmada: {n} plazas reservadas, quedan {x}","c.nomsg":"↩ deshecha: se piden {n} plazas, solo hay {w}","c.acid":"ACID: atómica · consistente · aislada · duradera",
  "t1.m0":"La tabla Alumno tiene {p} filas, cada una con un AlumnoID único (clave primaria). Una nota nueva de {w} pasa el control de rango 0–100.","t1.m0x":"Una nota nueva de {w} no cumple el rango 0–100, así que la base de datos la rechaza antes de guardarla.",
  "t1.m1":"{n} socios tienen {l} préstamos. Una tabla de enlace Prestamo convierte el vínculo muchos a muchos en dos de uno a muchos y evita {z} columnas de libros vacías.",
  "t1.m2":"{n} pedidos con {li} líneas: una tabla plana necesita {f} celdas, las cuatro tablas en 3FN {q}, y la ciudad de cada cliente se guarda una sola vez.",
  "t1.m3":"WHERE goles > {w} conserva {h} filas; GROUP BY las convierte en {g} totales por equipo. La media es {a} goles y {b} jugadores la superan.",
  "t1.m4":"Se piden {n} plazas y hay {w} libres: la transacción se confirma y quedan {x}. El segundo empleado espera el bloqueo, así que ninguna plaza se vende dos veces.","t1.m4x":"Se piden {n} plazas pero solo hay {w}: la transacción se deshace y nada cambia: todo o nada.",
  "t2.m0":"Una clave primaria es única en cada fila; una clave foránea debe coincidir con una clave primaria de otra tabla (integridad referencial). El diccionario de datos registra tipo, tamaño y validación de cada campo.",
  "t2.m1":"En un diagrama E-R cada entidad es una caja; la pata de gallo marca el extremo 'muchos'. Una relación muchos a muchos necesita una entidad de enlace con clave compuesta.",
  "t2.m2":"Regla de 3FN: cada atributo que no es clave depende de la clave, de toda la clave y de nada más que la clave. Así, cambiar la ciudad de un cliente cambia una celda, no docenas.",
  "t2.m3":"SELECT elige columnas, FROM … JOIN une tablas por claves que coinciden, WHERE filtra filas, GROUP BY con COUNT, SUM, AVG, MAX resume y ORDER BY ordena. Una subconsulta puede dar un valor como la media.",
  "t2.m4":"Una transacción es todo o nada (atómica), deja los datos válidos (consistente), no la alteran otras (aislada, con bloqueo de registros) y resiste un fallo tras confirmarse (duradera).",
  "t3.m0":"Pregunta: ¿podría el nombre del alumno ser la clave primaria? ¿Qué falla si dos alumnos se llaman igual?",
  "t3.m1":"Pregunta: ¿por qué una tabla Socio no puede tener simplemente columnas Libro1, Libro2, Libro3?",
  "t3.m2":"Pregunta: un cliente se muda de ciudad. ¿Cuántas celdas cambian en la tabla plana y cuántas tras 3FN?",
  "t3.m3":"Pregunta: ¿qué cambia si WHERE se sustituye por HAVING SUM(goles) > 30? (HAVING filtra grupos, WHERE filtra filas.)",
  "t3.m4":"Pregunta: dos empleados leen 'una plaza libre' en el mismo instante. ¿Qué podría pasar sin bloqueo?",
  "t4.school":"Los sistemas escolares guardan alumnos, grupos y notas en tablas enlazadas como estas.","t4.library":"Las bibliotecas registran cada préstamo como una fila que une un socio y un libro.","t4.shop":"Las tiendas en línea normalizan los pedidos para guardar precios y direcciones una sola vez.","t4.league":"Los sitios deportivos arman tablas de liga con consultas SQL que agrupan y suman resultados.","t4.train":"Los sistemas de reservas de trenes y aviones usan transacciones para no vender nunca una plaza dos veces.",
  "t5":"No toda base de datos es relacional: los almacenes clave-valor, las bases documentales y las de grafos (bases alternativas o NoSQL) cambian tablas estrictas por velocidad o flexibilidad.",
  "q1.m0":"En la pizarra: el diccionario de datos dice que {f} es un entero de 0 a 100. Un empleado teclea {w}. ¿Se guarda?","s1.m0a":"validación: control de rango 0 ≤ valor ≤ 100","s1.m0b":"{w} está dentro del rango","s1.m0c":"{w} está fuera del rango",
  "q1.m1":"En la pizarra: {n} socios; el socio i pide (i mod 3) + 1 libros. ¿Cuántas filas tiene la tabla de enlace Prestamo y cuántas celdas vacías se evitan frente a 3 columnas de libros por socio?","s1.m1":"3 × {n} huecos − préstamos = {z} vacías","a1.m1":"{l} filas; {z} celdas vacías evitadas",
  "q1.m2":"En la pizarra: {n} pedidos con {li} líneas. Una tabla plana tiene 9 columnas. Compara sus celdas con el diseño en 3FN (Cliente, Producto, Pedido, LineaPedido, 3 columnas cada una, 5 productos).","s1.m2a":"plana: {li} × 9 = {f}","s1.m2b":"3FN: {c} × 3 + 5 × 3 + {n} × 3 + {li} × 3 = {q}","a1.m2":"{f} → {q} celdas",
  "q1.m3":"En la pizarra: {n} jugadores. SELECT … WHERE {g} > {w} GROUP BY equipo. ¿Cuántas filas pasan el WHERE y cuántos grupos se devuelven?","s1.m3a":"filas conservadas: {h} ({l})","s1.m3b":"equipos con al menos una fila: {g}","a1.m3":"{h} filas, {g} grupos",
  "q1.m4":"En la pizarra: hay {w} plazas libres y una transacción de reserva pide {n}. ¿Se confirma o se deshace, y cuántas plazas quedan libres?",
  "q2":"Una columna {g} contiene {l}. ¿Qué devuelven COUNT(*), SUM, AVG y MAX?",
  "q3.1":"Una tabla Estudiante tiene columnas Tel1, Tel2, Tel3. ¿Qué forma normal incumple?","s3.1a":"grupo repetido del mismo tipo de valor","s3.1b":"llevar los teléfonos a su propia tabla: 1FN",
  "q3.2":"LineaPedido(PedidoID, ProductoID, Cant, NomProducto) tiene clave (PedidoID, ProductoID). ¿Qué forma normal incumple NomProducto?","s3.2a":"NomProducto depende solo de ProductoID: parte de la clave","s3.2b":"una dependencia parcial incumple la 2FN",
  "q3.3":"Pedido(PedidoID, ClienteID, CiudadCliente): la ciudad depende del cliente. ¿Qué forma normal se incumple?","s3.3a":"CiudadCliente depende de ClienteID, que no es clave","s3.3b":"una dependencia transitiva incumple la 3FN",
  "q4":"Una escuela tiene {s} alumnos y cada uno puede unirse a {k} clubes como máximo; un club tiene muchos alumnos. ¿Cómo se guarda y cuál es el mayor número de filas de la tabla de enlace?","s4a":"muchos a muchos → tabla de enlace Membresia(AlumnoID, ClubID)","a4":"{x} filas como máximo",
  "q5":"Hay {f} plazas libres. El empleado A reserva {a} y el empleado B reserva {b} en el mismo instante, cada uno en una transacción con bloqueo. ¿Qué ocurre?","s5a":"A bloquea la fila primero: {f} − {a} = {x}","s5b":"B lee después {x} y reserva {b}: quedan {y}, ambas se confirman","s5c":"B lee después {x} < {b}: B se deshace"
 },
 hi:{
  "w.commit":"CO⁠MM⁠IT (पुष्टि)","w.rollback":"RO⁠LL⁠BA⁠CK (वापसी)","s2a":"CO⁠UN⁠T(*) = 4, SU⁠M (योग) = {s}","s2b":"AV⁠G (औसत) = {s} ÷ 4 = {a}, MA⁠X (अधिकतम) = {m}",
  "name":"संबंधपरक डेटाबेस: कुंजियाँ, ER आरेख, सामान्यीकरण और SQ⁠L",
  "fsub":"आँकड़े कुंजियों से जुड़ी तालिकाओं में रहते हैं; 3NF तक सामान्यीकरण से हर तथ्य एक बार रखा जाता है; SQ⁠L प्रश्न पूछता है; लेन-देन आँकड़ों को सही रखते हैं",
  "idea":"संबंधपरक डेटाबेस हर इकाई (विद्यार्थी, पुस्तक, ऑर्डर) को अपनी तालिका में रखता है। प्राथमिक कुंजी हर पंक्ति की पहचान है; दूसरी तालिका में विदेशी कुंजी उसकी ओर इशारा करती है। इकाई-संबंध (ER) आरेख कड़ियाँ दिखाता है: एक-से-अनेक कड़ी कौवे के पंजे से बनती है, और अनेक-से-अनेक कड़ी एक जोड़ तालिका से टूटती है। सामान्यीकरण (1NF → 2NF → 3NF) दोहराए आँकड़े हटाता है ताकि हर तथ्य एक बार रहे। SQ⁠L प्रश्न पंक्तियों को चुनते, जोड़ते, छानते और सारांशित करते हैं, और लेन-देन कई बदलावों को 'सब या कुछ नहीं' बनाते हैं। यहाँ सारे आँकड़े काल्पनिक हैं।",
  "p.m":"दिखाया गया विचार","p.n":"पंक्तियाँ / सदस्य / ऑर्डर / खिलाड़ी / माँगी सीटें","p.w":"मान (अंक, पुस्तकें, गोल सीमा, खाली सीटें)",
  "ex.school":"🏫 कुंजियाँ और डेटा शब्दकोश: विद्यार्थी","ex.library":"📚 ER आरेख: पुस्तकालय उधार","ex.shop":"🛒 सामान्यीकरण: दुकान के ऑर्डर","ex.league":"⚽ SQ⁠L प्रश्न: खेल लीग","ex.train":"🚆 लेन-देन: रेल आरक्षण",
  "v.rows":"विद्यार्थी तालिका की पंक्तियाँ","v.new":"नए अंक {w}","v.keys":"कुंजियाँ","v.mem":"सदस्य","v.loans":"जोड़ तालिका की पंक्तियाँ","v.nulls":"बचाए गए खाली खाने","v.orders":"ऑर्डर","v.lines":"ऑर्डर पंक्तियाँ","v.flat":"एक सपाट तालिका के खाने","v.norm":"3NF के बाद खाने","v.players":"खिलाड़ी","v.where":"गोल > {w} वाली पंक्तियाँ","v.groups":"समूह (टीमें)","v.free":"खाली सीटें","v.ask":"माँगी सीटें","v.result":"परिणाम","v.after":"बाद में खाली सीटें",
  "c.acc":"स्वीकृत","c.rej":"सत्यापन ने अस्वीकार किया","c.dd":"डेटा शब्दकोश","c.f":"क्षेत्र","c.ty":"प्रकार","c.sz":"आकार","c.val":"सत्यापन","c.key":"कुंजी","c.uniq":"अद्वितीय, खाली नहीं","c.pres":"उपस्थिति जाँच","c.look":"कक्षा तालिका में होना चाहिए","c.more":"+ {k} और पंक्तियाँ",
  "c.nm":"आशा,बेन,चेन,दिव्या,एली,फ़रहा,गोपाल,हाना,इवान,जया,कोफ़ी,लीना","c.teams":"शेर,बाज़,धूमकेतु,नदियाँ",
  "c.mn":"अनेक-से-अनेक सीधे नहीं रखा जा सकता → जोड़ इकाई","c.link":"जोड़ तालिका: {l} पंक्तियाँ · {z} खाली खाने बचे",
  "c.st0":"एक ऑर्डर के भीतर उत्पादों के दोहराए समूह","c.st1":"1NF: परमाणु मान, कोई दोहराया समूह नहीं; कुंजी (ऑर्डर, उत्पाद)","c.st2":"2NF: कोई गुण कुंजी के केवल एक भाग पर निर्भर नहीं","c.st3":"3NF: कोई गुण किसी दूसरे गैर-कुंजी गुण पर निर्भर नहीं",
  "c.cells":"एक सपाट तालिका {f} खाने → 3NF {q} खाने","c.rep":"ग्राहक और उत्पाद के {x} दोहराए खाने हटे","c.fd":"निर्भरताएँ और 3NF तालिकाएँ",
  "c.res":"परिणाम","c.none":"कोई पंक्ति नहीं","c.above":"{b} औसत से ऊपर","c.whereH":"WH⁠ER⁠E {n} में से {h} पंक्तियाँ रखता है","c.sql":"SQ⁠L (केवल दिखाया, चलाया नहीं)",
  "c.seats":"खाली सीटें: {w}","c.lock":"पंक्ति पर ताला","c.wait":"प्रतीक्षा…","c.read":"{x} पढ़ता है","c.okmsg":"✔ पुष्टि: {n} सीटें आरक्षित, {x} बचीं","c.nomsg":"↩ वापस: {n} सीटें माँगीं, केवल {w} खाली","c.acid":"AC⁠ID: परमाणु · संगत · पृथक · टिकाऊ",
  "t1.m0":"विद्यार्थी तालिका में {p} पंक्तियाँ हैं, हर एक का अद्वितीय क्रमांक (प्राथमिक कुंजी)। नए अंक {w} 0–100 सीमा जाँच पार करते हैं।","t1.m0x":"नए अंक {w} 0–100 सीमा जाँच तोड़ते हैं, इसलिए डेटाबेस संग्रह से पहले ही अस्वीकार कर देता है।",
  "t1.m1":"{n} सदस्यों के {l} उधार हैं। उधार जोड़ तालिका अनेक-से-अनेक कड़ी को दो एक-से-अनेक कड़ियों में बदलती है और {z} खाली पुस्तक खाने बचाती है।",
  "t1.m2":"{n} ऑर्डर, {li} ऑर्डर पंक्तियाँ: एक सपाट तालिका को {f} खाने चाहिए, चार 3NF तालिकाओं को {q}, और हर ग्राहक का शहर एक बार रखा जाता है।",
  "t1.m3":"WH⁠ER⁠E गोल > {w} से {h} पंक्तियाँ बचती हैं; GR⁠OU⁠P BY उन्हें {g} टीम योगों में बदलता है। औसत {a} गोल है, और {b} खिलाड़ी उससे ऊपर हैं।",
  "t1.m4":"{n} सीटें माँगी गईं और {w} खाली हैं: लेन-देन पुष्ट होता है और {x} सीटें बचती हैं। दूसरा क्लर्क ताले की प्रतीक्षा करता है, इसलिए कोई सीट दो बार नहीं बिकती।","t1.m4x":"{n} सीटें माँगी गईं पर केवल {w} खाली हैं: लेन-देन वापस होता है, कुछ नहीं बदलता — सब या कुछ नहीं।",
  "t2.m0":"प्राथमिक कुंजी हर पंक्ति के लिए अद्वितीय है; विदेशी कुंजी को दूसरी तालिका की प्राथमिक कुंजी से मेल खाना चाहिए (संदर्भ अखंडता)। डेटा शब्दकोश हर क्षेत्र का प्रकार, आकार और सत्यापन लिखता है।",
  "t2.m1":"ER आरेख में हर इकाई एक डिब्बा है; कौवे का पंजा 'अनेक' वाला सिरा दिखाता है। अनेक-से-अनेक संबंध को संयुक्त कुंजी वाली जोड़ इकाई चाहिए।",
  "t2.m2":"3NF नियम: हर गैर-कुंजी गुण कुंजी पर, पूरी कुंजी पर और केवल कुंजी पर निर्भर हो। तब ग्राहक का शहर बदलने पर एक खाना बदलता है, दर्जनों नहीं।",
  "t2.m3":"SE⁠LE⁠CT स्तंभ चुनता है, FR⁠OM … JO⁠IN मेल खाती कुंजियों से तालिकाएँ जोड़ता है, WH⁠ER⁠E पंक्तियाँ छानता है, GR⁠OU⁠P BY और CO⁠UN⁠T, SU⁠M, AV⁠G, MA⁠X सारांश देते हैं, OR⁠DE⁠R BY क्रम देता है। उप-प्रश्न औसत जैसा कोई मान दे सकता है।",
  "t2.m4":"लेन-देन सब-या-कुछ-नहीं (परमाणु) है, आँकड़ों को वैध छोड़ता है (संगत), दूसरों से प्रभावित नहीं होता (पृथक, रिकॉर्ड ताले से) और पुष्टि के बाद क्रैश में भी बचता है (टिकाऊ)।",
  "t3.m0":"पूछें: क्या विद्यार्थी का नाम प्राथमिक कुंजी हो सकता है? दो विद्यार्थियों का एक ही नाम हो तो क्या गड़बड़ होगी?",
  "t3.m1":"पूछें: सदस्य तालिका में बस पुस्तक1, पुस्तक2, पुस्तक3 स्तंभ क्यों नहीं रख सकते?",
  "t3.m2":"पूछें: कोई ग्राहक शहर बदलता है। सपाट तालिका में कितने खाने बदलेंगे, और 3NF के बाद कितने?",
  "t3.m3":"पूछें: WH⁠ER⁠E की जगह HA⁠VI⁠NG SU⁠M(गोल) > 30 लिखें तो क्या बदलेगा? (HA⁠VI⁠NG समूह छानता है, WH⁠ER⁠E पंक्तियाँ।)",
  "t3.m4":"पूछें: दो क्लर्क एक ही क्षण 'एक सीट खाली' पढ़ते हैं। ताले के बिना क्या हो सकता है?",
  "t4.school":"स्कूल प्रणालियाँ विद्यार्थी, कक्षाएँ और अंक ऐसी जुड़ी तालिकाओं में रखती हैं।","t4.library":"पुस्तकालय हर उधार को एक पंक्ति की तरह दर्ज करते हैं जो एक सदस्य और एक पुस्तक को जोड़ती है।","t4.shop":"ऑनलाइन दुकानें ऑर्डरों का सामान्यीकरण करती हैं ताकि दाम और पते एक बार रहें।","t4.league":"खेल वेबसाइटें SQ⁠L प्रश्नों से लीग तालिकाएँ बनाती हैं जो परिणामों को समूह में जोड़ते हैं।","t4.train":"रेल और विमान आरक्षण प्रणालियाँ लेन-देन का उपयोग करती हैं ताकि कोई सीट कभी दो बार न बिके।",
  "t5":"हर डेटाबेस संबंधपरक नहीं होता: कुंजी-मान भंडार, दस्तावेज़ डेटाबेस और ग्राफ़ डेटाबेस (वैकल्पिक या No⁠SQ⁠L डेटाबेस) सख्त तालिकाओं के बदले गति या लचीलापन देते हैं।",
  "q1.m0":"बोर्ड पर: डेटा शब्दकोश के अनुसार {f} 0 से 100 तक का पूर्णांक है। क्लर्क {w} लिखता है। क्या यह संग्रहित होगा?","s1.m0a":"सत्यापन: सीमा जाँच 0 ≤ मान ≤ 100","s1.m0b":"{w} सीमा के भीतर है","s1.m0c":"{w} सीमा से बाहर है",
  "q1.m1":"बोर्ड पर: {n} सदस्य; सदस्य i (i mo⁠d 3) + 1 पुस्तकें उधार लेता है। उधार जोड़ तालिका में कितनी पंक्तियाँ हैं, और हर सदस्य के 3 पुस्तक स्तंभों की तुलना में कितने खाली खाने बचे?","s1.m1":"3 × {n} जगहें − उधार = {z} खाली","a1.m1":"{l} पंक्तियाँ; {z} खाली खाने बचे",
  "q1.m2":"बोर्ड पर: {n} ऑर्डर, {li} ऑर्डर पंक्तियाँ। सपाट तालिका में 9 स्तंभ हैं। इसके खानों की तुलना 3NF डिज़ाइन (ग्राहक, उत्पाद, ऑर्डर, ऑर्डर पंक्ति, हर एक में 3 स्तंभ, 5 उत्पाद) से करो।","s1.m2a":"सपाट: {li} × 9 = {f}","s1.m2b":"3NF: {c} × 3 + 5 × 3 + {n} × 3 + {li} × 3 = {q}","a1.m2":"{f} → {q} खाने",
  "q1.m3":"बोर्ड पर: {n} खिलाड़ी। SE⁠LE⁠CT … WH⁠ER⁠E {g} > {w} GR⁠OU⁠P BY टीम। कितनी पंक्तियाँ WH⁠ER⁠E पार करती हैं, और कितने समूह लौटते हैं?","s1.m3a":"बची पंक्तियाँ: {h} ({l})","s1.m3b":"कम से कम एक पंक्ति वाली टीमें: {g}","a1.m3":"{h} पंक्तियाँ, {g} समूह",
  "q1.m4":"बोर्ड पर: {w} सीटें खाली हैं और एक आरक्षण लेन-देन {n} माँगता है। पुष्टि या वापसी, और बाद में कितनी सीटें खाली?",
  "q2":"एक {g} स्तंभ में {l} हैं। CO⁠UN⁠T(*), SU⁠M, AV⁠G और MA⁠X क्या लौटाते हैं?",
  "q3.1":"एक छात्र तालिका में फ़ोन1, फ़ोन2, फ़ोन3 स्तंभ हैं। कौन-सा सामान्य रूप टूटता है?","s3.1a":"एक ही प्रकार के मान का दोहराया समूह","s3.1b":"फ़ोन अलग तालिका में ले जाओ: 1NF",
  "q3.2":"ऑर्डरपंक्ति(ऑर्डर, उत्पाद, मात्रा, उत्पादनाम) की कुंजी (ऑर्डर, उत्पाद) है। उत्पादनाम कौन-सा सामान्य रूप तोड़ता है?","s3.2a":"उत्पादनाम केवल उत्पाद पर निर्भर है: कुंजी का एक भाग","s3.2b":"आंशिक निर्भरता 2NF तोड़ती है",
  "q3.3":"ऑर्डर(ऑर्डर, ग्राहक, ग्राहकशहर): शहर ग्राहक पर निर्भर है। कौन-सा सामान्य रूप टूटा है?","s3.3a":"ग्राहकशहर ग्राहक पर निर्भर है, जो गैर-कुंजी गुण है","s3.3b":"संक्रामी निर्भरता 3NF तोड़ती है",
  "q4":"एक स्कूल में {s} विद्यार्थी हैं और हर एक अधिकतम {k} क्लबों में जुड़ सकता है; एक क्लब में कई विद्यार्थी हैं। इसे कैसे रखें, और जोड़ तालिका में अधिकतम कितनी पंक्तियाँ?","s4a":"अनेक-से-अनेक → सदस्यता(विद्यार्थी, क्लब) जोड़ तालिका","a4":"अधिकतम {x} पंक्तियाँ",
  "q5":"{f} सीटें खाली हैं। क्लर्क A {a} और क्लर्क B {b} सीटें एक ही क्षण आरक्षित करते हैं, हर एक ताले वाले लेन-देन में। क्या होगा?","s5a":"A पहले पंक्ति पर ताला लगाता है: {f} − {a} = {x}","s5b":"फिर B {x} पढ़कर {b} आरक्षित करता है: {y} बचीं, दोनों पुष्ट","s5c":"फिर B {x} < {b} पढ़ता है: B वापस होता है"
 },
 te:{
  "w.commit":"CO⁠MM⁠IT (నిర్ధారణ)","w.rollback":"RO⁠LL⁠BA⁠CK (వెనక్కి)","s2a":"CO⁠UN⁠T(*) = 4, SU⁠M (మొత్తం) = {s}","s2b":"AV⁠G (సగటు) = {s} ÷ 4 = {a}, MA⁠X (గరిష్ఠం) = {m}",
  "name":"సంబంధిత డేటాబేస్‌లు: కీలు, ER చిత్రాలు, సాధారణీకరణ, SQ⁠L",
  "fsub":"దత్తాంశం కీలతో కలిసిన పట్టికల్లో ఉంటుంది; 3NF వరకు సాధారణీకరిస్తే ప్రతి వాస్తవం ఒకసారే నిల్వ; SQ⁠L ప్రశ్నలు అడుగుతుంది; లావాదేవీలు దత్తాంశాన్ని సరిగ్గా ఉంచుతాయి",
  "idea":"సంబంధిత డేటాబేస్ ప్రతి అంశాన్ని (విద్యార్థి, పుస్తకం, ఆర్డర్) దాని సొంత పట్టికలో ఉంచుతుంది. ప్రాథమిక కీ ప్రతి వరుసను గుర్తిస్తుంది; మరో పట్టికలోని విదేశీ కీ దాన్ని సూచిస్తుంది. అంశ-సంబంధ (ER) చిత్రం బంధాలను చూపుతుంది: ఒకటి-నుంచి-అనేక బంధాన్ని కాకి కాలితో గీస్తారు, అనేక-నుంచి-అనేక బంధాన్ని ఒక కలుపు పట్టిక విడదీస్తుంది. సాధారణీకరణ (1NF → 2NF → 3NF) పునరావృత దత్తాంశాన్ని తొలగించి ప్రతి వాస్తవాన్ని ఒకసారే ఉంచుతుంది. SQ⁠L ప్రశ్నలు వరుసలను ఎంచుకుని, కలిపి, వడపోసి, సంక్షిప్తీకరిస్తాయి; లావాదేవీలు కొన్ని మార్పులను 'అన్నీ లేదా ఏదీ కాదు' చేస్తాయి. ఇక్కడి దత్తాంశం అంతా కల్పితం.",
  "p.m":"చూపే భావన","p.n":"వరుసలు / సభ్యులు / ఆర్డర్లు / ఆటగాళ్లు / అడిగిన సీట్లు","p.w":"విలువ (మార్కు, పుస్తకాలు, గోల్ పరిమితి, ఖాళీ సీట్లు)",
  "ex.school":"🏫 కీలు, దత్తాంశ నిఘంటువు: విద్యార్థులు","ex.library":"📚 ER చిత్రం: గ్రంథాలయ అరువులు","ex.shop":"🛒 సాధారణీకరణ: దుకాణ ఆర్డర్లు","ex.league":"⚽ SQ⁠L ప్రశ్న: క్రీడా లీగ్","ex.train":"🚆 లావాదేవీ: రైలు రిజర్వేషన్",
  "v.rows":"విద్యార్థి పట్టిక వరుసలు","v.new":"కొత్త మార్కు {w}","v.keys":"కీలు","v.mem":"సభ్యులు","v.loans":"కలుపు పట్టిక వరుసలు","v.nulls":"తప్పిన ఖాళీ గడులు","v.orders":"ఆర్డర్లు","v.lines":"ఆర్డర్ వరుసలు","v.flat":"ఒకే చదును పట్టిక గడులు","v.norm":"3NF తర్వాత గడులు","v.players":"ఆటగాళ్లు","v.where":"గోల్స్ > {w} వరుసలు","v.groups":"సమూహాలు (జట్లు)","v.free":"ఖాళీ సీట్లు","v.ask":"అడిగిన సీట్లు","v.result":"ఫలితం","v.after":"తర్వాత ఖాళీ సీట్లు",
  "c.acc":"ఆమోదం","c.rej":"ధృవీకరణ తిరస్కరించింది","c.dd":"దత్తాంశ నిఘంటువు","c.f":"క్షేత్రం","c.ty":"రకం","c.sz":"పరిమాణం","c.val":"ధృవీకరణ","c.key":"కీ","c.uniq":"ఏకైకం, ఖాళీ కాదు","c.pres":"ఉనికి తనిఖీ","c.look":"తరగతి పట్టికలో ఉండాలి","c.more":"+ మరో {k} వరుసలు",
  "c.nm":"ఆశా,బెన్,చెన్,దివ్య,ఏలి,ఫరా,గోపాల్,హానా,ఇవాన్,జయ,కోఫీ,లీనా","c.teams":"సింహాలు,గద్దలు,తోకచుక్కలు,నదులు",
  "c.mn":"అనేక-నుంచి-అనేక నేరుగా నిల్వ కాదు → కలుపు అంశం","c.link":"కలుపు పట్టిక: {l} వరుసలు · {z} ఖాళీ గడులు తప్పాయి",
  "c.st0":"ఒక ఆర్డర్ లోపల ఉత్పత్తుల పునరావృత సమూహాలు","c.st1":"1NF: అణు విలువలు, పునరావృత సమూహాలు లేవు; కీ (ఆర్డర్, ఉత్పత్తి)","c.st2":"2NF: ఏ గుణమూ కీలోని ఒక భాగంపై మాత్రమే ఆధారపడదు","c.st3":"3NF: ఏ గుణమూ మరో కీ-కాని గుణంపై ఆధారపడదు",
  "c.cells":"ఒక చదును పట్టిక {f} గడులు → 3NF {q} గడులు","c.rep":"కస్టమర్, ఉత్పత్తి {x} పునరావృత గడులు తొలగాయి","c.fd":"ఆధారాలు, 3NF పట్టికలు",
  "c.res":"ఫలితం","c.none":"వరుసలు లేవు","c.above":"{b} సగటు కంటే ఎక్కువ","c.whereH":"WH⁠ER⁠E {n} లో {h} వరుసలు ఉంచుతుంది","c.sql":"SQ⁠L (చూపడానికే, నడపం)",
  "c.seats":"ఖాళీ సీట్లు: {w}","c.lock":"వరుసకు తాళం","c.wait":"వేచి ఉంది…","c.read":"{x} చదువుతుంది","c.okmsg":"✔ నిర్ధారణ: {n} సీట్లు రిజర్వ్, {x} మిగిలాయి","c.nomsg":"↩ వెనక్కి: {n} సీట్లు అడిగారు, {w} మాత్రమే ఖాళీ","c.acid":"AC⁠ID: అణు · సుసంగత · వేరు · మన్నిక",
  "t1.m0":"విద్యార్థి పట్టికలో {p} వరుసలు, ప్రతిదానికీ ఏకైక సంఖ్య (ప్రాథమిక కీ). కొత్త మార్కు {w} 0–100 పరిధి తనిఖీని దాటుతుంది.","t1.m0x":"కొత్త మార్కు {w} 0–100 పరిధి తనిఖీని ఉల్లంఘిస్తుంది, కాబట్టి నిల్వ చేసే ముందే డేటాబేస్ తిరస్కరిస్తుంది.",
  "t1.m1":"{n} సభ్యుల వద్ద {l} అరువులు. అరువు కలుపు పట్టిక అనేక-నుంచి-అనేక బంధాన్ని రెండు ఒకటి-నుంచి-అనేక బంధాలుగా మార్చి {z} ఖాళీ పుస్తక గడులను తప్పిస్తుంది.",
  "t1.m2":"{n} ఆర్డర్లు, {li} ఆర్డర్ వరుసలు: ఒక చదును పట్టికకు {f} గడులు, నాలుగు 3NF పట్టికలకు {q}, ప్రతి కస్టమర్ నగరం ఒకసారే నిల్వ.",
  "t1.m3":"WH⁠ER⁠E గోల్స్ > {w} తో {h} వరుసలు మిగులుతాయి; GR⁠OU⁠P BY వాటిని {g} జట్టు మొత్తాలుగా మారుస్తుంది. సగటు {a} గోల్స్, {b} ఆటగాళ్లు దాని పైన.",
  "t1.m4":"{n} సీట్లు అడిగారు, {w} ఖాళీ: లావాదేవీ నిర్ధారణ, {x} సీట్లు మిగిలాయి. రెండో గుమాస్తా తాళం కోసం వేచి ఉంటాడు, కాబట్టి ఏ సీటూ రెండుసార్లు అమ్ముడవదు.","t1.m4x":"{n} సీట్లు అడిగారు కానీ {w} మాత్రమే ఖాళీ: లావాదేవీ వెనక్కి, ఏదీ మారదు — అన్నీ లేదా ఏదీ కాదు.",
  "t2.m0":"ప్రాథమిక కీ ప్రతి వరుసకూ ఏకైకం; విదేశీ కీ మరో పట్టికలోని ప్రాథమిక కీకి సరిపోవాలి (సూచన సమగ్రత). దత్తాంశ నిఘంటువు ప్రతి క్షేత్ర రకం, పరిమాణం, ధృవీకరణ నమోదు చేస్తుంది.",
  "t2.m1":"ER చిత్రంలో ప్రతి అంశం ఒక పెట్టె; కాకి కాలు 'అనేక' చివరను సూచిస్తుంది. అనేక-నుంచి-అనేక సంబంధానికి సంయుక్త కీ ఉన్న కలుపు అంశం కావాలి.",
  "t2.m2":"3NF నియమం: ప్రతి కీ-కాని గుణం కీపై, మొత్తం కీపై, కీపై మాత్రమే ఆధారపడాలి. అప్పుడు కస్టమర్ నగరం మారితే ఒక్క గడే మారుతుంది, డజన్లు కాదు.",
  "t2.m3":"SE⁠LE⁠CT నిలువు వరుసలు ఎంచుకుంటుంది, FR⁠OM … JO⁠IN సరిపోయే కీలతో పట్టికలను కలుపుతుంది, WH⁠ER⁠E వరుసలను వడపోస్తుంది, GR⁠OU⁠P BY తో CO⁠UN⁠T, SU⁠M, AV⁠G, MA⁠X సంక్షిప్తం, OR⁠DE⁠R BY క్రమం. ఉపప్రశ్న సగటు వంటి విలువను ఇవ్వగలదు.",
  "t2.m4":"లావాదేవీ అన్నీ-లేదా-ఏదీ-కాదు (అణు), దత్తాంశాన్ని చెల్లేలా ఉంచుతుంది (సుసంగత), ఇతరుల వల్ల చెదరదు (వేరు, రికార్డు తాళాలతో), నిర్ధారణ తర్వాత క్రాష్‌ను తట్టుకుంటుంది (మన్నిక).",
  "t3.m0":"అడగండి: విద్యార్థి పేరు ప్రాథమిక కీ కాగలదా? ఇద్దరికి ఒకే పేరు ఉంటే ఏం తప్పుతుంది?",
  "t3.m1":"అడగండి: సభ్య పట్టికలో పుస్తకం1, పుస్తకం2, పుస్తకం3 నిలువు వరుసలు ఎందుకు పెట్టలేం?",
  "t3.m2":"అడగండి: ఒక కస్టమర్ నగరం మారితే చదును పట్టికలో ఎన్ని గడులు మారతాయి, 3NF తర్వాత ఎన్ని?",
  "t3.m3":"అడగండి: WH⁠ER⁠E బదులు HA⁠VI⁠NG SU⁠M(గోల్స్) > 30 రాస్తే ఏం మారుతుంది? (HA⁠VI⁠NG సమూహాలను, WH⁠ER⁠E వరుసలను వడపోస్తాయి.)",
  "t3.m4":"అడగండి: ఇద్దరు గుమాస్తాలు ఒకే క్షణంలో 'ఒక సీటు ఖాళీ' అని చదివితే, తాళం లేకుండా ఏం జరగవచ్చు?",
  "t4.school":"పాఠశాల వ్యవస్థలు విద్యార్థులు, తరగతులు, మార్కులను ఇలాంటి కలిసిన పట్టికల్లో ఉంచుతాయి.","t4.library":"గ్రంథాలయాలు ప్రతి అరువును ఒక సభ్యుడిని, ఒక పుస్తకాన్ని కలిపే వరుసగా నమోదు చేస్తాయి.","t4.shop":"ఆన్‌లైన్ దుకాణాలు ఆర్డర్లను సాధారణీకరించి ధరలు, చిరునామాలను ఒకసారే ఉంచుతాయి.","t4.league":"క్రీడా వెబ్‌సైట్లు ఫలితాలను సమూహాలుగా కూడే SQ⁠L ప్రశ్నలతో లీగ్ పట్టికలు తయారు చేస్తాయి.","t4.train":"రైలు, విమాన రిజర్వేషన్ వ్యవస్థలు లావాదేవీలు వాడతాయి, ఏ సీటూ రెండుసార్లు అమ్మకుండా.",
  "t5":"ప్రతి డేటాబేస్ సంబంధితం కాదు: కీ-విలువ నిల్వలు, పత్ర డేటాబేస్‌లు, గ్రాఫ్ డేటాబేస్‌లు (ప్రత్యామ్నాయ లేదా No⁠SQ⁠L డేటాబేస్‌లు) కఠిన పట్టికలకు బదులు వేగం లేదా వశ్యత ఇస్తాయి.",
  "q1.m0":"బోర్డుపై: దత్తాంశ నిఘంటువు ప్రకారం {f} 0 నుంచి 100 వరకు పూర్ణాంకం. గుమాస్తా {w} టైప్ చేస్తాడు. నిల్వ అవుతుందా?","s1.m0a":"ధృవీకరణ: పరిధి తనిఖీ 0 ≤ విలువ ≤ 100","s1.m0b":"{w} పరిధి లోపల ఉంది","s1.m0c":"{w} పరిధి బయట ఉంది",
  "q1.m1":"బోర్డుపై: {n} సభ్యులు; సభ్యుడు i (i mo⁠d 3) + 1 పుస్తకాలు తీసుకుంటాడు. అరువు కలుపు పట్టికలో ఎన్ని వరుసలు, సభ్యునికి 3 పుస్తక నిలువు వరుసలతో పోలిస్తే ఎన్ని ఖాళీ గడులు తప్పాయి?","s1.m1":"3 × {n} స్థానాలు − అరువులు = {z} ఖాళీ","a1.m1":"{l} వరుసలు; {z} ఖాళీ గడులు తప్పాయి",
  "q1.m2":"బోర్డుపై: {n} ఆర్డర్లు, {li} ఆర్డర్ వరుసలు. చదును పట్టికలో 9 నిలువు వరుసలు. దాని గడులను 3NF రూపకల్పనతో (కస్టమర్, ఉత్పత్తి, ఆర్డర్, ఆర్డర్ వరుస, ఒక్కోదానికి 3 నిలువు వరుసలు, 5 ఉత్పత్తులు) పోల్చండి.","s1.m2a":"చదును: {li} × 9 = {f}","s1.m2b":"3NF: {c} × 3 + 5 × 3 + {n} × 3 + {li} × 3 = {q}","a1.m2":"{f} → {q} గడులు",
  "q1.m3":"బోర్డుపై: {n} ఆటగాళ్లు. SE⁠LE⁠CT … WH⁠ER⁠E {g} > {w} GR⁠OU⁠P BY జట్టు. ఎన్ని వరుసలు WH⁠ER⁠E దాటుతాయి, ఎన్ని సమూహాలు వస్తాయి?","s1.m3a":"మిగిలిన వరుసలు: {h} ({l})","s1.m3b":"కనీసం ఒక వరుస ఉన్న జట్లు: {g}","a1.m3":"{h} వరుసలు, {g} సమూహాలు",
  "q1.m4":"బోర్డుపై: {w} సీట్లు ఖాళీ, ఒక రిజర్వేషన్ లావాదేవీ {n} అడుగుతుంది. నిర్ధారణా, వెనక్కా, తర్వాత ఎన్ని సీట్లు ఖాళీ?",
  "q2":"ఒక {g} నిలువు వరుసలో {l} ఉన్నాయి. CO⁠UN⁠T(*), SU⁠M, AV⁠G, MA⁠X ఏమి ఇస్తాయి?",
  "q3.1":"ఒక విద్యార్థి పట్టికలో ఫోన్1, ఫోన్2, ఫోన్3 నిలువు వరుసలు ఉన్నాయి. ఏ సాధారణ రూపం ఉల్లంఘన?","s3.1a":"ఒకే రకం విలువ పునరావృత సమూహం","s3.1b":"ఫోన్లను వేరే పట్టికకు మార్చండి: 1NF",
  "q3.2":"ఆర్డర్‌వరుస(ఆర్డర్, ఉత్పత్తి, పరిమాణం, ఉత్పత్తిపేరు) కీ (ఆర్డర్, ఉత్పత్తి). ఉత్పత్తిపేరు ఏ సాధారణ రూపాన్ని ఉల్లంఘిస్తుంది?","s3.2a":"ఉత్పత్తిపేరు ఉత్పత్తిపై మాత్రమే ఆధారపడుతుంది: కీలో ఒక భాగం","s3.2b":"పాక్షిక ఆధారం 2NF ను ఉల్లంఘిస్తుంది",
  "q3.3":"ఆర్డర్(ఆర్డర్, కస్టమర్, కస్టమర్‌నగరం): నగరం కస్టమర్‌పై ఆధారపడుతుంది. ఏ సాధారణ రూపం ఉల్లంఘన?","s3.3a":"కస్టమర్‌నగరం కీ-కాని గుణమైన కస్టమర్‌పై ఆధారపడుతుంది","s3.3b":"సంక్రమణ ఆధారం 3NF ను ఉల్లంఘిస్తుంది",
  "q4":"ఒక పాఠశాలలో {s} విద్యార్థులు, ప్రతి ఒక్కరు గరిష్ఠంగా {k} క్లబ్బుల్లో చేరవచ్చు; ఒక క్లబ్బులో చాలామంది. దీన్ని ఎలా నిల్వ చేయాలి, కలుపు పట్టికలో గరిష్ఠ వరుసలు ఎన్ని?","s4a":"అనేక-నుంచి-అనేక → సభ్యత్వం(విద్యార్థి, క్లబ్బు) కలుపు పట్టిక","a4":"గరిష్ఠంగా {x} వరుసలు",
  "q5":"{f} సీట్లు ఖాళీ. గుమాస్తా A {a}, గుమాస్తా B {b} సీట్లు ఒకే క్షణంలో రిజర్వ్ చేస్తారు, ఒక్కొక్కరు తాళం ఉన్న లావాదేవీలో. ఏం జరుగుతుంది?","s5a":"A ముందుగా వరుసకు తాళం: {f} − {a} = {x}","s5b":"తర్వాత B {x} చదివి {b} రిజర్వ్: {y} మిగిలాయి, రెండూ నిర్ధారణ","s5c":"తర్వాత B {x} < {b} చదువుతాడు: B వెనక్కి"
 },
 ta:{
  "w.commit":"CO⁠MM⁠IT (உறுதி)","w.rollback":"RO⁠LL⁠BA⁠CK (திரும்பப் பெறல்)","s2a":"CO⁠UN⁠T(*) = 4, SU⁠M (கூட்டுத்தொகை) = {s}","s2b":"AV⁠G (சராசரி) = {s} ÷ 4 = {a}, MA⁠X (பெருமம்) = {m}",
  "name":"உறவுநிலைத் தரவுத்தளங்கள்: சாவிகள், ER வரைபடங்கள், இயல்பாக்கம், SQ⁠L",
  "fsub":"தரவு சாவிகளால் இணைந்த அட்டவணைகளில் இருக்கும்; 3NF வரை இயல்பாக்கினால் ஒவ்வொரு உண்மையும் ஒருமுறையே சேமிப்பு; SQ⁠L கேள்வி கேட்கும்; பரிவர்த்தனைகள் தரவைச் சரியாக வைக்கும்",
  "idea":"உறவுநிலைத் தரவுத்தளம் ஒவ்வொரு உருப்படியையும் (மாணவர், நூல், ஆர்டர்) தனி அட்டவணையில் வைக்கிறது. முதன்மைச் சாவி ஒவ்வொரு வரிசையையும் அடையாளம் காட்டும்; வேறு அட்டவணையில் உள்ள அயல் சாவி அதைச் சுட்டும். உருப்படி-உறவு (ER) வரைபடம் இணைப்புகளைக் காட்டும்: ஒன்று-பல இணைப்பு காகக் கால் குறியால் வரையப்படும், பல-பல இணைப்பு ஓர் இணைப்பு அட்டவணையால் பிரிக்கப்படும். இயல்பாக்கம் (1NF → 2NF → 3NF) மீண்டும் வரும் தரவை நீக்கி ஒவ்வொரு உண்மையையும் ஒருமுறையே வைக்கும். SQ⁠L கேள்விகள் வரிசைகளைத் தேர்ந்தெடுத்து, இணைத்து, வடிகட்டி, சுருக்கும்; பரிவர்த்தனைகள் பல மாற்றங்களை 'எல்லாம் அல்லது ஒன்றும் இல்லை' ஆக்கும். இங்குள்ள தரவு அனைத்தும் கற்பனை.",
  "p.m":"காட்டும் கருத்து","p.n":"வரிசைகள் / உறுப்பினர் / ஆர்டர்கள் / வீரர்கள் / கேட்ட இருக்கைகள்","p.w":"மதிப்பு (மதிப்பெண், நூல்கள், கோல் வரம்பு, காலி இருக்கைகள்)",
  "ex.school":"🏫 சாவிகளும் தரவு அகராதியும்: மாணவர்கள்","ex.library":"📚 ER வரைபடம்: நூலக இரவல்","ex.shop":"🛒 இயல்பாக்கம்: கடை ஆர்டர்கள்","ex.league":"⚽ SQ⁠L கேள்வி: விளையாட்டுக் கூட்டிணைவு","ex.train":"🚆 பரிவர்த்தனை: ரயில் முன்பதிவு",
  "v.rows":"மாணவர் அட்டவணை வரிசைகள்","v.new":"புதிய மதிப்பெண் {w}","v.keys":"சாவிகள்","v.mem":"உறுப்பினர்கள்","v.loans":"இணைப்பு அட்டவணை வரிசைகள்","v.nulls":"தவிர்த்த வெற்றுக் கட்டங்கள்","v.orders":"ஆர்டர்கள்","v.lines":"ஆர்டர் வரிகள்","v.flat":"ஒரே தட்டை அட்டவணைக் கட்டங்கள்","v.norm":"3NF க்குப் பின் கட்டங்கள்","v.players":"வீரர்கள்","v.where":"கோல் > {w} வரிசைகள்","v.groups":"குழுக்கள் (அணிகள்)","v.free":"காலி இருக்கைகள்","v.ask":"கேட்ட இருக்கைகள்","v.result":"முடிவு","v.after":"பின்னர் காலி இருக்கைகள்",
  "c.acc":"ஏற்பு","c.rej":"சரிபார்ப்பு மறுத்தது","c.dd":"தரவு அகராதி","c.f":"புலம்","c.ty":"வகை","c.sz":"அளவு","c.val":"சரிபார்ப்பு","c.key":"சாவி","c.uniq":"தனித்துவம், வெறுமை இல்லை","c.pres":"இருப்புச் சோதனை","c.look":"வகுப்பு அட்டவணையில் இருக்க வேண்டும்","c.more":"+ இன்னும் {k} வரிசைகள்",
  "c.nm":"ஆஷா,பென்,சென்,திவ்யா,எலி,ஃபரா,கோபால்,ஹனா,இவான்,ஜெயா,கோஃபி,லீனா","c.teams":"சிங்கங்கள்,பருந்துகள்,வால்மீன்கள்,நதிகள்",
  "c.mn":"பல-பல நேரடியாகச் சேமிக்க முடியாது → இணைப்பு உருப்படி","c.link":"இணைப்பு அட்டவணை: {l} வரிசைகள் · {z} வெற்றுக் கட்டங்கள் தவிர்ப்பு",
  "c.st0":"ஒரு ஆர்டருக்குள் பொருள்களின் மீளும் குழுக்கள்","c.st1":"1NF: அணு மதிப்புகள், மீளும் குழு இல்லை; சாவி (ஆர்டர், பொருள்)","c.st2":"2NF: எந்தப் பண்பும் சாவியின் ஒரு பகுதியை மட்டும் சாராது","c.st3":"3NF: எந்தப் பண்பும் மற்றொரு சாவியல்லாப் பண்பைச் சாராது",
  "c.cells":"ஒரு தட்டை அட்டவணை {f} கட்டங்கள் → 3NF {q} கட்டங்கள்","c.rep":"வாடிக்கையாளர், பொருள் {x} மீளும் கட்டங்கள் நீக்கம்","c.fd":"சார்புகளும் 3NF அட்டவணைகளும்",
  "c.res":"முடிவு","c.none":"வரிசை இல்லை","c.above":"{b} சராசரிக்கு மேல்","c.whereH":"WH⁠ER⁠E {n} இல் {h} வரிசைகளை வைக்கும்","c.sql":"SQ⁠L (காட்ட மட்டும், இயக்கவில்லை)",
  "c.seats":"காலி இருக்கைகள்: {w}","c.lock":"வரிசைப் பூட்டு","c.wait":"காத்திருக்கிறது…","c.read":"{x} படிக்கிறது","c.okmsg":"✔ உறுதி: {n} இருக்கைகள் முன்பதிவு, {x} மீதம்","c.nomsg":"↩ திரும்பப் பெறல்: {n} கேட்டது, {w} மட்டுமே காலி","c.acid":"AC⁠ID: அணு · சீரான · தனித்த · நிலைத்த",
  "t1.m0":"மாணவர் அட்டவணையில் {p} வரிசைகள், ஒவ்வொன்றுக்கும் தனித்த எண் (முதன்மைச் சாவி). புதிய மதிப்பெண் {w} 0–100 வரம்புச் சோதனையைக் கடக்கிறது.","t1.m0x":"புதிய மதிப்பெண் {w} 0–100 வரம்புச் சோதனையை மீறுகிறது, எனவே சேமிக்கும் முன்பே தரவுத்தளம் மறுக்கிறது.",
  "t1.m1":"{n} உறுப்பினர்களிடம் {l} இரவல்கள். இரவல் இணைப்பு அட்டவணை பல-பல இணைப்பை இரண்டு ஒன்று-பல இணைப்புகளாக மாற்றி {z} வெற்று நூல் கட்டங்களைத் தவிர்க்கிறது.",
  "t1.m2":"{n} ஆர்டர்கள், {li} ஆர்டர் வரிகள்: ஒரு தட்டை அட்டவணைக்கு {f} கட்டங்கள், நான்கு 3NF அட்டவணைகளுக்கு {q}, ஒவ்வொரு வாடிக்கையாளரின் ஊரும் ஒருமுறையே.",
  "t1.m3":"WH⁠ER⁠E கோல் > {w} {h} வரிசைகளை வைக்கிறது; GR⁠OU⁠P BY அவற்றை {g} அணி மொத்தங்களாக்குகிறது. சராசரி {a} கோல், {b} வீரர்கள் அதற்கு மேல்.",
  "t1.m4":"{n} இருக்கைகள் கேட்கப்பட்டன, {w} காலி: பரிவர்த்தனை உறுதி, {x} இருக்கைகள் மீதம். இரண்டாம் எழுத்தர் பூட்டுக்குக் காத்திருப்பதால் எந்த இருக்கையும் இருமுறை விற்கப்படாது.","t1.m4x":"{n} கேட்கப்பட்டன, ஆனால் {w} மட்டுமே காலி: பரிவர்த்தனை திரும்பப் பெறப்படுகிறது, ஒன்றும் மாறாது — எல்லாம் அல்லது ஒன்றும் இல்லை.",
  "t2.m0":"முதன்மைச் சாவி ஒவ்வொரு வரிசைக்கும் தனித்துவம்; அயல் சாவி வேறு அட்டவணையின் முதன்மைச் சாவியுடன் பொருந்த வேண்டும் (குறிப்பு ஒருமைப்பாடு). தரவு அகராதி ஒவ்வொரு புலத்தின் வகை, அளவு, சரிபார்ப்பைப் பதிவு செய்யும்.",
  "t2.m1":"ER வரைபடத்தில் ஒவ்வொரு உருப்படியும் ஒரு பெட்டி; காகக் கால் 'பல' முனையைக் குறிக்கும். பல-பல உறவுக்குக் கூட்டுச் சாவி கொண்ட இணைப்பு உருப்படி தேவை.",
  "t2.m2":"3NF விதி: ஒவ்வொரு சாவியல்லாப் பண்பும் சாவியை, முழுச் சாவியை, சாவியை மட்டுமே சார்ந்திருக்க வேண்டும். அப்போது வாடிக்கையாளரின் ஊர் மாறினால் ஒரே கட்டம் மாறும், டஜன்கள் அல்ல.",
  "t2.m3":"SE⁠LE⁠CT நெடுவரிசைகளைத் தேர்வு செய்யும், FR⁠OM … JO⁠IN பொருந்தும் சாவிகளில் அட்டவணைகளை இணைக்கும், WH⁠ER⁠E வரிசைகளை வடிகட்டும், GR⁠OU⁠P BY உடன் CO⁠UN⁠T, SU⁠M, AV⁠G, MA⁠X சுருக்கம், OR⁠DE⁠R BY வரிசைப்படுத்தும். உட்கேள்வி சராசரி போன்ற மதிப்பைத் தரும்.",
  "t2.m4":"பரிவர்த்தனை எல்லாம்-அல்லது-ஒன்றுமில்லை (அணு), தரவைச் செல்லுபடியாக வைக்கும் (சீரான), பிறரால் குலையாது (தனித்த, பதிவுப் பூட்டால்), உறுதிக்குப் பின் செயலிழப்பையும் தாங்கும் (நிலைத்த).",
  "t3.m0":"கேளுங்கள்: மாணவர் பெயர் முதன்மைச் சாவியாக இருக்கலாமா? இருவருக்கு ஒரே பெயர் இருந்தால் என்ன தவறு நிகழும்?",
  "t3.m1":"கேளுங்கள்: உறுப்பினர் அட்டவணையில் நூல்1, நூல்2, நூல்3 நெடுவரிசைகளை ஏன் வைக்க முடியாது?",
  "t3.m2":"கேளுங்கள்: ஒரு வாடிக்கையாளர் ஊர் மாறினால் தட்டை அட்டவணையில் எத்தனை கட்டங்கள் மாறும், 3NF க்குப் பின் எத்தனை?",
  "t3.m3":"கேளுங்கள்: WH⁠ER⁠E க்குப் பதில் HA⁠VI⁠NG SU⁠M(கோல்) > 30 எழுதினால் என்ன மாறும்? (HA⁠VI⁠NG குழுக்களை, WH⁠ER⁠E வரிசைகளை வடிகட்டும்.)",
  "t3.m4":"கேளுங்கள்: இரு எழுத்தர்கள் ஒரே கணத்தில் 'ஒரு இருக்கை காலி' எனப் படித்தால், பூட்டு இல்லாமல் என்ன நடக்கலாம்?",
  "t4.school":"பள்ளி அமைப்புகள் மாணவர்கள், வகுப்புகள், மதிப்பெண்களை இதுபோன்ற இணைந்த அட்டவணைகளில் வைக்கின்றன.","t4.library":"நூலகங்கள் ஒவ்வொரு இரவலையும் ஒரு உறுப்பினரையும் ஒரு நூலையும் இணைக்கும் வரிசையாகப் பதிவு செய்கின்றன.","t4.shop":"இணையக் கடைகள் ஆர்டர்களை இயல்பாக்கி விலைகளையும் முகவரிகளையும் ஒருமுறையே வைக்கின்றன.","t4.league":"விளையாட்டு இணையதளங்கள் முடிவுகளைக் குழுவாக்கிக் கூட்டும் SQ⁠L கேள்விகளால் புள்ளிப் பட்டியல் உருவாக்குகின்றன.","t4.train":"ரயில், விமான முன்பதிவு அமைப்புகள் பரிவர்த்தனைகளைப் பயன்படுத்துவதால் எந்த இருக்கையும் இருமுறை விற்கப்படாது.",
  "t5":"எல்லாத் தரவுத்தளங்களும் உறவுநிலை அல்ல: சாவி-மதிப்புச் சேமிப்புகள், ஆவணத் தரவுத்தளங்கள், வரைபடத் தரவுத்தளங்கள் (மாற்று அல்லது No⁠SQ⁠L தரவுத்தளங்கள்) கடுமையான அட்டவணைகளுக்குப் பதில் வேகம் அல்லது நெகிழ்வைத் தரும்.",
  "q1.m0":"பலகையில்: தரவு அகராதிப்படி {f} 0 முதல் 100 வரையிலான முழு எண். எழுத்தர் {w} தட்டச்சு செய்கிறார். சேமிக்கப்படுமா?","s1.m0a":"சரிபார்ப்பு: வரம்புச் சோதனை 0 ≤ மதிப்பு ≤ 100","s1.m0b":"{w} வரம்புக்குள் உள்ளது","s1.m0c":"{w} வரம்புக்கு வெளியே உள்ளது",
  "q1.m1":"பலகையில்: {n} உறுப்பினர்கள்; உறுப்பினர் i (i mo⁠d 3) + 1 நூல்கள் இரவல் பெறுகிறார். இரவல் இணைப்பு அட்டவணையில் எத்தனை வரிசைகள், உறுப்பினருக்கு 3 நூல் நெடுவரிசைகளுடன் ஒப்பிட்டால் எத்தனை வெற்றுக் கட்டங்கள் தவிர்ப்பு?","s1.m1":"3 × {n} இடங்கள் − இரவல்கள் = {z} வெற்று","a1.m1":"{l} வரிசைகள்; {z} வெற்றுக் கட்டங்கள் தவிர்ப்பு",
  "q1.m2":"பலகையில்: {n} ஆர்டர்கள், {li} ஆர்டர் வரிகள். தட்டை அட்டவணையில் 9 நெடுவரிசைகள். அதன் கட்டங்களை 3NF வடிவமைப்புடன் (வாடிக்கையாளர், பொருள், ஆர்டர், ஆர்டர் வரி, ஒவ்வொன்றிலும் 3 நெடுவரிசைகள், 5 பொருள்கள்) ஒப்பிடுக.","s1.m2a":"தட்டை: {li} × 9 = {f}","s1.m2b":"3NF: {c} × 3 + 5 × 3 + {n} × 3 + {li} × 3 = {q}","a1.m2":"{f} → {q} கட்டங்கள்",
  "q1.m3":"பலகையில்: {n} வீரர்கள். SE⁠LE⁠CT … WH⁠ER⁠E {g} > {w} GR⁠OU⁠P BY அணி. எத்தனை வரிசைகள் WH⁠ER⁠E ஐக் கடக்கும், எத்தனை குழுக்கள் வரும்?","s1.m3a":"வைத்த வரிசைகள்: {h} ({l})","s1.m3b":"குறைந்தது ஒரு வரிசையுள்ள அணிகள்: {g}","a1.m3":"{h} வரிசைகள், {g} குழுக்கள்",
  "q1.m4":"பலகையில்: {w} இருக்கைகள் காலி, ஒரு முன்பதிவுப் பரிவர்த்தனை {n} கேட்கிறது. உறுதியா, திரும்பப் பெறலா, பின்னர் எத்தனை காலி?",
  "q2":"ஒரு {g} நெடுவரிசையில் {l} உள்ளன. CO⁠UN⁠T(*), SU⁠M, AV⁠G, MA⁠X என்ன தரும்?",
  "q3.1":"ஒரு மாணவர் அட்டவணையில் தொலைபேசி1, தொலைபேசி2, தொலைபேசி3 நெடுவரிசைகள். எந்த இயல்பு வடிவம் மீறப்படுகிறது?","s3.1a":"ஒரே வகை மதிப்பின் மீளும் குழு","s3.1b":"தொலைபேசிகளைத் தனி அட்டவணைக்கு மாற்று: 1NF",
  "q3.2":"ஆர்டர்வரி(ஆர்டர், பொருள், அளவு, பொருள்பெயர்) சாவி (ஆர்டர், பொருள்). பொருள்பெயர் எந்த இயல்பு வடிவத்தை மீறும்?","s3.2a":"பொருள்பெயர் பொருளை மட்டும் சார்ந்தது: சாவியின் ஒரு பகுதி","s3.2b":"பகுதிச் சார்பு 2NF ஐ மீறும்",
  "q3.3":"ஆர்டர்(ஆர்டர், வாடிக்கையாளர், வாடிக்கையாளர்ஊர்): ஊர் வாடிக்கையாளரைச் சார்ந்தது. எந்த இயல்பு வடிவம் மீறப்படுகிறது?","s3.3a":"வாடிக்கையாளர்ஊர் சாவியல்லாப் பண்பான வாடிக்கையாளரைச் சார்ந்தது","s3.3b":"கடப்புச் சார்பு 3NF ஐ மீறும்",
  "q4":"ஒரு பள்ளியில் {s} மாணவர்கள், ஒவ்வொருவரும் அதிகம் {k} மன்றங்களில் சேரலாம்; ஒரு மன்றத்தில் பலர். இதை எப்படிச் சேமிப்பது, இணைப்பு அட்டவணையில் அதிக வரிசைகள் எத்தனை?","s4a":"பல-பல → உறுப்பினர்நிலை(மாணவர், மன்றம்) இணைப்பு அட்டவணை","a4":"அதிகம் {x} வரிசைகள்",
  "q5":"{f} இருக்கைகள் காலி. எழுத்தர் A {a}, எழுத்தர் B {b} இருக்கைகளை ஒரே கணத்தில் முன்பதிவு செய்கிறார்கள், ஒவ்வொருவரும் பூட்டுடன் பரிவர்த்தனையில். என்ன நிகழும்?","s5a":"A முதலில் வரிசையைப் பூட்டுகிறார்: {f} − {a} = {x}","s5b":"பின் B {x} படித்து {b} முன்பதிவு: {y} மீதம், இரண்டும் உறுதி","s5c":"பின் B {x} < {b} படிக்கிறார்: B திரும்பப் பெறல்"
 },
 kn:{
  "w.commit":"CO⁠MM⁠IT (ದೃಢ)","w.rollback":"RO⁠LL⁠BA⁠CK (ಹಿಂತೆಗೆತ)","s2a":"CO⁠UN⁠T(*) = 4, SU⁠M (ಮೊತ್ತ) = {s}","s2b":"AV⁠G (ಸರಾಸರಿ) = {s} ÷ 4 = {a}, MA⁠X (ಗರಿಷ್ಠ) = {m}",
  "name":"ಸಂಬಂಧಾತ್ಮಕ ಡೇಟಾಬೇಸ್‌ಗಳು: ಕೀಲಿಗಳು, ER ಚಿತ್ರಗಳು, ಸಾಮಾನ್ಯೀಕರಣ, SQ⁠L",
  "fsub":"ದತ್ತಾಂಶ ಕೀಲಿಗಳಿಂದ ಜೋಡಿಸಿದ ಕೋಷ್ಟಕಗಳಲ್ಲಿರುತ್ತದೆ; 3NF ವರೆಗೆ ಸಾಮಾನ್ಯೀಕರಿಸಿದರೆ ಪ್ರತಿ ಸಂಗತಿ ಒಮ್ಮೆ ಮಾತ್ರ; SQ⁠L ಪ್ರಶ್ನೆ ಕೇಳುತ್ತದೆ; ವಹಿವಾಟುಗಳು ದತ್ತಾಂಶವನ್ನು ಸರಿಯಾಗಿಡುತ್ತವೆ",
  "idea":"ಸಂಬಂಧಾತ್ಮಕ ಡೇಟಾಬೇಸ್ ಪ್ರತಿ ಘಟಕವನ್ನು (ವಿದ್ಯಾರ್ಥಿ, ಪುಸ್ತಕ, ಆರ್ಡರ್) ತನ್ನದೇ ಕೋಷ್ಟಕದಲ್ಲಿಡುತ್ತದೆ. ಪ್ರಾಥಮಿಕ ಕೀಲಿ ಪ್ರತಿ ಸಾಲನ್ನು ಗುರುತಿಸುತ್ತದೆ; ಇನ್ನೊಂದು ಕೋಷ್ಟಕದ ವಿದೇಶಿ ಕೀಲಿ ಅದನ್ನು ಸೂಚಿಸುತ್ತದೆ. ಘಟಕ-ಸಂಬಂಧ (ER) ಚಿತ್ರ ಕೊಂಡಿಗಳನ್ನು ತೋರಿಸುತ್ತದೆ: ಒಂದು-ಹಲವು ಕೊಂಡಿಯನ್ನು ಕಾಗೆ ಕಾಲಿನ ಗುರುತಿನಿಂದ ಬಿಡಿಸುತ್ತಾರೆ, ಹಲವು-ಹಲವು ಕೊಂಡಿಯನ್ನು ಒಂದು ಜೋಡಣಾ ಕೋಷ್ಟಕ ವಿಭಜಿಸುತ್ತದೆ. ಸಾಮಾನ್ಯೀಕರಣ (1NF → 2NF → 3NF) ಪುನರಾವರ್ತಿತ ದತ್ತಾಂಶ ತೆಗೆದು ಪ್ರತಿ ಸಂಗತಿಯನ್ನು ಒಮ್ಮೆ ಇಡುತ್ತದೆ. SQ⁠L ಪ್ರಶ್ನೆಗಳು ಸಾಲುಗಳನ್ನು ಆರಿಸಿ, ಜೋಡಿಸಿ, ಸೋಸಿ, ಸಂಕ್ಷೇಪಿಸುತ್ತವೆ; ವಹಿವಾಟುಗಳು ಹಲವು ಬದಲಾವಣೆಗಳನ್ನು 'ಎಲ್ಲವೂ ಅಥವಾ ಏನೂ ಇಲ್ಲ' ಮಾಡುತ್ತವೆ. ಇಲ್ಲಿನ ದತ್ತಾಂಶ ಎಲ್ಲವೂ ಕಾಲ್ಪನಿಕ.",
  "p.m":"ತೋರಿಸುವ ವಿಚಾರ","p.n":"ಸಾಲುಗಳು / ಸದಸ್ಯರು / ಆರ್ಡರ್‌ಗಳು / ಆಟಗಾರರು / ಕೇಳಿದ ಆಸನಗಳು","p.w":"ಮೌಲ್ಯ (ಅಂಕ, ಪುಸ್ತಕಗಳು, ಗೋಲ್ ಮಿತಿ, ಖಾಲಿ ಆಸನಗಳು)",
  "ex.school":"🏫 ಕೀಲಿಗಳು ಮತ್ತು ದತ್ತಾಂಶ ಶಬ್ದಕೋಶ: ವಿದ್ಯಾರ್ಥಿಗಳು","ex.library":"📚 ER ಚಿತ್ರ: ಗ್ರಂಥಾಲಯ ಎರವಲು","ex.shop":"🛒 ಸಾಮಾನ್ಯೀಕರಣ: ಅಂಗಡಿ ಆರ್ಡರ್‌ಗಳು","ex.league":"⚽ SQ⁠L ಪ್ರಶ್ನೆ: ಕ್ರೀಡಾ ಲೀಗ್","ex.train":"🚆 ವಹಿವಾಟು: ರೈಲು ಕಾಯ್ದಿರಿಸುವಿಕೆ",
  "v.rows":"ವಿದ್ಯಾರ್ಥಿ ಕೋಷ್ಟಕದ ಸಾಲುಗಳು","v.new":"ಹೊಸ ಅಂಕ {w}","v.keys":"ಕೀಲಿಗಳು","v.mem":"ಸದಸ್ಯರು","v.loans":"ಜೋಡಣಾ ಕೋಷ್ಟಕದ ಸಾಲುಗಳು","v.nulls":"ತಪ್ಪಿದ ಖಾಲಿ ಕೋಶಗಳು","v.orders":"ಆರ್ಡರ್‌ಗಳು","v.lines":"ಆರ್ಡರ್ ಸಾಲುಗಳು","v.flat":"ಒಂದೇ ಸಪಾಟ ಕೋಷ್ಟಕದ ಕೋಶಗಳು","v.norm":"3NF ನಂತರ ಕೋಶಗಳು","v.players":"ಆಟಗಾರರು","v.where":"ಗೋಲ್ > {w} ಸಾಲುಗಳು","v.groups":"ಗುಂಪುಗಳು (ತಂಡಗಳು)","v.free":"ಖಾಲಿ ಆಸನಗಳು","v.ask":"ಕೇಳಿದ ಆಸನಗಳು","v.result":"ಫಲಿತಾಂಶ","v.after":"ನಂತರ ಖಾಲಿ ಆಸನಗಳು",
  "c.acc":"ಸ್ವೀಕೃತ","c.rej":"ಮೌಲ್ಯಮಾಪನ ತಿರಸ್ಕರಿಸಿತು","c.dd":"ದತ್ತಾಂಶ ಶಬ್ದಕೋಶ","c.f":"ಕ್ಷೇತ್ರ","c.ty":"ಬಗೆ","c.sz":"ಗಾತ್ರ","c.val":"ಮೌಲ್ಯಮಾಪನ","c.key":"ಕೀಲಿ","c.uniq":"ಅನನ್ಯ, ಖಾಲಿ ಅಲ್ಲ","c.pres":"ಇರುವಿಕೆ ಪರಿಶೀಲನೆ","c.look":"ತರಗತಿ ಕೋಷ್ಟಕದಲ್ಲಿರಬೇಕು","c.more":"+ ಇನ್ನೂ {k} ಸಾಲುಗಳು",
  "c.nm":"ಆಶಾ,ಬೆನ್,ಚೆನ್,ದಿವ್ಯಾ,ಎಲಿ,ಫರಾ,ಗೋಪಾಲ್,ಹಾನಾ,ಇವಾನ್,ಜಯಾ,ಕೋಫಿ,ಲೀನಾ","c.teams":"ಸಿಂಹಗಳು,ಗಿಡುಗಗಳು,ಧೂಮಕೇತುಗಳು,ನದಿಗಳು",
  "c.mn":"ಹಲವು-ಹಲವು ನೇರವಾಗಿ ಸಂಗ್ರಹಿಸಲಾಗದು → ಜೋಡಣಾ ಘಟಕ","c.link":"ಜೋಡಣಾ ಕೋಷ್ಟಕ: {l} ಸಾಲುಗಳು · {z} ಖಾಲಿ ಕೋಶಗಳು ತಪ್ಪಿದವು",
  "c.st0":"ಒಂದು ಆರ್ಡರ್ ಒಳಗೆ ಉತ್ಪನ್ನಗಳ ಪುನರಾವರ್ತಿತ ಗುಂಪುಗಳು","c.st1":"1NF: ಪರಮಾಣು ಮೌಲ್ಯಗಳು, ಪುನರಾವರ್ತಿತ ಗುಂಪಿಲ್ಲ; ಕೀಲಿ (ಆರ್ಡರ್, ಉತ್ಪನ್ನ)","c.st2":"2NF: ಯಾವ ಗುಣವೂ ಕೀಲಿಯ ಒಂದು ಭಾಗವನ್ನು ಮಾತ್ರ ಅವಲಂಬಿಸದು","c.st3":"3NF: ಯಾವ ಗುಣವೂ ಇನ್ನೊಂದು ಕೀಲಿಯಲ್ಲದ ಗುಣವನ್ನು ಅವಲಂಬಿಸದು",
  "c.cells":"ಒಂದು ಸಪಾಟ ಕೋಷ್ಟಕ {f} ಕೋಶಗಳು → 3NF {q} ಕೋಶಗಳು","c.rep":"ಗ್ರಾಹಕ, ಉತ್ಪನ್ನದ {x} ಪುನರಾವರ್ತಿತ ಕೋಶಗಳು ತೆಗೆದವು","c.fd":"ಅವಲಂಬನೆಗಳು ಮತ್ತು 3NF ಕೋಷ್ಟಕಗಳು",
  "c.res":"ಫಲಿತಾಂಶ","c.none":"ಸಾಲುಗಳಿಲ್ಲ","c.above":"{b} ಸರಾಸರಿಗಿಂತ ಮೇಲೆ","c.whereH":"WH⁠ER⁠E {n} ರಲ್ಲಿ {h} ಸಾಲುಗಳನ್ನು ಉಳಿಸುತ್ತದೆ","c.sql":"SQ⁠L (ತೋರಿಸಲು ಮಾತ್ರ, ಚಲಾಯಿಸಿಲ್ಲ)",
  "c.seats":"ಖಾಲಿ ಆಸನಗಳು: {w}","c.lock":"ಸಾಲಿಗೆ ಬೀಗ","c.wait":"ಕಾಯುತ್ತಿದೆ…","c.read":"{x} ಓದುತ್ತದೆ","c.okmsg":"✔ ದೃಢೀಕರಣ: {n} ಆಸನಗಳು ಕಾಯ್ದಿರಿಸಿದೆ, {x} ಉಳಿದಿವೆ","c.nomsg":"↩ ಹಿಂತೆಗೆತ: {n} ಕೇಳಿದ್ದು, {w} ಮಾತ್ರ ಖಾಲಿ","c.acid":"AC⁠ID: ಪರಮಾಣು · ಸುಸಂಗತ · ಪ್ರತ್ಯೇಕ · ಬಾಳಿಕೆ",
  "t1.m0":"ವಿದ್ಯಾರ್ಥಿ ಕೋಷ್ಟಕದಲ್ಲಿ {p} ಸಾಲುಗಳು, ಪ್ರತಿಯೊಂದಕ್ಕೂ ಅನನ್ಯ ಸಂಖ್ಯೆ (ಪ್ರಾಥಮಿಕ ಕೀಲಿ). ಹೊಸ ಅಂಕ {w} 0–100 ವ್ಯಾಪ್ತಿ ಪರಿಶೀಲನೆ ದಾಟುತ್ತದೆ.","t1.m0x":"ಹೊಸ ಅಂಕ {w} 0–100 ವ್ಯಾಪ್ತಿ ಪರಿಶೀಲನೆ ಮುರಿಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಸಂಗ್ರಹಿಸುವ ಮೊದಲೇ ಡೇಟಾಬೇಸ್ ತಿರಸ್ಕರಿಸುತ್ತದೆ.",
  "t1.m1":"{n} ಸದಸ್ಯರ ಬಳಿ {l} ಎರವಲುಗಳು. ಎರವಲು ಜೋಡಣಾ ಕೋಷ್ಟಕ ಹಲವು-ಹಲವು ಕೊಂಡಿಯನ್ನು ಎರಡು ಒಂದು-ಹಲವು ಕೊಂಡಿಗಳಾಗಿ ಮಾಡಿ {z} ಖಾಲಿ ಪುಸ್ತಕ ಕೋಶಗಳನ್ನು ತಪ್ಪಿಸುತ್ತದೆ.",
  "t1.m2":"{n} ಆರ್ಡರ್‌ಗಳು, {li} ಆರ್ಡರ್ ಸಾಲುಗಳು: ಒಂದು ಸಪಾಟ ಕೋಷ್ಟಕಕ್ಕೆ {f} ಕೋಶಗಳು, ನಾಲ್ಕು 3NF ಕೋಷ್ಟಕಗಳಿಗೆ {q}, ಪ್ರತಿ ಗ್ರಾಹಕನ ಊರು ಒಮ್ಮೆ ಮಾತ್ರ.",
  "t1.m3":"WH⁠ER⁠E ಗೋಲ್ > {w} {h} ಸಾಲುಗಳನ್ನು ಉಳಿಸುತ್ತದೆ; GR⁠OU⁠P BY ಅವನ್ನು {g} ತಂಡ ಮೊತ್ತಗಳಾಗಿ ಮಾಡುತ್ತದೆ. ಸರಾಸರಿ {a} ಗೋಲ್, {b} ಆಟಗಾರರು ಅದಕ್ಕಿಂತ ಮೇಲೆ.",
  "t1.m4":"{n} ಆಸನಗಳನ್ನು ಕೇಳಲಾಗಿದೆ, {w} ಖಾಲಿ: ವಹಿವಾಟು ದೃಢ, {x} ಆಸನಗಳು ಉಳಿದಿವೆ. ಎರಡನೇ ಗುಮಾಸ್ತ ಬೀಗಕ್ಕಾಗಿ ಕಾಯುತ್ತಾನೆ, ಆದ್ದರಿಂದ ಯಾವ ಆಸನವೂ ಎರಡು ಬಾರಿ ಮಾರಾಟವಾಗದು.","t1.m4x":"{n} ಕೇಳಲಾಗಿದೆ, ಆದರೆ {w} ಮಾತ್ರ ಖಾಲಿ: ವಹಿವಾಟು ಹಿಂತೆಗೆಯಲ್ಪಡುತ್ತದೆ, ಏನೂ ಬದಲಾಗದು — ಎಲ್ಲವೂ ಅಥವಾ ಏನೂ ಇಲ್ಲ.",
  "t2.m0":"ಪ್ರಾಥಮಿಕ ಕೀಲಿ ಪ್ರತಿ ಸಾಲಿಗೂ ಅನನ್ಯ; ವಿದೇಶಿ ಕೀಲಿ ಇನ್ನೊಂದು ಕೋಷ್ಟಕದ ಪ್ರಾಥಮಿಕ ಕೀಲಿಗೆ ಹೊಂದಬೇಕು (ಉಲ್ಲೇಖ ಸಮಗ್ರತೆ). ದತ್ತಾಂಶ ಶಬ್ದಕೋಶ ಪ್ರತಿ ಕ್ಷೇತ್ರದ ಬಗೆ, ಗಾತ್ರ, ಮೌಲ್ಯಮಾಪನ ದಾಖಲಿಸುತ್ತದೆ.",
  "t2.m1":"ER ಚಿತ್ರದಲ್ಲಿ ಪ್ರತಿ ಘಟಕ ಒಂದು ಪೆಟ್ಟಿಗೆ; ಕಾಗೆ ಕಾಲು 'ಹಲವು' ತುದಿಯನ್ನು ಗುರುತಿಸುತ್ತದೆ. ಹಲವು-ಹಲವು ಸಂಬಂಧಕ್ಕೆ ಸಂಯುಕ್ತ ಕೀಲಿಯ ಜೋಡಣಾ ಘಟಕ ಬೇಕು.",
  "t2.m2":"3NF ನಿಯಮ: ಪ್ರತಿ ಕೀಲಿಯಲ್ಲದ ಗುಣ ಕೀಲಿಯನ್ನು, ಸಂಪೂರ್ಣ ಕೀಲಿಯನ್ನು, ಕೀಲಿಯನ್ನು ಮಾತ್ರ ಅವಲಂಬಿಸಬೇಕು. ಆಗ ಗ್ರಾಹಕನ ಊರು ಬದಲಾದರೆ ಒಂದೇ ಕೋಶ ಬದಲಾಗುತ್ತದೆ, ಡಜನ್‌ಗಟ್ಟಲೆ ಅಲ್ಲ.",
  "t2.m3":"SE⁠LE⁠CT ಕಾಲಂಗಳನ್ನು ಆರಿಸುತ್ತದೆ, FR⁠OM … JO⁠IN ಹೊಂದುವ ಕೀಲಿಗಳ ಮೇಲೆ ಕೋಷ್ಟಕಗಳನ್ನು ಜೋಡಿಸುತ್ತದೆ, WH⁠ER⁠E ಸಾಲುಗಳನ್ನು ಸೋಸುತ್ತದೆ, GR⁠OU⁠P BY ಜೊತೆ CO⁠UN⁠T, SU⁠M, AV⁠G, MA⁠X ಸಂಕ್ಷೇಪಿಸುತ್ತವೆ, OR⁠DE⁠R BY ಕ್ರಮಗೊಳಿಸುತ್ತದೆ. ಉಪಪ್ರಶ್ನೆ ಸರಾಸರಿಯಂತಹ ಮೌಲ್ಯ ಕೊಡಬಲ್ಲದು.",
  "t2.m4":"ವಹಿವಾಟು ಎಲ್ಲವೂ-ಅಥವಾ-ಏನೂ-ಇಲ್ಲ (ಪರಮಾಣು), ದತ್ತಾಂಶವನ್ನು ಮಾನ್ಯವಾಗಿಡುತ್ತದೆ (ಸುಸಂಗತ), ಇತರರಿಂದ ಕದಡದು (ಪ್ರತ್ಯೇಕ, ದಾಖಲೆ ಬೀಗಗಳಿಂದ), ದೃಢೀಕರಣದ ನಂತರ ಕುಸಿತವನ್ನೂ ತಾಳುತ್ತದೆ (ಬಾಳಿಕೆ).",
  "t3.m0":"ಕೇಳಿ: ವಿದ್ಯಾರ್ಥಿಯ ಹೆಸರು ಪ್ರಾಥಮಿಕ ಕೀಲಿ ಆಗಬಹುದೇ? ಇಬ್ಬರಿಗೆ ಒಂದೇ ಹೆಸರಿದ್ದರೆ ಏನು ತಪ್ಪಾಗುತ್ತದೆ?",
  "t3.m1":"ಕೇಳಿ: ಸದಸ್ಯ ಕೋಷ್ಟಕದಲ್ಲಿ ಪುಸ್ತಕ1, ಪುಸ್ತಕ2, ಪುಸ್ತಕ3 ಕಾಲಂಗಳನ್ನು ಏಕೆ ಇಡಲಾಗದು?",
  "t3.m2":"ಕೇಳಿ: ಒಬ್ಬ ಗ್ರಾಹಕ ಊರು ಬದಲಿಸಿದರೆ ಸಪಾಟ ಕೋಷ್ಟಕದಲ್ಲಿ ಎಷ್ಟು ಕೋಶಗಳು ಬದಲಾಗುತ್ತವೆ, 3NF ನಂತರ ಎಷ್ಟು?",
  "t3.m3":"ಕೇಳಿ: WH⁠ER⁠E ಬದಲು HA⁠VI⁠NG SU⁠M(ಗೋಲ್) > 30 ಬರೆದರೆ ಏನು ಬದಲಾಗುತ್ತದೆ? (HA⁠VI⁠NG ಗುಂಪುಗಳನ್ನು, WH⁠ER⁠E ಸಾಲುಗಳನ್ನು ಸೋಸುತ್ತವೆ.)",
  "t3.m4":"ಕೇಳಿ: ಇಬ್ಬರು ಗುಮಾಸ್ತರು ಒಂದೇ ಕ್ಷಣ 'ಒಂದು ಆಸನ ಖಾಲಿ' ಎಂದು ಓದಿದರೆ, ಬೀಗವಿಲ್ಲದೆ ಏನಾಗಬಹುದು?",
  "t4.school":"ಶಾಲಾ ವ್ಯವಸ್ಥೆಗಳು ವಿದ್ಯಾರ್ಥಿಗಳು, ತರಗತಿಗಳು, ಅಂಕಗಳನ್ನು ಇಂತಹ ಜೋಡಿತ ಕೋಷ್ಟಕಗಳಲ್ಲಿಡುತ್ತವೆ.","t4.library":"ಗ್ರಂಥಾಲಯಗಳು ಪ್ರತಿ ಎರವಲನ್ನು ಒಬ್ಬ ಸದಸ್ಯ ಮತ್ತು ಒಂದು ಪುಸ್ತಕವನ್ನು ಜೋಡಿಸುವ ಸಾಲಾಗಿ ದಾಖಲಿಸುತ್ತವೆ.","t4.shop":"ಆನ್‌ಲೈನ್ ಅಂಗಡಿಗಳು ಆರ್ಡರ್‌ಗಳನ್ನು ಸಾಮಾನ್ಯೀಕರಿಸಿ ಬೆಲೆ, ವಿಳಾಸಗಳನ್ನು ಒಮ್ಮೆ ಇಡುತ್ತವೆ.","t4.league":"ಕ್ರೀಡಾ ಜಾಲತಾಣಗಳು ಫಲಿತಾಂಶಗಳನ್ನು ಗುಂಪಾಗಿ ಕೂಡಿಸುವ SQ⁠L ಪ್ರಶ್ನೆಗಳಿಂದ ಲೀಗ್ ಕೋಷ್ಟಕ ಮಾಡುತ್ತವೆ.","t4.train":"ರೈಲು, ವಿಮಾನ ಕಾಯ್ದಿರಿಸುವ ವ್ಯವಸ್ಥೆಗಳು ವಹಿವಾಟುಗಳನ್ನು ಬಳಸುತ್ತವೆ, ಯಾವ ಆಸನವೂ ಎರಡು ಬಾರಿ ಮಾರಾಟವಾಗದಂತೆ.",
  "t5":"ಎಲ್ಲ ಡೇಟಾಬೇಸ್‌ಗಳೂ ಸಂಬಂಧಾತ್ಮಕವಲ್ಲ: ಕೀಲಿ-ಮೌಲ್ಯ ಸಂಗ್ರಹಗಳು, ದಾಖಲೆ ಡೇಟಾಬೇಸ್‌ಗಳು, ಗ್ರಾಫ್ ಡೇಟಾಬೇಸ್‌ಗಳು (ಪರ್ಯಾಯ ಅಥವಾ No⁠SQ⁠L ಡೇಟಾಬೇಸ್‌ಗಳು) ಕಟ್ಟುನಿಟ್ಟಾದ ಕೋಷ್ಟಕಗಳ ಬದಲು ವೇಗ ಅಥವಾ ನಮ್ಯತೆ ಕೊಡುತ್ತವೆ.",
  "q1.m0":"ಫಲಕದಲ್ಲಿ: ದತ್ತಾಂಶ ಶಬ್ದಕೋಶದ ಪ್ರಕಾರ {f} 0 ರಿಂದ 100 ರ ಪೂರ್ಣಾಂಕ. ಗುಮಾಸ್ತ {w} ಟೈಪ್ ಮಾಡುತ್ತಾನೆ. ಸಂಗ್ರಹವಾಗುತ್ತದೆಯೇ?","s1.m0a":"ಮೌಲ್ಯಮಾಪನ: ವ್ಯಾಪ್ತಿ ಪರಿಶೀಲನೆ 0 ≤ ಮೌಲ್ಯ ≤ 100","s1.m0b":"{w} ವ್ಯಾಪ್ತಿಯೊಳಗಿದೆ","s1.m0c":"{w} ವ್ಯಾಪ್ತಿಯ ಹೊರಗಿದೆ",
  "q1.m1":"ಫಲಕದಲ್ಲಿ: {n} ಸದಸ್ಯರು; ಸದಸ್ಯ i (i mo⁠d 3) + 1 ಪುಸ್ತಕಗಳನ್ನು ಎರವಲು ಪಡೆಯುತ್ತಾನೆ. ಎರವಲು ಜೋಡಣಾ ಕೋಷ್ಟಕದಲ್ಲಿ ಎಷ್ಟು ಸಾಲುಗಳು, ಪ್ರತಿ ಸದಸ್ಯನಿಗೆ 3 ಪುಸ್ತಕ ಕಾಲಂಗಳಿಗೆ ಹೋಲಿಸಿದರೆ ಎಷ್ಟು ಖಾಲಿ ಕೋಶಗಳು ತಪ್ಪಿದವು?","s1.m1":"3 × {n} ಸ್ಥಳಗಳು − ಎರವಲುಗಳು = {z} ಖಾಲಿ","a1.m1":"{l} ಸಾಲುಗಳು; {z} ಖಾಲಿ ಕೋಶಗಳು ತಪ್ಪಿದವು",
  "q1.m2":"ಫಲಕದಲ್ಲಿ: {n} ಆರ್ಡರ್‌ಗಳು, {li} ಆರ್ಡರ್ ಸಾಲುಗಳು. ಸಪಾಟ ಕೋಷ್ಟಕದಲ್ಲಿ 9 ಕಾಲಂಗಳು. ಅದರ ಕೋಶಗಳನ್ನು 3NF ವಿನ್ಯಾಸದೊಂದಿಗೆ (ಗ್ರಾಹಕ, ಉತ್ಪನ್ನ, ಆರ್ಡರ್, ಆರ್ಡರ್ ಸಾಲು, ಪ್ರತಿಯೊಂದರಲ್ಲೂ 3 ಕಾಲಂಗಳು, 5 ಉತ್ಪನ್ನಗಳು) ಹೋಲಿಸಿ.","s1.m2a":"ಸಪಾಟ: {li} × 9 = {f}","s1.m2b":"3NF: {c} × 3 + 5 × 3 + {n} × 3 + {li} × 3 = {q}","a1.m2":"{f} → {q} ಕೋಶಗಳು",
  "q1.m3":"ಫಲಕದಲ್ಲಿ: {n} ಆಟಗಾರರು. SE⁠LE⁠CT … WH⁠ER⁠E {g} > {w} GR⁠OU⁠P BY ತಂಡ. ಎಷ್ಟು ಸಾಲುಗಳು WH⁠ER⁠E ದಾಟುತ್ತವೆ, ಎಷ್ಟು ಗುಂಪುಗಳು ಬರುತ್ತವೆ?","s1.m3a":"ಉಳಿದ ಸಾಲುಗಳು: {h} ({l})","s1.m3b":"ಕನಿಷ್ಠ ಒಂದು ಸಾಲಿರುವ ತಂಡಗಳು: {g}","a1.m3":"{h} ಸಾಲುಗಳು, {g} ಗುಂಪುಗಳು",
  "q1.m4":"ಫಲಕದಲ್ಲಿ: {w} ಆಸನಗಳು ಖಾಲಿ, ಒಂದು ಕಾಯ್ದಿರಿಸುವ ವಹಿವಾಟು {n} ಕೇಳುತ್ತದೆ. ದೃಢವೇ, ಹಿಂತೆಗೆತವೇ, ನಂತರ ಎಷ್ಟು ಖಾಲಿ?",
  "q2":"ಒಂದು {g} ಕಾಲಂನಲ್ಲಿ {l} ಇವೆ. CO⁠UN⁠T(*), SU⁠M, AV⁠G, MA⁠X ಏನು ಕೊಡುತ್ತವೆ?",
  "q3.1":"ಒಂದು ವಿದ್ಯಾರ್ಥಿ ಕೋಷ್ಟಕದಲ್ಲಿ ಫೋನ್1, ಫೋನ್2, ಫೋನ್3 ಕಾಲಂಗಳಿವೆ. ಯಾವ ಸಾಮಾನ್ಯ ರೂಪ ಮುರಿಯುತ್ತದೆ?","s3.1a":"ಒಂದೇ ಬಗೆಯ ಮೌಲ್ಯದ ಪುನರಾವರ್ತಿತ ಗುಂಪು","s3.1b":"ಫೋನ್‌ಗಳನ್ನು ಪ್ರತ್ಯೇಕ ಕೋಷ್ಟಕಕ್ಕೆ ಸರಿಸಿ: 1NF",
  "q3.2":"ಆರ್ಡರ್‌ಸಾಲು(ಆರ್ಡರ್, ಉತ್ಪನ್ನ, ಪ್ರಮಾಣ, ಉತ್ಪನ್ನಹೆಸರು) ಕೀಲಿ (ಆರ್ಡರ್, ಉತ್ಪನ್ನ). ಉತ್ಪನ್ನಹೆಸರು ಯಾವ ಸಾಮಾನ್ಯ ರೂಪ ಮುರಿಯುತ್ತದೆ?","s3.2a":"ಉತ್ಪನ್ನಹೆಸರು ಉತ್ಪನ್ನವನ್ನು ಮಾತ್ರ ಅವಲಂಬಿಸಿದೆ: ಕೀಲಿಯ ಒಂದು ಭಾಗ","s3.2b":"ಭಾಗಶಃ ಅವಲಂಬನೆ 2NF ಮುರಿಯುತ್ತದೆ",
  "q3.3":"ಆರ್ಡರ್(ಆರ್ಡರ್, ಗ್ರಾಹಕ, ಗ್ರಾಹಕಊರು): ಊರು ಗ್ರಾಹಕನನ್ನು ಅವಲಂಬಿಸಿದೆ. ಯಾವ ಸಾಮಾನ್ಯ ರೂಪ ಮುರಿದಿದೆ?","s3.3a":"ಗ್ರಾಹಕಊರು ಕೀಲಿಯಲ್ಲದ ಗುಣವಾದ ಗ್ರಾಹಕನನ್ನು ಅವಲಂಬಿಸಿದೆ","s3.3b":"ಸಂಕ್ರಮಣ ಅವಲಂಬನೆ 3NF ಮುರಿಯುತ್ತದೆ",
  "q4":"ಒಂದು ಶಾಲೆಯಲ್ಲಿ {s} ವಿದ್ಯಾರ್ಥಿಗಳು, ಪ್ರತಿಯೊಬ್ಬರು ಗರಿಷ್ಠ {k} ಕ್ಲಬ್‌ಗಳಿಗೆ ಸೇರಬಹುದು; ಒಂದು ಕ್ಲಬ್‌ನಲ್ಲಿ ಹಲವರು. ಇದನ್ನು ಹೇಗೆ ಸಂಗ್ರಹಿಸಬೇಕು, ಜೋಡಣಾ ಕೋಷ್ಟಕದಲ್ಲಿ ಗರಿಷ್ಠ ಸಾಲುಗಳು ಎಷ್ಟು?","s4a":"ಹಲವು-ಹಲವು → ಸದಸ್ಯತ್ವ(ವಿದ್ಯಾರ್ಥಿ, ಕ್ಲಬ್) ಜೋಡಣಾ ಕೋಷ್ಟಕ","a4":"ಗರಿಷ್ಠ {x} ಸಾಲುಗಳು",
  "q5":"{f} ಆಸನಗಳು ಖಾಲಿ. ಗುಮಾಸ್ತ A {a}, ಗುಮಾಸ್ತ B {b} ಆಸನಗಳನ್ನು ಒಂದೇ ಕ್ಷಣ ಕಾಯ್ದಿರಿಸುತ್ತಾರೆ, ಪ್ರತಿಯೊಬ್ಬರೂ ಬೀಗವಿರುವ ವಹಿವಾಟಿನಲ್ಲಿ. ಏನಾಗುತ್ತದೆ?","s5a":"A ಮೊದಲು ಸಾಲಿಗೆ ಬೀಗ ಹಾಕುತ್ತಾನೆ: {f} − {a} = {x}","s5b":"ನಂತರ B {x} ಓದಿ {b} ಕಾಯ್ದಿರಿಸುತ್ತಾನೆ: {y} ಉಳಿದಿವೆ, ಎರಡೂ ದೃಢ","s5c":"ನಂತರ B {x} < {b} ಓದುತ್ತಾನೆ: B ಹಿಂತೆಗೆತ"
 }
},
kw:{
  en:{law:["database","sql","primary key","foreign key","er diagram","entity relationship","normalisation","normalization","3nf","data dictionary","transaction","relational"],
    ex:{school:["pupil table","data dictionary","primary key and foreign key"],library:["library database","members and books","many-to-many"],shop:["shop orders","orders table","normalisation to 3nf"],league:["league","players","goals","sql select"],train:["railway booking","seats","commit or rollback","transaction"]},
    param:{n:["rows"],w:["value"]}},
  es:{law:["base de datos","bases de datos","sql","clave primaria","clave foránea","diagrama entidad","normalización","tercera forma normal","transacción"],
    ex:{school:["tabla de alumnos","diccionario de datos","clave primaria"],library:["biblioteca","socios y libros","muchos a muchos"],shop:["pedidos de una tienda","pedidos","tercera forma normal"],league:["liga","jugadores","goles"],train:["reserva de tren","plazas","transacción"]},
    param:{n:["filas"],w:["valor"]}},
  hi:{law:["डेटाबेस","प्राथमिक कुंजी","विदेशी कुंजी","सामान्यीकरण","लेन-देन","डेटा शब्दकोश"],
    ex:{school:["विद्यार्थी तालिका","प्राथमिक कुंजी"],library:["पुस्तकालय","सदस्य और पुस्तक"],shop:["दुकान के ऑर्डर","ऑर्डर"],league:["लीग","खिलाड़ी","गोल"],train:["रेल आरक्षण","सीटें","लेन-देन"]},
    param:{n:["पंक्तियाँ"],w:["मान"]}},
  te:{law:["డేటాబేస్","దత్తాంశ నిధి","ప్రాథమిక కీ","విదేశీ కీ","సాధారణీకరణ","లావాదేవీ"],
    ex:{school:["విద్యార్థి పట్టిక","ప్రాథమిక కీ"],library:["గ్రంథాలయ సభ్యులు","పుస్తకాలు"],shop:["దుకాణ ఆర్డర్","ఆర్డర్లు"],league:["లీగ్","ఆటగాళ్ల","గోల్స్"],train:["రైలు రిజర్వేషన్","సీట్లు","లావాదేవీ"]},
    param:{n:["వరుసలు"],w:["విలువ"]}},
  ta:{law:["தரவுத்தளம்","முதன்மைச் சாவி","அயல் சாவி","இயல்பாக்கம்","பரிவர்த்தனை"],
    ex:{school:["மாணவர் அட்டவணை","முதன்மைச் சாவி"],library:["நூலக உறுப்பினர்","நூல்கள்"],shop:["கடை ஆர்டர்","ஆர்டர்கள்"],league:["கூட்டிணைவு","வீரர்கள்","கோல்"],train:["ரயில் முன்பதிவு","இருக்கைகள்"]},
    param:{n:["வரிசைகள்"],w:["மதிப்பு"]}},
  kn:{law:["ಡೇಟಾಬೇಸ್","ದತ್ತಸಂಚಯ","ಪ್ರಾಥಮಿಕ ಕೀಲಿ","ವಿದೇಶಿ ಕೀಲಿ","ಸಾಮಾನ್ಯೀಕರಣ","ವಹಿವಾಟು"],
    ex:{school:["ವಿದ್ಯಾರ್ಥಿ ಕೋಷ್ಟಕ","ಪ್ರಾಥಮಿಕ ಕೀಲಿ"],library:["ಗ್ರಂಥಾಲಯ ಸದಸ್ಯರು","ಪುಸ್ತಕಗಳು"],shop:["ಅಂಗಡಿ ಆರ್ಡರ್","ಆರ್ಡರ್‌ಗಳು"],league:["ಲೀಗ್","ಆಟಗಾರರು","ಗೋಲ್"],train:["ರೈಲು ಕಾಯ್ದಿರಿಸು","ಆಸನಗಳು"]},
    param:{n:["ಸಾಲುಗಳು"],w:["ಮೌಲ್ಯ"]}}
}
});
})(window.TB);
