/* Study panel: Concept hints · Formulas · Practice exercises · Brainstorm — for every game.
   Content lives in window.STUDY[id] (study-*.js); translations in I18N[lang].study[id] (same shape). */
window.STUDY = window.STUDY || {};
window.Study = (() => {
  const UI = {
    en:{title:'📚 Study corner',tabs:['💡 Concept','📐 Formulas','✏️ Practice','🧠 Brainstorm'],next:'Show next hint',allHints:'All hints shown — now try the game!',hintOf:'Hint {a} of {b}',sym:'Symbol',mean:'Meaning',unit:'Unit',worked:'Worked example',check:'Check',solution:'Show solution',right:'✔ Correct!',wrong:'✘ Not yet — check your working.',answer:'Your answer',whatif:'What if…?',world:'Where you see it',tryit:'Try this',notes:'My ideas & questions',notesPh:'Write your ideas, questions or a design sketch in words… (saved on this device)',solved:'solved',worth:'+{p} pts',costs:'wrong −{n}',gotPts:'✔ Correct! +{p} points',gotZero:'✔ Correct — 0 points (solution was viewed)',lostPts:'✘ Not yet — −{n} points. Check your working.',peekWarn:'Show solution',peekSure:'Sure? This question will then give 0 points',locked:'🔒 Solved',needPlayer:'Enter your name first to earn points.',rules:'Solve each question once to earn points. Every wrong answer costs {n} points. Viewing a solution first makes that question worth 0.',noData:'Study notes for this game are coming soon.',bankT:'🎯 Question bank',bankSet:'Set {s} of {n}',bankSolved:'{x} / {t} solved',bankRules:'Answer all {k} questions correctly to unlock the next {k}. +{p} points for each correct answer, −{n} for each wrong one. Your questions come in your own order.',bankNext:'🎉 Set complete! Your next {k} questions are ready.',bankDone:'🏆 Amazing — you solved all {t} questions for this law!',starter:'⭐ Starter questions'},
    es:{title:'📚 Rincón de estudio',tabs:['💡 Concepto','📐 Fórmulas','✏️ Práctica','🧠 Lluvia de ideas'],next:'Ver la siguiente pista',allHints:'¡Ya viste todas las pistas — ahora prueba el juego!',hintOf:'Pista {a} de {b}',sym:'Símbolo',mean:'Significado',unit:'Unidad',worked:'Ejemplo resuelto',check:'Comprobar',solution:'Ver solución',right:'✔ ¡Correcto!',wrong:'✘ Todavía no — revisa tus cálculos.',answer:'Tu respuesta',whatif:'¿Y si…?',world:'Dónde lo ves',tryit:'Pruébalo',notes:'Mis ideas y preguntas',notesPh:'Escribe tus ideas, preguntas o un diseño… (se guarda en este dispositivo)',solved:'resueltos',worth:'+{p} pts',costs:'error −{n}',gotPts:'✔ ¡Correcto! +{p} puntos',gotZero:'✔ Correcto — 0 puntos (viste la solución)',lostPts:'✘ Todavía no — −{n} puntos. Revisa tus cálculos.',peekWarn:'Ver solución',peekSure:'¿Seguro? Esta pregunta dará 0 puntos',locked:'🔒 Resuelta',needPlayer:'Escribe tu nombre primero para ganar puntos.',rules:'Resuelve cada pregunta una vez para ganar puntos. Cada respuesta incorrecta cuesta {n} puntos. Si ves la solución antes, esa pregunta vale 0.',noData:'Las notas de estudio de este juego llegarán pronto.'},
    hi:{title:'📚 अध्ययन कोना',tabs:['💡 संकल्पना','📐 सूत्र','✏️ अभ्यास','🧠 विचार-मंथन'],next:'अगला संकेत दिखाएँ',allHints:'सभी संकेत दिख गए — अब खेल आज़माएँ!',hintOf:'संकेत {a} / {b}',sym:'चिह्न',mean:'अर्थ',unit:'मात्रक',worked:'हल किया हुआ उदाहरण',check:'जाँचें',solution:'हल दिखाएँ',right:'✔ सही!',wrong:'✘ अभी नहीं — अपनी गणना जाँचें।',answer:'आपका उत्तर',whatif:'अगर ऐसा हो तो…?',world:'यह कहाँ दिखता है',tryit:'खुद करके देखें',notes:'मेरे विचार और प्रश्न',notesPh:'अपने विचार, प्रश्न या डिज़ाइन लिखें… (इसी डिवाइस पर सहेजा जाता है)',solved:'हल किए',worth:'+{p} अंक',costs:'गलत −{n}',gotPts:'✔ सही! +{p} अंक',gotZero:'✔ सही — 0 अंक (हल देख लिया गया था)',lostPts:'✘ अभी नहीं — −{n} अंक। अपनी गणना जाँचें।',peekWarn:'हल दिखाएँ',peekSure:'पक्का? फिर इस प्रश्न के 0 अंक मिलेंगे',locked:'🔒 हल हो गया',needPlayer:'अंक पाने के लिए पहले अपना नाम लिखें।',rules:'हर प्रश्न एक बार हल करके अंक पाएँ। हर गलत उत्तर पर {n} अंक कटते हैं। पहले हल देखने पर उस प्रश्न के 0 अंक मिलते हैं।',noData:'इस खेल के अध्ययन नोट्स जल्द आ रहे हैं।'},
    te:{title:'📚 అధ్యయన మూల',tabs:['💡 భావన','📐 సూత్రాలు','✏️ అభ్యాసం','🧠 ఆలోచనల మథనం'],next:'తదుపరి సూచన చూపించు',allHints:'అన్ని సూచనలు చూశారు — ఇప్పుడు ఆట ఆడండి!',hintOf:'సూచన {a} / {b}',sym:'గుర్తు',mean:'అర్థం',unit:'ప్రమాణం',worked:'సాధించిన ఉదాహరణ',check:'తనిఖీ చేయి',solution:'సాధన చూపించు',right:'✔ సరైనది!',wrong:'✘ ఇంకా కాదు — మీ లెక్క మళ్లీ చూడండి.',answer:'మీ సమాధానం',whatif:'ఇలా అయితే…?',world:'ఎక్కడ కనిపిస్తుంది',tryit:'ఇది ప్రయత్నించండి',notes:'నా ఆలోచనలు & ప్రశ్నలు',notesPh:'మీ ఆలోచనలు, ప్రశ్నలు లేదా డిజైన్ రాయండి… (ఈ పరికరంలో సేవ్ అవుతుంది)',solved:'పూర్తి',worth:'+{p} పాయింట్లు',costs:'తప్పు −{n}',gotPts:'✔ సరైనది! +{p} పాయింట్లు',gotZero:'✔ సరైనది — 0 పాయింట్లు (సాధన ముందే చూశారు)',lostPts:'✘ ఇంకా కాదు — −{n} పాయింట్లు. మీ లెక్క చూడండి.',peekWarn:'సాధన చూపించు',peekSure:'ఖచ్చితమా? అప్పుడు ఈ ప్రశ్నకు 0 పాయింట్లు',locked:'🔒 పూర్తయింది',needPlayer:'పాయింట్లు పొందడానికి ముందు మీ పేరు రాయండి.',rules:'ప్రతి ప్రశ్నను ఒకసారి సాధించి పాయింట్లు పొందండి. ప్రతి తప్పు సమాధానానికి {n} పాయింట్లు తగ్గుతాయి. ముందే సాధన చూస్తే ఆ ప్రశ్నకు 0.',noData:'ఈ ఆట అధ్యయన గమనికలు త్వరలో వస్తాయి.'},
    ta:{title:'📚 படிப்பு மூலை',tabs:['💡 கருத்து','📐 சூத்திரங்கள்','✏️ பயிற்சி','🧠 சிந்தனைக் களம்'],next:'அடுத்த குறிப்பைக் காட்டு',allHints:'எல்லா குறிப்புகளும் காட்டப்பட்டன — இப்போது விளையாடுங்கள்!',hintOf:'குறிப்பு {a} / {b}',sym:'குறியீடு',mean:'பொருள்',unit:'அலகு',worked:'தீர்த்த எடுத்துக்காட்டு',check:'சரிபார்',solution:'தீர்வைக் காட்டு',right:'✔ சரி!',wrong:'✘ இன்னும் இல்லை — உங்கள் கணக்கைச் சரிபாருங்கள்.',answer:'உங்கள் விடை',whatif:'இப்படி ஆனால்…?',world:'எங்கே பார்க்கலாம்',tryit:'இதை முயற்சி செய்',notes:'என் யோசனைகள் & கேள்விகள்',notesPh:'உங்கள் யோசனைகள், கேள்விகள் அல்லது வடிவமைப்பை எழுதுங்கள்… (இந்தச் சாதனத்தில் சேமிக்கப்படும்)',solved:'தீர்த்தவை',worth:'+{p} புள்ளிகள்',costs:'தவறு −{n}',gotPts:'✔ சரி! +{p} புள்ளிகள்',gotZero:'✔ சரி — 0 புள்ளிகள் (தீர்வு பார்க்கப்பட்டது)',lostPts:'✘ இன்னும் இல்லை — −{n} புள்ளிகள். கணக்கைச் சரிபாருங்கள்.',peekWarn:'தீர்வைக் காட்டு',peekSure:'உறுதியா? பிறகு இந்தக் கேள்விக்கு 0 புள்ளிகள்',locked:'🔒 தீர்க்கப்பட்டது',needPlayer:'புள்ளிகள் பெற முதலில் உங்கள் பெயரை எழுதுங்கள்.',rules:'ஒவ்வொரு கேள்வியையும் ஒருமுறை தீர்த்து புள்ளிகள் பெறுங்கள். ஒவ்வொரு தவறான விடைக்கும் {n} புள்ளிகள் குறையும். முன்பே தீர்வு பார்த்தால் அந்தக் கேள்விக்கு 0.',noData:'இந்த விளையாட்டின் படிப்புக் குறிப்புகள் விரைவில் வரும்.'},
    gu:{title:'📚 અભ્યાસ ખૂણો',tabs:['💡 ખ્યાલ','📐 સૂત્રો','✏️ અભ્યાસ','🧠 વિચારમંથન'],next:'આગળનો સંકેત બતાવો',allHints:'બધા સંકેત જોઈ લીધા — હવે રમત રમો!',hintOf:'સંકેત {a} / {b}',sym:'સંજ્ઞા',mean:'અર્થ',unit:'એકમ',worked:'ઉકેલેલું ઉદાહરણ',check:'ચકાસો',solution:'ઉકેલ બતાવો',right:'✔ સાચું!',wrong:'✘ હજી નહીં — તમારી ગણતરી ફરી તપાસો.',answer:'તમારો જવાબ',whatif:'જો આવું થાય તો…?',world:'ક્યાં જોવા મળે',tryit:'આ અજમાવો',notes:'મારા વિચારો અને પ્રશ્નો',notesPh:'તમારા વિચારો, પ્રશ્નો કે ડિઝાઇન લખો… (આ ઉપકરણ પર સાચવાય છે)',solved:'ઉકેલ્યા',worth:'+{p} પોઈન્ટ',costs:'ખોટું −{n}',gotPts:'✔ સાચું! +{p} પોઈન્ટ',gotZero:'✔ સાચું — 0 પોઈન્ટ (ઉકેલ જોઈ લીધો હતો)',lostPts:'✘ હજી નહીં — −{n} પોઈન્ટ. ગણતરી તપાસો.',peekWarn:'ઉકેલ બતાવો',peekSure:'ખાતરી? પછી આ પ્રશ્નના 0 પોઈન્ટ મળશે',locked:'🔒 ઉકેલાયું',needPlayer:'પોઈન્ટ મેળવવા પહેલા તમારું નામ લખો.',rules:'દરેક પ્રશ્ન એક વાર ઉકેલીને પોઈન્ટ મેળવો. દરેક ખોટા જવાબ પર {n} પોઈન્ટ કપાય છે. પહેલા ઉકેલ જોશો તો એ પ્રશ્નના 0.',noData:'આ રમતની અભ્યાસ નોંધ જલ્દી આવશે.'},
    kn:{title:'📚 ಅಧ್ಯಯನ ಮೂಲೆ',tabs:['💡 ಪರಿಕಲ್ಪನೆ','📐 ಸೂತ್ರಗಳು','✏️ ಅಭ್ಯಾಸ','🧠 ಚಿಂತನ ಮಂಥನ'],next:'ಮುಂದಿನ ಸುಳಿವು ತೋರಿಸು',allHints:'ಎಲ್ಲಾ ಸುಳಿವುಗಳು ತೋರಿಸಲಾಗಿದೆ — ಈಗ ಆಟ ಆಡಿ!',hintOf:'ಸುಳಿವು {a} / {b}',sym:'ಸಂಕೇತ',mean:'ಅರ್ಥ',unit:'ಏಕಮಾನ',worked:'ಬಿಡಿಸಿದ ಉದಾಹರಣೆ',check:'ಪರಿಶೀಲಿಸು',solution:'ಪರಿಹಾರ ತೋರಿಸು',right:'✔ ಸರಿ!',wrong:'✘ ಇನ್ನೂ ಇಲ್ಲ — ನಿಮ್ಮ ಲೆಕ್ಕ ಪರಿಶೀಲಿಸಿ.',answer:'ನಿಮ್ಮ ಉತ್ತರ',whatif:'ಹೀಗಾದರೆ…?',world:'ಎಲ್ಲಿ ಕಾಣುತ್ತದೆ',tryit:'ಇದನ್ನು ಪ್ರಯತ್ನಿಸಿ',notes:'ನನ್ನ ಆಲೋಚನೆಗಳು & ಪ್ರಶ್ನೆಗಳು',notesPh:'ನಿಮ್ಮ ಆಲೋಚನೆ, ಪ್ರಶ್ನೆ ಅಥವಾ ವಿನ್ಯಾಸ ಬರೆಯಿರಿ… (ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಲಾಗುತ್ತದೆ)',solved:'ಬಿಡಿಸಿದವು',worth:'+{p} ಅಂಕ',costs:'ತಪ್ಪು −{n}',gotPts:'✔ ಸರಿ! +{p} ಅಂಕಗಳು',gotZero:'✔ ಸರಿ — 0 ಅಂಕ (ಪರಿಹಾರ ನೋಡಲಾಗಿತ್ತು)',lostPts:'✘ ಇನ್ನೂ ಇಲ್ಲ — −{n} ಅಂಕಗಳು. ಲೆಕ್ಕ ಪರಿಶೀಲಿಸಿ.',peekWarn:'ಪರಿಹಾರ ತೋರಿಸು',peekSure:'ಖಚಿತವೇ? ನಂತರ ಈ ಪ್ರಶ್ನೆಗೆ 0 ಅಂಕ',locked:'🔒 ಬಿಡಿಸಲಾಗಿದೆ',needPlayer:'ಅಂಕ ಗಳಿಸಲು ಮೊದಲು ನಿಮ್ಮ ಹೆಸರು ಬರೆಯಿರಿ.',rules:'ಪ್ರತಿ ಪ್ರಶ್ನೆಯನ್ನು ಒಮ್ಮೆ ಬಿಡಿಸಿ ಅಂಕ ಗಳಿಸಿ. ಪ್ರತಿ ತಪ್ಪು ಉತ್ತರಕ್ಕೆ {n} ಅಂಕ ಕಡಿತ. ಮೊದಲೇ ಪರಿಹಾರ ನೋಡಿದರೆ ಆ ಪ್ರಶ್ನೆಗೆ 0.',noData:'ಈ ಆಟದ ಅಧ್ಯಯನ ಟಿಪ್ಪಣಿಗಳು ಶೀಘ್ರದಲ್ಲೇ.'},
    ml:{title:'📚 പഠന മൂല',tabs:['💡 ആശയം','📐 സൂത്രവാക്യങ്ങൾ','✏️ പരിശീലനം','🧠 ആശയമഥനം'],next:'അടുത്ത സൂചന കാണിക്കുക',allHints:'എല്ലാ സൂചനകളും കണ്ടു — ഇനി കളിച്ചുനോക്കൂ!',hintOf:'സൂചന {a} / {b}',sym:'ചിഹ്നം',mean:'അർത്ഥം',unit:'ഏകകം',worked:'ചെയ്തുകാണിച്ച ഉദാഹരണം',check:'പരിശോധിക്കുക',solution:'ഉത്തരം വിശദമായി',right:'✔ ശരി!',wrong:'✘ ഇനിയും ആയില്ല — കണക്ക് വീണ്ടും നോക്കൂ.',answer:'നിങ്ങളുടെ ഉത്തരം',whatif:'ഇങ്ങനെ ആയാൽ…?',world:'എവിടെ കാണാം',tryit:'ഇത് ചെയ്തുനോക്കൂ',notes:'എന്റെ ആശയങ്ങളും ചോദ്യങ്ങളും',notesPh:'നിങ്ങളുടെ ആശയങ്ങൾ, ചോദ്യങ്ങൾ അല്ലെങ്കിൽ ഡിസൈൻ എഴുതൂ… (ഈ ഉപകരണത്തിൽ സൂക്ഷിക്കും)',solved:'ചെയ്തു',worth:'+{p} പോയിന്റ്',costs:'തെറ്റ് −{n}',gotPts:'✔ ശരി! +{p} പോയിന്റ്',gotZero:'✔ ശരി — 0 പോയിന്റ് (ഉത്തരം മുമ്പേ കണ്ടു)',lostPts:'✘ ഇനിയും ആയില്ല — −{n} പോയിന്റ്. കണക്ക് നോക്കൂ.',peekWarn:'ഉത്തരം കാണിക്കുക',peekSure:'ഉറപ്പാണോ? പിന്നെ ഈ ചോദ്യത്തിന് 0 പോയിന്റ്',locked:'🔒 ചെയ്തു',needPlayer:'പോയിന്റ് നേടാൻ ആദ്യം നിങ്ങളുടെ പേര് നൽകൂ.',rules:'ഓരോ ചോദ്യവും ഒരിക്കൽ ചെയ്ത് പോയിന്റ് നേടൂ. ഓരോ തെറ്റായ ഉത്തരത്തിനും {n} പോയിന്റ് കുറയും. ആദ്യം ഉത്തരം കണ്ടാൽ ആ ചോദ്യത്തിന് 0.',noData:'ഈ കളിയുടെ പഠനക്കുറിപ്പുകൾ ഉടൻ വരും.'}
  };
  const t = k => (UI[LANG]||UI.en)[k] || UI.en[k];
  const KEY='pa_study'; let st={}; try{ st=JSON.parse(localStorage.getItem(KEY))||{}; }catch(e){}
  const save=()=>{ try{ localStorage.setItem(KEY,JSON.stringify(st,(k,v)=>k==='msg'||k==='last'?undefined:v)); }catch(e){} };
  const rec=id=>(st[id]=st[id]||{h:0,q:{},n:''});
  let gid=null, tab=0;
  const data=id=>{ const base=STUDY[id]; if(!base) return null; const tr=(I18N[LANG]&&I18N[LANG].study&&I18N[LANG].study[id])||{};
    const q=base.q.map((x,i)=>{ const y=(tr.q||[])[i]; return y?[y[0],x[1],y[2]||x[2],y[3],x[4]]:x; });
    return {...base,...tr,q}; };
  const num=s=>{ const v=parseFloat(String(s).replace(/,/g,'.').replace(/[^0-9eE+\-.]/g,'')); return isNaN(v)?null:v; };
  const BANK_K=5, BANK_PTS=10, BANK_PEN=5;
  const bankSeed=()=>{ try{ return Score.profile?Score.sid():'guest'; }catch(e){ return 'guest'; } };
  const bankQs=id=>window.QBANK&&QBANK.has(id)?QBANK.get(id):[];
  function bankState(id){ const qs=bankQs(id); if(!qs.length) return null; const ord=QBANK.order(id,bankSeed()), sets=Math.ceil(qs.length/BANK_K);
    const solved=i=>!!Score.quizState(id,'b'+i).solved; let s=0; while(s<sets && ord.slice(s*BANK_K,s*BANK_K+BANK_K).every(solved)) s++;
    return { qs, ord, sets, set:s, cur:s<sets?ord.slice(s*BANK_K,s*BANK_K+BANK_K):[], nsol:ord.filter(solved).length }; }
  const ok=(v,a,tol)=>v!=null && Math.abs(v-a)<=(tol!=null?tol:Math.max(Math.abs(a)*0.02,0.011));

  function render(){
    const box=document.getElementById('study'); if(!box||!gid) return; const D=data(gid), R=rec(gid);
    if(!D){ box.innerHTML='<h3>'+t('title')+'</h3><p class="st-empty">'+t('noData')+'</p>'; return; }
    const B=bankState(gid), nq=D.q.length+(B?B.qs.length:0), nsol=D.q.filter((_,i)=>Score.quizState(gid,i).solved).length+(B?B.nsol:0);
    let h='<div class="st-head"><h3>'+t('title')+'</h3><div class="st-tabs">'+t('tabs').map((x,i)=>'<button class="st-tab'+(i===tab?' on':'')+'" data-tab="'+i+'">'+x+(i===2?' <small>'+nsol+'/'+nq+'</small>':'')+'</button>').join('')+'</div></div><div class="st-body">';
    if(tab===0){ const n=Math.min(R.h,D.c.length);
      h+='<ol class="st-hints">'+D.c.slice(0,Math.max(1,n)).map((c,i)=>'<li><span class="st-hn">'+t('hintOf').replace('{a}',i+1).replace('{b}',D.c.length)+'</span>'+c+'</li>').join('')+'</ol>';
      h+=n<D.c.length?'<button class="st-btn" data-act="hint">💡 '+t('next')+'</button>':'<p class="st-done">'+t('allHints')+'</p>'; }
    if(tab===1){ try{ const g=GAMES.find(x=>x.id===gid), E=g&&explainOf(g); if(E&&(E.text||E.pic)) h+='<div class="st-explain">'+(E.text?'<p>'+E.text+'</p>':'')+(E.pic?'<p class="idea-pic"><b>🧠 '+E.label+':</b> '+E.pic+'</p>':'')+'</div>'; }catch(e){}
      h+='<div class="st-forms">'+D.f.map(([f,m])=>'<div class="st-f"><div class="formula">'+f+'</div><div class="st-fm">'+m+'</div></div>').join('')+'</div>';
      if(D.v&&D.v.length) h+='<table class="st-vars"><tr><th>'+t('sym')+'</th><th>'+t('mean')+'</th><th>'+t('unit')+'</th></tr>'+D.v.map(([a,b,c])=>'<tr><td><b>'+a+'</b></td><td>'+b+'</td><td>'+c+'</td></tr>').join('')+'</table>';
      if(D.ex) h+='<div class="st-ex"><div class="st-exh">🧮 '+t('worked')+'</div>'+D.ex+'</div>'; }
    if(tab===2){ const RW=Score.QUIZ_REWARD, PN=Score.QUIZ_PEN;
      h+='<p class="st-rules">'+t('rules').replace('{n}',PN)+'</p>';
      h+=D.q.map(([q,a,u,sol],i)=>{ const Q=Score.quizState(gid,i), solved=!!Q.solved, msg=R.msg&&R.msg[i];
        return (i===0?'<h4 class="st-sub">'+t('starter')+'</h4>':'')+'<div class="st-q'+(solved?' solved':'')+'" data-q="'+i+'"><div class="st-qt"><b>'+(i+1)+'.</b> '+q+' <span class="st-pts">'+(solved?t('locked')+' · +'+(Q.got||0):t('worth').replace('{p}',Q.peek?0:RW[i])+' · '+t('costs').replace('{n}',PN))+'</span></div>'+
        '<div class="st-qa"><input type="text" inputmode="decimal" placeholder="'+t('answer')+'" value="'+(solved?a:'')+'"'+(solved?' disabled':'')+'><span class="st-u">'+(u||'')+'</span>'+
        '<button class="st-btn" data-act="check"'+(solved?' disabled':'')+'>'+t('check')+'</button><button class="st-btn sec" data-act="sol">'+(solved||Q.peek?t('solution'):t('peekWarn'))+'</button>'+
        '<span class="st-res'+(msg&&msg.bad?' bad':'')+'">'+(msg?msg.t:'')+'</span></div><div class="st-sol"'+(solved||Q.peek?'':' hidden')+(Q.peek||solved?'':'')+'>'+sol+'</div></div>'; }).join('');
      if(B) h+=bankHtml(B,R); }
    if(tab===3){ h+='<div class="st-bs"><div class="st-card"><h4>🤔 '+t('whatif')+'</h4><ul>'+D.b.map(x=>'<li>'+x+'</li>').join('')+'</ul></div><div class="st-card"><h4>🌍 '+t('world')+'</h4><ul>'+D.w.map(x=>'<li>'+x+'</li>').join('')+'</ul></div><div class="st-card wide"><h4>🛠️ '+t('tryit')+'</h4><p>'+D.k+'</p></div></div>'+
      '<label class="st-notes"><span>📝 '+t('notes')+'</span><textarea rows="4" placeholder="'+t('notesPh')+'">'+(R.n||'').replace(/</g,'&lt;')+'</textarea></label>'; }
    h+='</div>'; box.innerHTML=h;
  }

  function bankHtml(B,R){ const k=BANK_K, f=(x,o)=>Object.entries(o).reduce((a,[kk,v])=>a.split('{'+kk+'}').join(v),t(x));
    let h='<div class="st-bank"><div class="st-bh"><h4>'+t('bankT')+'</h4><span>'+(B.cur.length?f('bankSet',{s:B.set+1,n:B.sets})+' · ':'')+f('bankSolved',{x:B.nsol,t:B.qs.length})+'</span></div>'+
      '<div class="st-bar"><i style="width:'+Math.round(100*B.nsol/B.qs.length)+'%"></i></div>';
    if(!B.cur.length) return h+'<p class="st-done">'+f('bankDone',{t:B.qs.length})+'</p></div>';
    h+='<p class="st-rules">'+f('bankRules',{k,p:BANK_PTS,n:BANK_PEN})+'</p>'+(R.bnext===B.set?'<p class="st-done">'+f('bankNext',{k})+'</p>':'');
    h+=B.cur.map((qi,j)=>{ const q=B.qs[qi], key='b'+qi, Q=Score.quizState(gid,key), solved=!!Q.solved, msg=R.msg&&R.msg[key];
      return '<div class="st-q'+(solved?' solved':'')+'" data-bq="'+qi+'"><div class="st-qt"><b>'+(B.set*k+j+1)+'.</b> '+q.text+' <span class="st-pts">'+(solved?t('locked')+' · +'+(Q.got||0):t('worth').replace('{p}',Q.peek?0:BANK_PTS)+' · '+t('costs').replace('{n}',BANK_PEN))+'</span></div>'+
        '<div class="st-qa"><input type="text" inputmode="decimal" placeholder="'+t('answer')+'" value="'+(solved?CR.fmt(q.answer):'')+'"'+(solved?' disabled':'')+'><span class="st-u">'+(q.unit||'')+'</span>'+
        '<button class="st-btn" data-act="check"'+(solved?' disabled':'')+'>'+t('check')+'</button><button class="st-btn sec" data-act="sol">'+(solved||Q.peek?t('solution'):t('peekWarn'))+'</button>'+
        '<span class="st-res'+(msg&&msg.bad?' bad':'')+'">'+(msg?msg.t:'')+'</span></div><div class="st-sol"'+(solved||Q.peek?'':' hidden')+'>💡 '+q.hints[0]+'<br>'+q.solution+'</div></div>'; }).join('');
    return h+'</div>'; }
  function onClick(e){ const b=e.target.closest('button'); if(!b||!gid) return; const R=rec(gid), D=data(gid);
    if(b.dataset.tab){ tab=+b.dataset.tab; render(); return; }
    if(b.dataset.act==='hint'){ R.h=Math.min(D.c.length,Math.max(1,R.h)+1); save(); render(); return; }
    const qd=b.closest('.st-q'); if(!qd) return;
    if(qd.dataset.bq!=null) return onBank(b,qd,R);
    const i=+qd.dataset.q, q=D.q[i];
    if(b.dataset.act==='sol'){ const Q=Score.quizState(gid,i), box=qd.querySelector('.st-sol');
      if(Q.solved||Q.peek){ box.hidden=!box.hidden; return; }
      if(!Score.profile){ Score.askName(); return; }
      if(b.dataset.sure!=='1'){ b.dataset.sure='1'; b.textContent=t('peekSure'); b.classList.add('warn'); return; }
      Score.quizPeek(gid,i); render(); return; }
    if(b.dataset.act==='check'){ if(!Score.profile){ Score.askName(); return; }
      const raw=qd.querySelector('input').value.trim(); if(!raw) return; const v=num(raw); R.msg=R.msg||{}; R.last=R.last||{};
      const good=ok(v,q[1],q[4]);
      if(!good && R.last[i]===raw){ return; } // same wrong answer twice in a row: no double penalty
      const res=Score.quizAnswer(gid,i,good); if(!res||res.locked) return;
      if(good){ R.msg[i]={t:res.peeked?t('gotZero'):t('gotPts').replace('{p}',res.gain)}; try{ Music.sfx('good'); }catch(_){} }
      else { R.last[i]=raw; R.msg[i]={t:t('lostPts').replace('{n}',res.loss),bad:1}; try{ Music.sfx('fail'); }catch(_){} }
      render(); const nb=document.querySelector('#study .st-q[data-q="'+i+'"] input'); if(nb&&!good){ nb.focus(); nb.select(); } } }

  function onBank(b,qd,R){ const qi=+qd.dataset.bq, key='b'+qi, q=bankQs(gid)[qi]; if(!q) return;
    if(b.dataset.act==='sol'){ const Q=Score.quizState(gid,key), box=qd.querySelector('.st-sol');
      if(Q.solved||Q.peek){ box.hidden=!box.hidden; return; }
      if(!Score.profile){ Score.askName(); return; }
      if(b.dataset.sure!=='1'){ b.dataset.sure='1'; b.textContent=t('peekSure'); b.classList.add('warn'); return; }
      Score.quizPeek(gid,key); render(); return; }
    if(b.dataset.act!=='check') return; if(!Score.profile){ Score.askName(); return; }
    const raw=qd.querySelector('input').value.trim(); if(!raw) return; R.msg=R.msg||{}; R.last=R.last||{};
    const good=!!CR.check(q,{answer:q.answer},raw.replace(',','.')).ok;
    if(!good && R.last[key]===raw) return;
    const before=bankState(gid).set, res=Score.quizAnswer(gid,key,good,BANK_PTS,BANK_PEN); if(!res||res.locked) return;
    if(good){ R.msg[key]={t:res.peeked?t('gotZero'):t('gotPts').replace('{p}',res.gain)}; try{ Music.sfx('good'); }catch(_){}
      const after=bankState(gid); if(after.set>before){ R.bnext=after.set; try{ Music.sfx('win'); }catch(_){} } }
    else { R.last[key]=raw; R.msg[key]={t:t('lostPts').replace('{n}',res.loss),bad:1}; try{ Music.sfx('fail'); }catch(_){} }
    render(); const nb=document.querySelector('#study .st-q[data-bq="'+qi+'"] input'); if(nb&&!good){ nb.focus(); nb.select(); } }
  function onInput(e){ if(e.target.tagName==='TEXTAREA'&&gid){ rec(gid).n=e.target.value.slice(0,4000); save(); } }
  function onKey(e){ if(e.key==='Enter'&&e.target.tagName==='INPUT'){ const b=e.target.parentNode.querySelector('[data-act=check]'); if(b) b.click(); } }
  function open(id){ gid=id; tab=0; if(rec(id).h<1) rec(id).h=1; render(); }
  function init(){ const box=document.getElementById('study'); if(!box) return; box.addEventListener('click',onClick); box.addEventListener('input',onInput); box.addEventListener('keydown',onKey); }
  return { open, render, init, refresh:()=>{ const R=gid&&rec(gid); if(R){ R.msg={}; R.last={}; } render(); }, solvedCount:id=>Object.keys(rec(id).q).length };
})();
