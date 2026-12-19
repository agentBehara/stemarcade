// Landing tabs on the home page: 🎮 Games (the arcade, as before) · 📚 Topics (direct links to every Teacher Board topic,
// filtered by country, subject and grade) · 🧑‍🏫 Teacher Board (opens /teach). The Topics data (teach/index.js, grades.js,
// curric.js and the topic names in the chosen language) loads only the first time the Topics tab opens.
// ?v=topics in the address opens the Topics tab; the last tab used is remembered on this device.
(function(){
  const $=id=>document.getElementById(id), home=$('home'); if(!home) return;
  const lang=()=>{ try{ if(typeof LANG==='string') return LANG; }catch(e){} try{ return localStorage.getItem('pa_lang')||'en'; }catch(e){ return 'en'; } };
  const S={
    en:{grade:'Grade',subj:'Subject',chap:'Chapter',topic:'Topic',allCh:'All chapters',pickT:'Open a topic…',open:'Open on the Teacher Board',play:'Play',inCh:'{n} topics',country:'Country',games:'Games',topics:'Topics',board:'Teacher Board',search:'Search {n} topics',all:'All countries',in:'India (NCERT)',us:'United States',uk:'UK (KS3, GCSE, A-level, Scottish)',ib:'IB (MYP and Diploma)',allS:'All subjects',phy:'Physics',chem:'Chemistry',bio:'Biology',math:'Maths',allG:'All grades',allC:'All classes',allY:'All years',g:'Grade {g}',gs:'Grades {a}–{b}',c:'Class {g}',cs:'Class {a}–{b}',y:'Year {g}',ys:'Year {a}–{b}',taught:'Taught in',copy:'Copy link',copied:'Copied',sel:'Select the link text',count:'{n} of {t} topics',loading:'Loading topics…',fail:'The topics could not be loaded. Check the connection and try again.',none:'No topics match.',intro:'Every topic on the Teacher Board, with a direct link. Choose a country to see only its syllabus; the link then opens the board in that country\'s view.',inS:'India',usS:'US',ukS:'UK',ibS:'IB'},
    es:{grade:'Grado',subj:'Materia',chap:'Capítulo',topic:'Tema',allCh:'Todos los capítulos',pickT:'Abrir un tema…',open:'Abrir en la Pizarra del docente',play:'Jugar',inCh:'{n} temas',country:'País',games:'Juegos',topics:'Temas',board:'Pizarra del docente',search:'Buscar en {n} temas',all:'Todos los países',in:'India (NCERT)',us:'Estados Unidos',uk:'Reino Unido (KS3, GCSE, A-level, Escocia)',ib:'Bachillerato Internacional (IB)',allS:'Todas las materias',phy:'Física',chem:'Química',bio:'Biología',math:'Matemáticas',allG:'Todos los grados',allC:'Todas las clases',allY:'Todos los años',g:'Grado {g}',gs:'Grados {a}–{b}',c:'Clase {g}',cs:'Clase {a}–{b}',y:'Año {g}',ys:'Año {a}–{b}',taught:'Se enseña en',copy:'Copiar enlace',copied:'Copiado',sel:'Selecciona el texto del enlace',count:'{n} de {t} temas',loading:'Cargando temas…',fail:'No se pudieron cargar los temas. Revisa la conexión e inténtalo de nuevo.',none:'Ningún tema coincide.',intro:'Todos los temas de la Pizarra del docente, con un enlace directo. Elige un país para ver solo su plan de estudios; el enlace abre la pizarra en la vista de ese país.',inS:'India',usS:'EE. UU.',ukS:'R. U.',ibS:'IB'},
    hi:{grade:'कक्षा',subj:'विषय',chap:'अध्याय',topic:'टॉपिक',allCh:'सभी अध्याय',pickT:'कोई टॉपिक खोलें…',open:'टीचर बोर्ड पर खोलें',play:'खेलें',inCh:'{n} टॉपिक',country:'देश',games:'खेल',topics:'विषय',board:'टीचर बोर्ड',search:'{n} विषयों में खोजें',all:'सभी देश',in:'भारत (एनसीईआरटी)',us:'संयुक्त राज्य अमेरिका',uk:'ब्रिटेन (केएस3, जीसीएसई, ए-लेवल, स्कॉटिश)',ib:'अंतरराष्ट्रीय बैकालॉरिएट (आईबी)',allS:'सभी विषय',phy:'भौतिकी',chem:'रसायन',bio:'जीव विज्ञान',math:'गणित',allG:'सभी ग्रेड',allC:'सभी कक्षाएँ',allY:'सभी वर्ष',g:'ग्रेड {g}',gs:'ग्रेड {a}–{b}',c:'कक्षा {g}',cs:'कक्षा {a}–{b}',y:'वर्ष {g}',ys:'वर्ष {a}–{b}',taught:'कहाँ पढ़ाया जाता है',copy:'लिंक कॉपी करें',copied:'कॉपी हो गया',sel:'लिंक का पाठ चुनें',count:'{t} में से {n} विषय',loading:'विषय लोड हो रहे हैं…',fail:'विषय लोड नहीं हो सके। कनेक्शन जाँचकर फिर कोशिश करें।',none:'कोई विषय मेल नहीं खाता।',intro:'टीचर बोर्ड का हर विषय, सीधे लिंक के साथ। केवल उसका पाठ्यक्रम देखने के लिए कोई देश चुनें; तब लिंक बोर्ड को उसी देश के दृश्य में खोलता है।',inS:'भारत',usS:'अमेरिका',ukS:'ब्रिटेन',ibS:'आईबी'},
    te:{grade:'తరగతి',subj:'సబ్జెక్టు',chap:'అధ్యాయం',topic:'అంశం',allCh:'అన్ని అధ్యాయాలు',pickT:'ఒక అంశం తెరవండి…',open:'టీచర్ బోర్డ్‌లో తెరవండి',play:'ఆడండి',inCh:'{n} అంశాలు',country:'దేశం',games:'ఆటలు',topics:'అంశాలు',board:'టీచర్ బోర్డ్',search:'{n} అంశాలలో వెతకండి',all:'అన్ని దేశాలు',in:'భారత్ (ఎన్‌సీఈఆర్‌టీ)',us:'అమెరికా సంయుక్త రాష్ట్రాలు',uk:'బ్రిటన్ (కేఎస్3, జీసీఎస్ఈ, ఏ-లెవెల్, స్కాటిష్)',ib:'ఇంటర్నేషనల్ బాకలారియేట్ (ఐబీ)',allS:'అన్ని సబ్జెక్టులు',phy:'భౌతిక శాస్త్రం',chem:'రసాయన శాస్త్రం',bio:'జీవ శాస్త్రం',math:'గణితం',allG:'అన్ని గ్రేడ్‌లు',allC:'అన్ని తరగతులు',allY:'అన్ని సంవత్సరాలు',g:'గ్రేడ్ {g}',gs:'గ్రేడ్ {a}–{b}',c:'{g}వ తరగతి',cs:'తరగతి {a}–{b}',y:'సంవత్సరం {g}',ys:'సంవత్సరం {a}–{b}',taught:'ఎక్కడ బోధిస్తారు',copy:'లింక్ కాపీ చేయండి',copied:'కాపీ అయింది',sel:'లింక్ వచనాన్ని ఎంచుకోండి',count:'{t}లో {n} అంశాలు',loading:'అంశాలు లోడ్ అవుతున్నాయి…',fail:'అంశాలు లోడ్ కాలేదు. కనెక్షన్ చూసి మళ్లీ ప్రయత్నించండి.',none:'సరిపోయే అంశాలు లేవు.',intro:'టీచర్ బోర్డ్‌లోని ప్రతి అంశం, నేరుగా లింక్‌తో. ఆ దేశ పాఠ్యప్రణాళిక మాత్రమే చూడటానికి దేశాన్ని ఎంచుకోండి; అప్పుడు లింక్ బోర్డ్‌ను ఆ దేశ వీక్షణలో తెరుస్తుంది.',inS:'భారత్',usS:'అమెరికా',ukS:'బ్రిటన్',ibS:'ఐబీ'},
    ta:{grade:'வகுப்பு',subj:'பாடம்',chap:'அத்தியாயம்',topic:'தலைப்பு',allCh:'அனைத்து அத்தியாயங்கள்',pickT:'ஒரு தலைப்பைத் திறக்கவும்…',open:'ஆசிரியர் பலகையில் திறக்கவும்',play:'விளையாடு',inCh:'{n} தலைப்புகள்',country:'நாடு',games:'விளையாட்டுகள்',topics:'தலைப்புகள்',board:'ஆசிரியர் பலகை',search:'{n} தலைப்புகளில் தேடுங்கள்',all:'அனைத்து நாடுகள்',in:'இந்தியா (என்சிஇஆர்டி)',us:'அமெரிக்க ஐக்கிய நாடுகள்',uk:'பிரிட்டன் (கேஎஸ்3, ஜிசிஎஸ்இ, ஏ-லெவல், ஸ்காட்டிஷ்)',ib:'இன்டர்நேஷனல் பாக்கலரேட் (ஐபி)',allS:'அனைத்துப் பாடங்கள்',phy:'இயற்பியல்',chem:'வேதியியல்',bio:'உயிரியல்',math:'கணிதம்',allG:'அனைத்து கிரேடுகள்',allC:'அனைத்து வகுப்புகள்',allY:'அனைத்து ஆண்டுகள்',g:'கிரேடு {g}',gs:'கிரேடு {a}–{b}',c:'வகுப்பு {g}',cs:'வகுப்பு {a}–{b}',y:'ஆண்டு {g}',ys:'ஆண்டு {a}–{b}',taught:'கற்பிக்கப்படும் இடம்',copy:'இணைப்பை நகலெடு',copied:'நகலெடுக்கப்பட்டது',sel:'இணைப்பு உரையைத் தேர்ந்தெடுங்கள்',count:'{t} இல் {n} தலைப்புகள்',loading:'தலைப்புகள் ஏற்றப்படுகின்றன…',fail:'தலைப்புகளை ஏற்ற முடியவில்லை. இணைப்பைச் சரிபார்த்து மீண்டும் முயலுங்கள்.',none:'பொருந்தும் தலைப்புகள் இல்லை.',intro:'ஆசிரியர் பலகையின் ஒவ்வொரு தலைப்பும், நேரடி இணைப்புடன். அந்த நாட்டின் பாடத்திட்டத்தை மட்டும் பார்க்க நாட்டைத் தேர்ந்தெடுங்கள்; அப்போது இணைப்பு பலகையை அந்த நாட்டின் பார்வையில் திறக்கும்.',inS:'இந்தியா',usS:'அமெரிக்கா',ukS:'பிரிட்டன்',ibS:'ஐபி'},
    kn:{grade:'ತರಗತಿ',subj:'ವಿಷಯ',chap:'ಅಧ್ಯಾಯ',topic:'ವಿಷಯಾಂಶ',allCh:'ಎಲ್ಲಾ ಅಧ್ಯಾಯಗಳು',pickT:'ಒಂದು ವಿಷಯಾಂಶ ತೆರೆಯಿರಿ…',open:'ಶಿಕ್ಷಕರ ಫಲಕದಲ್ಲಿ ತೆರೆಯಿರಿ',play:'ಆಡಿ',inCh:'{n} ವಿಷಯಾಂಶಗಳು',country:'ದೇಶ',games:'ಆಟಗಳು',topics:'ವಿಷಯಗಳು',board:'ಶಿಕ್ಷಕರ ಫಲಕ',search:'{n} ವಿಷಯಗಳಲ್ಲಿ ಹುಡುಕಿ',all:'ಎಲ್ಲಾ ದೇಶಗಳು',in:'ಭಾರತ (ಎನ್‌ಸಿಇಆರ್‌ಟಿ)',us:'ಅಮೆರಿಕ ಸಂಯುಕ್ತ ಸಂಸ್ಥಾನ',uk:'ಬ್ರಿಟನ್ (ಕೆಎಸ್3, ಜಿಸಿಎಸ್ಇ, ಎ-ಲೆವೆಲ್, ಸ್ಕಾಟಿಷ್)',ib:'ಇಂಟರ್‌ನ್ಯಾಷನಲ್ ಬ್ಯಾಕಲೋರಿಯೇಟ್ (ಐಬಿ)',allS:'ಎಲ್ಲಾ ವಿಷಯಗಳು',phy:'ಭೌತಶಾಸ್ತ್ರ',chem:'ರಸಾಯನಶಾಸ್ತ್ರ',bio:'ಜೀವಶಾಸ್ತ್ರ',math:'ಗಣಿತ',allG:'ಎಲ್ಲಾ ಗ್ರೇಡ್‌ಗಳು',allC:'ಎಲ್ಲಾ ತರಗತಿಗಳು',allY:'ಎಲ್ಲಾ ವರ್ಷಗಳು',g:'ಗ್ರೇಡ್ {g}',gs:'ಗ್ರೇಡ್ {a}–{b}',c:'{g}ನೇ ತರಗತಿ',cs:'ತರಗತಿ {a}–{b}',y:'ವರ್ಷ {g}',ys:'ವರ್ಷ {a}–{b}',taught:'ಎಲ್ಲಿ ಕಲಿಸುತ್ತಾರೆ',copy:'ಲಿಂಕ್ ನಕಲಿಸಿ',copied:'ನಕಲಿಸಲಾಗಿದೆ',sel:'ಲಿಂಕ್ ಪಠ್ಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ',count:'{t} ರಲ್ಲಿ {n} ವಿಷಯಗಳು',loading:'ವಿಷಯಗಳು ಲೋಡ್ ಆಗುತ್ತಿವೆ…',fail:'ವಿಷಯಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗಲಿಲ್ಲ. ಸಂಪರ್ಕ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',none:'ಹೊಂದುವ ವಿಷಯಗಳಿಲ್ಲ.',intro:'ಶಿಕ್ಷಕರ ಫಲಕದ ಪ್ರತಿಯೊಂದು ವಿಷಯ, ನೇರ ಲಿಂಕ್‌ನೊಂದಿಗೆ. ಆ ದೇಶದ ಪಠ್ಯಕ್ರಮ ಮಾತ್ರ ನೋಡಲು ದೇಶವನ್ನು ಆಯ್ಕೆಮಾಡಿ; ಆಗ ಲಿಂಕ್ ಫಲಕವನ್ನು ಆ ದೇಶದ ನೋಟದಲ್ಲಿ ತೆರೆಯುತ್ತದೆ.',inS:'ಭಾರತ',usS:'ಅಮೆರಿಕ',ukS:'ಬ್ರಿಟನ್',ibS:'ಐಬಿ'},
    gu:{games:'રમતો',topics:'વિષયો',board:'શિક્ષક બોર્ડ'},
    ml:{games:'കളികൾ',topics:'വിഷയങ്ങൾ',board:'അധ്യാപക ബോർഡ്'}
  };
  const t=(k,v)=>{ let s=((S[lang()]||{})[k])||S.en[k]||k; if(v) for(const x in v) s=s.split('{'+x+'}').join(v[x]); return s; };
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const store={get:(k,d)=>{ try{ const v=localStorage.getItem(k); return v==null?d:v; }catch(e){ return d; } },set:(k,v)=>{ try{ localStorage.setItem(k,v); }catch(e){} }};
  const NAMED=['es','hi','te','ta','kn']; // languages with board topic names (teach/names-<lang>.js)

  // tab bar + topics panel; the existing home content (hero, banners, games) becomes the Games panel
  const css=document.createElement('style'); css.textContent=`
.land-tabs{display:flex;gap:8px;margin:6px 0 10px;flex-wrap:wrap}
.land-tab{font:800 17px "Baloo 2",Nunito,sans-serif;padding:9px 18px;min-height:44px;border-radius:14px;border:2px solid var(--line,#d6dcf0);background:var(--card,#fff);color:inherit;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;gap:6px}
.land-tab.on{background:#3a6fd8;border-color:#3a6fd8;color:#fff}
.land-tab:focus-visible{outline:3px solid #ff5fa8;outline-offset:2px}
#home.v-topics>:not(.land-tabs):not(#topicsView){display:none!important}
#topicsView{display:none}#home.v-topics #topicsView{display:block}
.tv-intro{margin:2px 0 10px;color:var(--muted,#5b6385);max-width:80ch}
.tv-bar{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px;position:sticky;top:0;z-index:3;background:var(--bg,#f4f6fb);padding:6px 0}
.tv-bar input,.tv-bar select{font:600 16px Nunito,sans-serif;min-height:44px;padding:0 12px;border:2px solid var(--line,#d6dcf0);border-radius:12px;background:var(--card,#fff);color:inherit;max-width:100%}
.tv-bar input{flex:1 1 220px}
.tv-cnt{font-weight:700;color:var(--muted,#5b6385);margin:4px 0 8px}
.tv-list{list-style:none;margin:0;padding:0 0 20px;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr));gap:10px}
.tv-list li{background:var(--card,#fff);border:2px solid var(--line,#d6dcf0);border-left:6px solid var(--k);border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:5px;min-width:0}
.tv-list a.tt{font-weight:800;color:inherit;text-decoration:none;overflow-wrap:anywhere}.tv-list a.tt:hover{text-decoration:underline}
.tv-m{font-size:13px;color:var(--muted,#5b6385)}.tv-tg{font-size:13px;line-height:1.45}
.tv-row{display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap}.tv-u{font-size:12px;color:var(--k);overflow-wrap:anywhere;min-width:0}
.tv-ch{margin:14px 0 6px;font-size:17px}.tv-ch small{font-weight:600;color:var(--muted,#5b6385);font-size:13px}
.tv-open{font-weight:800;font-size:14px;color:var(--k);text-decoration:none}.tv-open:hover{text-decoration:underline}
.tv-tg a{color:inherit}
.tv-bar select{flex:1 1 150px}
.tv-row button{font:700 13px Nunito,sans-serif;min-height:36px;padding:0 12px;border-radius:18px;border:2px solid var(--k);background:transparent;color:inherit;cursor:pointer}
`; document.head.appendChild(css);
  const bar=document.createElement('div'); bar.className='land-tabs'; bar.setAttribute('role','tablist');
  const view=document.createElement('div'); view.id='topicsView';
  home.insertBefore(bar,home.firstChild); home.insertBefore(view,bar.nextSibling);
  let TAB=new URLSearchParams(location.search).get('v')==='topics'?'topics':store.get('pa_land','games')==='topics'?'topics':'games';
  function drawBar(){
    bar.innerHTML=`<button class="land-tab${TAB==='games'?' on':''}" role="tab" aria-selected="${TAB==='games'}" data-v="games">🎮 ${esc(t('games'))}</button>`+
      `<button class="land-tab${TAB==='topics'?' on':''}" role="tab" aria-selected="${TAB==='topics'}" data-v="topics">📚 ${esc(t('topics'))}</button>`+
      `<a class="land-tab" href="teach.html">🧑‍🏫 ${esc(t('board'))} ↗</a>`;
    home.classList.toggle('v-topics',TAB==='topics'); }
  bar.addEventListener('click',e=>{ const b=e.target.closest('button[data-v]'); if(!b) return; TAB=b.dataset.v; store.set('pa_land',TAB); drawBar(); if(TAB==='topics') openTopics(); });

  // loading the board's topic data once
  const load=src=>new Promise((ok,no)=>{ const s=document.createElement('script'); s.src=src; s.onload=ok; s.onerror=()=>{ s.remove(); no(new Error(src)); }; document.head.appendChild(s); });
  let ready=null; const namesDone={};
  function data(){ if(!window.TB) window.TB={names:(l,o)=>{ (window.TB_NAMES=window.TB_NAMES||{})[l]=o; }};
    if(!ready) ready=Promise.all(['teach/index.js','teach/grades.js','teach/curric.js','teach/paths.js','teach/games-map.js'].map(load)).catch(e=>{ ready=null; throw e; });
    const l=lang(); const nm=NAMED.includes(l)&&!namesDone[l]?load('teach/names-'+l+'.js').then(()=>{ namesDone[l]=1; }).catch(()=>{}):null;
    return Promise.all([ready,nm]); }
  function openTopics(){ if(!view.firstChild) view.innerHTML='<p class="tv-cnt">'+esc(t('loading'))+'</p>';
    data().then(render,()=>{ view.innerHTML='<p class="tv-cnt">'+esc(t('fail'))+'</p>'; }); }
  const K={math:'#2b59c3',phy:'#e0115f',chem:'#0a8f6a',bio:'#6b8e00'};
  const gr=(c,a,b)=>c==='in'?(a===b?t('c',{g:a}):t('cs',{a,b})):c==='uk'?(a===b?t('y',{g:a+1}):t('ys',{a:a+1,b:b+1})):(a===b?t('g',{g:a}):t('gs',{a,b}));
  // Browse by syllabus: country → grade → subject → chapter (or course unit) → topic, in syllabus order (teach/paths.js).
  // Typing in the search box searches every topic instead.
  const F={q:'',c:store.get('pa_tv_c','in'),g:+store.get('pa_tv_g','0'),s:store.get('pa_tv_s',''),ch:-1};
  function render(){
    const T=((window.TEACH_INDEX||{}).topics)||[], BY={}, C=window.TB_CUR||{}, P=window.TB_PATHS||{}, PL=(window.TB_PATHS_L||{})[lang()]||{}, GM=window.TB_GAMES||{}, N=(window.TB_NAMES||{})[lang()]||{}, latin=lang()==='en'||lang()==='es';
    T.forEach(x=>BY[x.i]=x); const name=i=>(N[i]&&N[i][0])||(BY[i]&&BY[i].n)||i;
    if(!P[F.c]) F.c='in'; const PC=P[F.c], grades=Object.keys(PC).map(Number).sort((a,b)=>a-b); if(!grades.includes(F.g)) F.g=grades[0];
    const subs=['phy','chem','bio','math'].filter(k=>PC[F.g][k]); if(!subs.includes(F.s)) F.s=subs[0]; const chs=PC[F.g][F.s]||[]; if(!chs[F.ch]) F.ch=-1;
    const gName=g=>gr(F.c,g,g), cName=ch=>(F.c==='in'?(ch.n?ch.n+'. ':'')+(PL[ch.c]||ch.c):ch.c);
    const href=(i,ci)=>'teach.html?c='+F.c+'&g='+F.g+(ci>=0?'&ch='+ci:'')+'&t='+i, full=(i,ci)=>'https://stemarcade.org/'+href(i,ci);
    const opt=(v,lbl,on)=>`<option value="${esc(v)}"${on?' selected':''}>${esc(lbl)}</option>`;
    const topicsOf=F.ch>=0?[[F.ch,chs[F.ch]]]:chs.map((c,k)=>[k,c]);
    view.innerHTML=`<p class="tv-intro">${esc(t('intro'))}</p><div class="tv-bar">
<input type="search" id="tvQ" autocomplete="off" value="${esc(F.q)}" placeholder="${esc(t('search',{n:T.length}))}" aria-label="${esc(t('search',{n:T.length}))}">
<select id="tvC" aria-label="${esc(t('country'))}">${['in','us','uk','ib'].map(k=>opt(k,t(k),F.c===k)).join('')}</select>
<select id="tvG" aria-label="${esc(t('grade'))}">${grades.map(g=>opt(g,gName(g),F.g===g)).join('')}</select>
<select id="tvS" aria-label="${esc(t('subj'))}">${subs.map(k=>opt(k,t(k),F.s===k)).join('')}</select>
<select id="tvH" aria-label="${esc(t('chap'))}">${opt(-1,t('allCh')+' ('+chs.length+')',F.ch<0)}${chs.map((c,k)=>opt(k,cName(c),F.ch===k)).join('')}</select>
<select id="tvT" aria-label="${esc(t('topic'))}">${opt('',t('pickT'),true)}${topicsOf.flatMap(([k,c])=>c.t.map(i=>opt(k+'|'+i,name(i),false))).join('')}</select>
</div><p class="tv-cnt" id="tvN"></p><div id="tvL"></div>`;
    const card=(i,ci)=>{ const x=BY[i]; if(!x) return ''; const u=full(i,ci), g=(GM[i]||[]).slice(0,3);
      const tg=['in','us','uk','ib'].filter(k=>C[k]&&C[k][i]).map(k=>{ const m=C[k][i]; return '<b>'+esc(t(k+'S'))+'</b> '+esc(gr(k,m.g[0],m.g[1]))+(latin&&m.u&&m.u.length?' ('+esc(m.u.slice(0,2).join(', '))+')':''); }).join(' · ');
      return `<li style="--k:${K[x.s]}"><a class="tt" href="${esc(href(i,ci))}">${esc(name(i))}</a>${tg?`<span class="tv-tg">${esc(t('taught'))}: ${tg}</span>`:''}${g.length?`<span class="tv-tg">🎮 ${g.map(([id,ti,ic])=>`<a href="#${esc(id)}">${ic} ${esc(ti)}</a>`).join(' · ')}</span>`:''}<div class="tv-row"><a class="tv-open" href="${esc(href(i,ci))}">${esc(t('open'))} →</a><button data-u="${esc(u)}">${esc(t('copy'))}</button></div></li>`; };
    const list=()=>{ const q=F.q.trim().toLowerCase();
      if(q){ const r=T.filter(x=>name(x.i).toLowerCase().includes(q)||x.n.toLowerCase().includes(q)); $('tvN').textContent=t('count',{n:r.length,t:T.length});
        $('tvL').innerHTML=`<ul class="tv-list">${r.map(x=>card(x.i,-1)).join('')||`<li style="--k:#999">${esc(t('none'))}</li>`}</ul>`; return; }
      $('tvN').textContent=gName(F.g)+' · '+t(F.s)+' · '+(F.ch>=0?cName(chs[F.ch]):t('allCh')+' ('+chs.length+')');
      $('tvL').innerHTML=topicsOf.map(([k,c])=>`<h3 class="tv-ch">${esc(cName(c))} <small>${esc(t('inCh',{n:c.t.length}))}</small></h3><ul class="tv-list">${c.t.map(i=>card(i,k)).join('')}</ul>`).join(''); };
    list();
    const save=()=>{ store.set('pa_tv_c',F.c); store.set('pa_tv_g',String(F.g)); store.set('pa_tv_s',F.s); };
    $('tvQ').addEventListener('input',e=>{ F.q=e.target.value; list(); });
    $('tvC').addEventListener('change',e=>{ F.c=e.target.value; F.ch=-1; save(); render(); });
    $('tvG').addEventListener('change',e=>{ F.g=+e.target.value; F.ch=-1; save(); render(); });
    $('tvS').addEventListener('change',e=>{ F.s=e.target.value; F.ch=-1; save(); render(); });
    $('tvH').addEventListener('change',e=>{ F.ch=+e.target.value; render(); });
    $('tvT').addEventListener('change',e=>{ const [k,i]=e.target.value.split('|'); if(i) location.href=href(i,+k); });
    $('tvL').addEventListener('click',async e=>{ const b=e.target.closest('button[data-u]'); if(!b) return; try{ await navigator.clipboard.writeText(b.dataset.u); b.textContent=t('copied'); }catch(x){ b.textContent=t('sel'); } setTimeout(()=>{ b.textContent=t('copy'); },1500); });
  }
  // language change: redraw the tab names (and the topic names, once the app has switched language)
  const ls=$('langSel'); if(ls) ls.addEventListener('change',()=>{ let n=0; const w=setInterval(()=>{ if(lang()===ls.value||++n>40){ clearInterval(w); drawBar(); if(TAB==='topics') openTopics(); } },100); });
  drawBar(); if(TAB==='topics') openTopics();
})();
