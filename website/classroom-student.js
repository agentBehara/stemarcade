/* Classroom — student side: join a class, see assignments, solve them (with working, hints, timing),
   play assigned games while every attempt's settings are recorded for the teacher. */
window.CRS = (() => {
  const T8 = {
    en:{my:'🏫 My class',join:'Join a class',codePh:'Join code, e.g. K7QDPM-3XQ2-9WNA-H4PF',joinBtn:'Join',notFound:'Class not found — check the code',needName:'Enter your name first',classes:'My classes',none:'No assignments yet',start:'Start',cont:'Continue',reviewBtn:'Review',due:'Due',prog:'{a} of {b} done',hint:'💡 Hint',left:'{n} left',working:'✍️ Your thinking — how are you solving it?',workPh:'Write the steps, formula and numbers you used…',workReq:'Write your thinking first, then submit.',submit:'Submit answer',ok:'✔ Correct!',bad:'✘ Not quite — try again.',tries:'{n} tries left',noMore:'No tries left — study the solution.',sol:'Solution',next:'Next →',prev:'← Prev',play:'▶ Play this game',won:'✔ Game won!',backA:'← Back to assignment',sent:'✔ Sent to your teacher',fb:'Teacher\'s feedback',done:'🎉 Assignment complete!',time:'Time',home:'← Home',banner:'📝 You have {n} assignment(s) to do',choose:'Choose one answer',ans:'Your answer',write:'Write your answer…',leave:'Leave class',item:'Item',game:'Game',q:'Question'},
    es:{my:'🏫 Mi clase',join:'Unirse a una clase',codePh:'Código de clase',joinBtn:'Unirse',notFound:'Clase no encontrada — revisa el código',needName:'Escribe tu nombre primero',classes:'Mis clases',none:'Aún no hay tareas',start:'Empezar',cont:'Continuar',reviewBtn:'Revisar',due:'Entrega',prog:'{a} de {b} hechas',hint:'💡 Pista',left:'quedan {n}',working:'✍️ Tu razonamiento — ¿cómo lo resuelves?',workPh:'Escribe los pasos, la fórmula y los números…',workReq:'Escribe tu razonamiento primero.',submit:'Enviar respuesta',ok:'✔ ¡Correcto!',bad:'✘ No exactamente — inténtalo otra vez.',tries:'quedan {n} intentos',noMore:'Sin intentos — estudia la solución.',sol:'Solución',next:'Siguiente →',prev:'← Anterior',play:'▶ Jugar este juego',won:'✔ ¡Juego ganado!',backA:'← Volver a la tarea',sent:'✔ Enviado a tu profesor',fb:'Comentario del profesor',done:'🎉 ¡Tarea completa!',time:'Tiempo',home:'← Inicio',banner:'📝 Tienes {n} tarea(s) pendiente(s)',choose:'Elige una respuesta',ans:'Tu respuesta',write:'Escribe tu respuesta…',leave:'Salir de la clase',item:'Ítem',game:'Juego',q:'Pregunta'},
    hi:{my:'🏫 मेरी कक्षा',join:'कक्षा से जुड़ें',codePh:'कक्षा कोड',joinBtn:'जुड़ें',notFound:'कक्षा नहीं मिली — कोड जाँचें',needName:'पहले अपना नाम लिखें',classes:'मेरी कक्षाएँ',none:'अभी कोई असाइनमेंट नहीं',start:'शुरू करें',cont:'जारी रखें',reviewBtn:'देखें',due:'अंतिम तिथि',prog:'{b} में से {a} पूरे',hint:'💡 संकेत',left:'{n} बाकी',working:'✍️ आपकी सोच — आप इसे कैसे हल कर रहे हैं?',workPh:'चरण, सूत्र और संख्याएँ लिखें…',workReq:'पहले अपनी सोच लिखें, फिर जमा करें।',submit:'उत्तर जमा करें',ok:'✔ सही!',bad:'✘ अभी नहीं — फिर से कोशिश करें।',tries:'{n} प्रयास बाकी',noMore:'प्रयास खत्म — हल ध्यान से पढ़ें।',sol:'हल',next:'अगला →',prev:'← पिछला',play:'▶ यह खेल खेलें',won:'✔ खेल जीत लिया!',backA:'← असाइनमेंट पर वापस',sent:'✔ शिक्षक को भेज दिया',fb:'शिक्षक की टिप्पणी',done:'🎉 असाइनमेंट पूरा!',time:'समय',home:'← होम',banner:'📝 आपके {n} असाइनमेंट बाकी हैं',choose:'एक उत्तर चुनें',ans:'आपका उत्तर',write:'अपना उत्तर लिखें…',leave:'कक्षा छोड़ें',item:'आइटम',game:'खेल',q:'प्रश्न'},
    te:{my:'🏫 నా తరగతి',join:'తరగతిలో చేరండి',codePh:'తరగతి కోడ్',joinBtn:'చేరండి',notFound:'తరగతి కనబడలేదు — కోడ్ సరిచూడండి',needName:'ముందు మీ పేరు రాయండి',classes:'నా తరగతులు',none:'ఇంకా అసైన్‌మెంట్లు లేవు',start:'ప్రారంభించు',cont:'కొనసాగించు',reviewBtn:'చూడు',due:'చివరి తేదీ',prog:'{b}లో {a} పూర్తి',hint:'💡 సూచన',left:'{n} మిగిలాయి',working:'✍️ మీ ఆలోచన — ఎలా సాధిస్తున్నారు?',workPh:'దశలు, సూత్రం, సంఖ్యలు రాయండి…',workReq:'ముందు మీ ఆలోచన రాయండి, తర్వాత సమర్పించండి.',submit:'సమాధానం సమర్పించు',ok:'✔ సరైనది!',bad:'✘ ఇంకా కాదు — మళ్లీ ప్రయత్నించండి.',tries:'{n} ప్రయత్నాలు మిగిలాయి',noMore:'ప్రయత్నాలు అయిపోయాయి — సాధన చదవండి.',sol:'సాధన',next:'తదుపరి →',prev:'← వెనుకకు',play:'▶ ఈ ఆట ఆడండి',won:'✔ ఆట గెలిచారు!',backA:'← అసైన్‌మెంట్‌కు తిరిగి',sent:'✔ మీ ఉపాధ్యాయులకు పంపబడింది',fb:'ఉపాధ్యాయుల అభిప్రాయం',done:'🎉 అసైన్‌మెంట్ పూర్తి!',time:'సమయం',home:'← హోమ్',banner:'📝 మీకు {n} అసైన్‌మెంట్లు ఉన్నాయి',choose:'ఒక సమాధానం ఎంచుకోండి',ans:'మీ సమాధానం',write:'మీ సమాధానం రాయండి…',leave:'తరగతి వదిలివెళ్ళు',item:'అంశం',game:'ఆట',q:'ప్రశ్న'},
    ta:{my:'🏫 என் வகுப்பு',join:'வகுப்பில் சேர்',codePh:'வகுப்புக் குறியீடு',joinBtn:'சேர்',notFound:'வகுப்பு இல்லை — குறியீட்டைச் சரிபார்',needName:'முதலில் உங்கள் பெயரை எழுதுங்கள்',classes:'என் வகுப்புகள்',none:'இன்னும் பணிகள் இல்லை',start:'தொடங்கு',cont:'தொடர்',reviewBtn:'பார்',due:'கடைசி நாள்',prog:'{b}-இல் {a} முடிந்தது',hint:'💡 குறிப்பு',left:'{n} மீதம்',working:'✍️ உங்கள் சிந்தனை — எப்படித் தீர்க்கிறீர்கள்?',workPh:'படிகள், சூத்திரம், எண்களை எழுதுங்கள்…',workReq:'முதலில் உங்கள் சிந்தனையை எழுதுங்கள்.',submit:'விடையைச் சமர்ப்பி',ok:'✔ சரி!',bad:'✘ இன்னும் இல்லை — மீண்டும் முயலுங்கள்.',tries:'{n} முயற்சிகள் மீதம்',noMore:'முயற்சிகள் முடிந்தன — தீர்வைப் படியுங்கள்.',sol:'தீர்வு',next:'அடுத்து →',prev:'← முந்தைய',play:'▶ இந்த விளையாட்டை விளையாடு',won:'✔ வென்றீர்கள்!',backA:'← பணிக்குத் திரும்பு',sent:'✔ ஆசிரியருக்கு அனுப்பப்பட்டது',fb:'ஆசிரியர் கருத்து',done:'🎉 பணி முடிந்தது!',time:'நேரம்',home:'← முகப்பு',banner:'📝 உங்களுக்கு {n} பணி(கள்) உள்ளன',choose:'ஒரு விடையைத் தேர்ந்தெடு',ans:'உங்கள் விடை',write:'உங்கள் விடையை எழுதுங்கள்…',leave:'வகுப்பை விட்டு வெளியேறு',item:'உருப்படி',game:'விளையாட்டு',q:'கேள்வி'},
    gu:{my:'🏫 મારો વર્ગ',join:'વર્ગમાં જોડાઓ',codePh:'વર્ગ કોડ',joinBtn:'જોડાઓ',notFound:'વર્ગ મળ્યો નહીં — કોડ તપાસો',needName:'પહેલા તમારું નામ લખો',classes:'મારા વર્ગો',none:'હજી કોઈ સોંપણી નથી',start:'શરૂ કરો',cont:'ચાલુ રાખો',reviewBtn:'જુઓ',due:'છેલ્લી તારીખ',prog:'{b}માંથી {a} પૂર્ણ',hint:'💡 સંકેત',left:'{n} બાકી',working:'✍️ તમારી વિચારસરણી — તમે કેવી રીતે ઉકેલો છો?',workPh:'પગલાં, સૂત્ર અને સંખ્યાઓ લખો…',workReq:'પહેલા તમારી વિચારસરણી લખો.',submit:'જવાબ મોકલો',ok:'✔ સાચું!',bad:'✘ હજી નહીં — ફરી પ્રયાસ કરો.',tries:'{n} પ્રયાસ બાકી',noMore:'પ્રયાસ પૂરા — ઉકેલ વાંચો.',sol:'ઉકેલ',next:'આગળ →',prev:'← પાછળ',play:'▶ આ રમત રમો',won:'✔ રમત જીતી!',backA:'← સોંપણી પર પાછા',sent:'✔ શિક્ષકને મોકલ્યું',fb:'શિક્ષકનો પ્રતિભાવ',done:'🎉 સોંપણી પૂર્ણ!',time:'સમય',home:'← હોમ',banner:'📝 તમારી {n} સોંપણી બાકી છે',choose:'એક જવાબ પસંદ કરો',ans:'તમારો જવાબ',write:'તમારો જવાબ લખો…',leave:'વર્ગ છોડો',item:'આઇટમ',game:'રમત',q:'પ્રશ્ન'},
    kn:{my:'🏫 ನನ್ನ ತರಗತಿ',join:'ತರಗತಿಗೆ ಸೇರಿ',codePh:'ತರಗತಿ ಕೋಡ್',joinBtn:'ಸೇರಿ',notFound:'ತರಗತಿ ಸಿಗಲಿಲ್ಲ — ಕೋಡ್ ಪರಿಶೀಲಿಸಿ',needName:'ಮೊದಲು ನಿಮ್ಮ ಹೆಸರು ಬರೆಯಿರಿ',classes:'ನನ್ನ ತರಗತಿಗಳು',none:'ಇನ್ನೂ ಅಸೈನ್‌ಮೆಂಟ್ ಇಲ್ಲ',start:'ಪ್ರಾರಂಭಿಸಿ',cont:'ಮುಂದುವರಿಸಿ',reviewBtn:'ನೋಡಿ',due:'ಕೊನೆಯ ದಿನ',prog:'{b}ರಲ್ಲಿ {a} ಮುಗಿದಿದೆ',hint:'💡 ಸುಳಿವು',left:'{n} ಉಳಿದಿವೆ',working:'✍️ ನಿಮ್ಮ ಆಲೋಚನೆ — ಹೇಗೆ ಬಿಡಿಸುತ್ತಿದ್ದೀರಿ?',workPh:'ಹಂತಗಳು, ಸೂತ್ರ, ಸಂಖ್ಯೆಗಳನ್ನು ಬರೆಯಿರಿ…',workReq:'ಮೊದಲು ನಿಮ್ಮ ಆಲೋಚನೆ ಬರೆಯಿರಿ.',submit:'ಉತ್ತರ ಸಲ್ಲಿಸಿ',ok:'✔ ಸರಿ!',bad:'✘ ಇನ್ನೂ ಇಲ್ಲ — ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',tries:'{n} ಪ್ರಯತ್ನ ಉಳಿದಿವೆ',noMore:'ಪ್ರಯತ್ನಗಳು ಮುಗಿದಿವೆ — ಪರಿಹಾರ ಓದಿ.',sol:'ಪರಿಹಾರ',next:'ಮುಂದೆ →',prev:'← ಹಿಂದೆ',play:'▶ ಈ ಆಟ ಆಡಿ',won:'✔ ಆಟ ಗೆದ್ದಿರಿ!',backA:'← ಅಸೈನ್‌ಮೆಂಟ್‌ಗೆ ಹಿಂತಿರುಗಿ',sent:'✔ ಶಿಕ್ಷಕರಿಗೆ ಕಳುಹಿಸಲಾಗಿದೆ',fb:'ಶಿಕ್ಷಕರ ಪ್ರತಿಕ್ರಿಯೆ',done:'🎉 ಅಸೈನ್‌ಮೆಂಟ್ ಪೂರ್ಣ!',time:'ಸಮಯ',home:'← ಮುಖಪುಟ',banner:'📝 ನಿಮಗೆ {n} ಅಸೈನ್‌ಮೆಂಟ್ ಬಾಕಿ ಇವೆ',choose:'ಒಂದು ಉತ್ತರ ಆರಿಸಿ',ans:'ನಿಮ್ಮ ಉತ್ತರ',write:'ನಿಮ್ಮ ಉತ್ತರ ಬರೆಯಿರಿ…',leave:'ತರಗತಿ ಬಿಡಿ',item:'ಅಂಶ',game:'ಆಟ',q:'ಪ್ರಶ್ನೆ'},
    ml:{my:'🏫 എന്റെ ക്ലാസ്',join:'ക്ലാസിൽ ചേരുക',codePh:'ക്ലാസ് കോഡ്',joinBtn:'ചേരുക',notFound:'ക്ലാസ് കണ്ടില്ല — കോഡ് പരിശോധിക്കൂ',needName:'ആദ്യം നിങ്ങളുടെ പേര് നൽകൂ',classes:'എന്റെ ക്ലാസുകൾ',none:'ഇതുവരെ അസൈൻമെന്റുകൾ ഇല്ല',start:'തുടങ്ങുക',cont:'തുടരുക',reviewBtn:'കാണുക',due:'അവസാന തീയതി',prog:'{b}-ൽ {a} കഴിഞ്ഞു',hint:'💡 സൂചന',left:'{n} ബാക്കി',working:'✍️ നിങ്ങളുടെ ചിന്ത — എങ്ങനെ ചെയ്യുന്നു?',workPh:'ഘട്ടങ്ങൾ, സൂത്രവാക്യം, സംഖ്യകൾ എഴുതൂ…',workReq:'ആദ്യം നിങ്ങളുടെ ചിന്ത എഴുതൂ.',submit:'ഉത്തരം സമർപ്പിക്കുക',ok:'✔ ശരി!',bad:'✘ ഇനിയും ആയില്ല — വീണ്ടും ശ്രമിക്കൂ.',tries:'{n} ശ്രമങ്ങൾ ബാക്കി',noMore:'ശ്രമങ്ങൾ തീർന്നു — ഉത്തരം പഠിക്കൂ.',sol:'ഉത്തരം',next:'അടുത്തത് →',prev:'← മുമ്പത്തെ',play:'▶ ഈ കളി കളിക്കൂ',won:'✔ കളി ജയിച്ചു!',backA:'← അസൈൻമെന്റിലേക്ക്',sent:'✔ അധ്യാപകന് അയച്ചു',fb:'അധ്യാപകന്റെ അഭിപ്രായം',done:'🎉 അസൈൻമെന്റ് പൂർത്തിയായി!',time:'സമയം',home:'← ഹോം',banner:'📝 നിങ്ങൾക്ക് {n} അസൈൻമെന്റ് ബാക്കി',choose:'ഒരു ഉത്തരം തിരഞ്ഞെടുക്കൂ',ans:'നിങ്ങളുടെ ഉത്തരം',write:'നിങ്ങളുടെ ഉത്തരം എഴുതൂ…',leave:'ക്ലാസ് വിടുക',item:'ഇനം',game:'കളി',q:'ചോദ്യം'}
  };
  const t=(k,o)=>{ let s=(T8[LANG]||T8.en)[k]||T8.en[k]||k; if(o) Object.keys(o).forEach(x=>s=s.replace('{'+x+'}',o[x])); return s; };
  const $=id=>document.getElementById(id);
  const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  let A=null, W=null, CODE=null, idx=0, saveT=null, gameCtx=null, tick=null, cache={};

  /* ---------- views ---------- */
  function show(view){ ['home','game','assignView','teacherView'].forEach(v=>{ const el=$(v); if(el) el.style.display=v===view?'block':'none'; }); window.scrollTo({top:0}); }

  /* ---------- hub (join + list) ---------- */
  async function loadMine(){ const out=[]; for(const code of Score.myClasses()){ try{ if(!ClassDB.hasClassKey(code)) continue; const info=await ClassDB.getClass(code); if(!info) continue;
        const as=await ClassDB.assignments(code); const sid=Score.sid();
        for(const a of as){ const w=await ClassDB.getWork(code,a.id,sid); a._sum=w?CR.workSummary(w,a):{done:0,total:a.items.length}; }
        out.push({info,as}); }catch(e){} } cache.mine=out; return out; }
  async function openHub(){ if(!Score.profile){ Score.askName(); return; }
    const m=document.getElementById('crHub')||document.body.appendChild(Object.assign(document.createElement('div'),{id:'crHub',className:'lbm'}));
    m.innerHTML='<div class="lb-card cr-hub"><h2>'+t('my')+'</h2><div class="cr-join"><input id="crCode" maxlength="24" placeholder="'+t('codePh')+'" autocomplete="off"><button class="pc-btn" id="crJoin">'+t('joinBtn')+'</button></div><div class="cr-err" id="crErr"></div><div id="crList">…</div><div class="lb-foot"><button class="pc-btn" id="crClose">✕</button></div></div>';
    m.classList.add('show'); m.onclick=e=>{ if(e.target===m) m.classList.remove('show'); }; $('crClose').onclick=()=>m.classList.remove('show');
    $('crJoin').onclick=async()=>{ const code=$('crCode').value.trim().toUpperCase(); if(!code) return; try{ const info=await ClassDB.join(code,{sid:Score.sid(),nick:Score.profile.nick}); Score.addClass(info.code); $('crCode').value=''; $('crErr').textContent=''; renderList(); banner(); }catch(e){ $('crErr').textContent=t('notFound'); } };
    $('crCode').onkeydown=e=>{ if(e.key==='Enter') $('crJoin').click(); };
    renderList(); }
  async function renderList(){ const box=$('crList'); if(!box) return; const mine=await loadMine();
    box.innerHTML=mine.map(({info,as})=>'<div class="cr-class"><div class="cr-ch"><b>'+esc(info.name)+'</b> <span class="cr-code">'+info.code+'</span> <button class="cr-leave" data-code="'+info.code+'">'+t('leave')+'</button></div>'+
      (as.length?as.map(a=>{ const s=a._sum, full=s.done>=s.total; return '<div class="cr-a"><div><b>'+esc(a.title)+'</b>'+(a.due?' <span class="cr-due">'+t('due')+' '+esc(a.due)+'</span>':'')+'<div class="cr-prog"><i style="width:'+Math.round(100*s.done/Math.max(1,s.total))+'%"></i></div><small>'+t('prog',{a:s.done,b:s.total})+'</small></div><button class="pc-btn" data-open="'+info.code+'|'+a.id+'">'+(full?t('reviewBtn'):s.done?t('cont'):t('start'))+'</button></div>'; }).join(''):'<p class="cr-none">'+t('none')+'</p>')+'</div>').join('');
    box.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>{ const [c,id]=b.dataset.open.split('|'); $('crHub').classList.remove('show'); openAssignment(c,id); });
    box.querySelectorAll('.cr-leave').forEach(b=>b.onclick=()=>{ Score.leaveClass(b.dataset.code); renderList(); banner(); }); }
  async function banner(){ try{ SchoolMode.refresh(); }catch(e){} const hb=$('crHubBtn'); if(hb) hb.textContent=t('my'); const el=$('crBanner'); if(!el) return; if(!Score.profile||!Score.myClasses().length){ el.style.display='none'; return; }
    const mine=await loadMine(); const n=mine.reduce((x,m)=>x+m.as.filter(a=>a._sum.done<a._sum.total).length,0);
    el.style.display=n?'flex':'none'; el.innerHTML='<span>'+t('banner',{n})+'</span><button class="pc-btn">'+t('my')+'</button>'; el.querySelector('button').onclick=openHub; }

  /* ---------- assignment player ---------- */
  const seedFor=i=>Score.sid()+'|'+A.id+'|'+i;
  const ensureItem=i=>{ W.items=W.items||{}; const it=W.items[i]=W.items[i]||{timeMs:0,tries:[],hints:0}; if(!it.first) it.first=Date.now(); return it; };
  function save(){ clearTimeout(saveT); saveT=setTimeout(()=>{ if(W&&CODE){ W.updated=Date.now(); ClassDB.saveWork(CODE,W).catch(()=>{}); } },800); }
  async function openAssignment(code,aid){ CODE=code; const as=await ClassDB.assignments(code); A=as.find(a=>a.id===aid); if(!A) return;
    W=await ClassDB.getWork(code,aid,Score.sid())||{aid,sid:Score.sid(),nick:Score.profile.nick,code,started:Date.now(),items:{}};
    W.nick=Score.profile.nick; const g=await ClassDB.grades(code,aid+'_'+Score.sid()); cache.grades=g?g.items||{}:{};
    if(CR.hasPool(A)){ W.k=CR.poolK(A,Score.sid(),W.k); A=CR.personal(A,Score.sid(),W.k); W.qs={}; A.items.forEach((it,i)=>{ if(it.pool) W.qs[i]=it.q.id; }); save(); }
    idx=0; const firstOpen=(A.items||[]).findIndex((it,i)=>{ const st=CR.itemStatus(W.items[i],it); return st==='none'||st==='trying'; }); if(firstOpen>0) idx=firstOpen;
    show('assignView'); render(); startTick(); }
  function startTick(){ clearInterval(tick); tick=setInterval(()=>{ if(!A||document.visibilityState!=='visible') return;
      const inA=$('assignView').style.display==='block', inG=gameCtx&&$('game').style.display==='block';
      if(!inA&&!inG) return; const i=inG?gameCtx.idx:idx, it=ensureItem(i); it.timeMs+=1000; const tEl=$('caTime'); if(tEl&&inA) tEl.textContent=CR.msFmt(it.timeMs); if(it.timeMs%10000===0) save(); },1000); }
  function render(){ const box=$('assignView'); if(!A) return; const items=A.items||[], item=items[idx], it=ensureItem(idx);
    const dots=items.map((x,i)=>{ const st=CR.itemStatus(W.items[i],x); return '<button class="ca-dot st-'+st+(i===idx?' on':'')+'" data-i="'+i+'">'+(x.kind==='game'?'🎮':i+1)+'</button>'; }).join('');
    let h='<div class="ca-head"><button class="back" id="caHome">'+t('home')+'</button><div class="ca-title"><b>'+esc(A.title)+'</b>'+(A.notes?'<small>'+esc(A.notes)+'</small>':'')+'</div><div class="ca-time">⏱ <span id="caTime">'+CR.msFmt(it.timeMs)+'</span></div></div><div class="ca-dots">'+dots+'</div><div class="panel ca-card">';
    if(item.kind==='game'){ const g=GAMES.find(x=>x.id===item.gid)||{}, T=gtr(g), gm=it.game||{};
      h+='<div class="ca-k">'+t('game')+'</div><h2>'+(g.icon||'')+' '+esc(T.t||g.title)+'</h2><p>'+esc(T.l||g.law)+'</p><p>'+(T.m||g.mission||'')+'</p>'+(gm.won?'<p class="ca-ok">'+t('won')+'</p>':'')+'<button class="gbtn" id="caPlay">'+t('play')+'</button>'; }
    else { const q=item.q, inst=CR.instance(q,seedFor(idx)); it.vals=inst.vals; const tries=it.tries||[], solved=tries.some(x=>x.ok), maxT=+A.maxTries||3, left=maxT-tries.length, closed=solved||it.closed||(q.type!=='text'&&left<=0), grade=cache.grades[idx];
      h+='<div class="ca-k">'+t('q')+' '+(idx+1)+' · '+(q.points||10)+' pts</div><div class="ca-text">'+esc(inst.text)+'</div>';
      if(q.type==='mc') h+='<div class="ca-mc">'+(q.choices||[]).map((c,i)=>'<label class="ca-choice"><input type="radio" name="camc" value="'+i+'"'+(closed?' disabled':'')+'> '+esc(c)+'</label>').join('')+'</div>';
      else if(q.type==='text') h+='<textarea id="caAns" rows="4" placeholder="'+t('write')+'"'+(it.submitted?' disabled':'')+'>'+esc(it.answer||'')+'</textarea>';
      else h+='<div class="ca-row"><input id="caAns" inputmode="decimal" placeholder="'+t('ans')+'"'+(closed?' disabled':'')+' value="'+(solved?esc(tries.find(x=>x.ok).v):'')+'"><span class="ca-u">'+esc(q.unit||'')+'</span></div>';
      if(q.working!==false && q.type!=='text') h+='<label class="ca-work"><span>'+t('working')+'</span><textarea id="caWork" rows="3" placeholder="'+t('workPh')+'"'+(closed?' disabled':'')+'>'+esc(it.working||'')+'</textarea></label>';
      const hl=(inst.hints||[]); h+='<div class="ca-hints">'+hl.slice(0,it.hints||0).map((x,i)=>'<div class="ca-hint">💡 '+esc(x)+'</div>').join('')+'</div>';
      h+='<div class="ca-btns">'+(!closed&&!it.submitted?'<button class="gbtn" id="caSubmit">'+(q.type==='text'?t('submit'):t('submit'))+'</button>':'')+((it.hints||0)<hl.length&&!closed?'<button class="gbtn sec" id="caHint">'+t('hint')+' ('+t('left',{n:hl.length-(it.hints||0)})+')</button>':'')+'</div>';
      h+='<div class="ca-msg" id="caMsg">'+(solved?'<span class="ca-ok">'+t('ok')+'</span>':it.submitted?'<span class="ca-ok">'+t('sent')+'</span>':closed&&q.type!=='text'?'<span class="ca-bad">'+t('noMore')+'</span>':tries.length&&q.type!=='text'?'<span class="ca-bad">'+t('bad')+'</span> '+t('tries',{n:left}):'')+'</div>';
      if(closed&&q.type!=='text'&&inst.solution) h+='<div class="ca-sol"><b>'+t('sol')+':</b> '+esc(inst.solution)+'</div>';
      if(grade) h+='<div class="ca-fb"><b>'+t('fb')+':</b> '+(grade.ok?'✔ ':'✘ ')+esc(grade.comment||'')+'</div>'; }
    const allDone=items.every((x,i)=>{ const s=CR.itemStatus(W.items[i],x); return s!=='none'&&s!=='trying'; });
    h+='</div><div class="ca-nav"><button class="gbtn sec" id="caPrev"'+(idx?'':' disabled')+'>'+t('prev')+'</button>'+(allDone?'<span class="ca-done">'+t('done')+'</span>':'')+'<button class="gbtn" id="caNext"'+(idx<items.length-1?'':' disabled')+'>'+t('next')+'</button></div>';
    box.innerHTML=h; wire(); }
  function wire(){ const item=A.items[idx], it=ensureItem(idx);
    $('caHome').onclick=()=>{ save(); A=null; clearInterval(tick); show('home'); banner(); };
    document.querySelectorAll('.ca-dot').forEach(b=>b.onclick=()=>{ idx=+b.dataset.i; render(); });
    $('caPrev').onclick=()=>{ if(idx>0){ idx--; render(); } }; $('caNext').onclick=()=>{ if(idx<A.items.length-1){ idx++; render(); } };
    if(item.kind==='game'){ $('caPlay').onclick=()=>{ gameCtx={idx,gid:item.gid,t0:Date.now()}; it.game=it.game||{attempts:[],won:false,misses:0}; window.__arcade.openGame(item.gid); }; return; }
    const w=$('caWork'); if(w) w.oninput=()=>{ it.working=w.value.slice(0,3000); save(); };
    const hb=$('caHint'); if(hb) hb.onclick=()=>{ it.hints=(it.hints||0)+1; (it.hintAt=it.hintAt||[]).push(it.timeMs); save(); render(); };
    const sb=$('caSubmit'); if(sb) sb.onclick=submit;
    const ai=$('caAns'); if(ai && item.q.type!=='text') ai.onkeydown=e=>{ if(e.key==='Enter') submit(); }; }
  function submit(){ const item=A.items[idx], q=item.q, it=ensureItem(idx), inst=CR.instance(q,seedFor(idx)); let raw;
    if(q.type==='mc'){ const r=document.querySelector('input[name=camc]:checked'); if(!r){ $('caMsg').textContent=t('choose'); return; } raw=r.value; }
    else raw=($('caAns').value||'').trim();
    if(raw==='') return;
    const wk=$('caWork'); if(q.working!==false && q.type!=='text' && wk && !wk.value.trim() && A.requireWorking){ $('caMsg').innerHTML='<span class="ca-bad">'+t('workReq')+'</span>'; wk.focus(); return; }
    if(q.type==='text'){ it.answer=raw; it.submitted=Date.now(); it.tries=[{v:raw,ok:null,t:it.timeMs,ts:Date.now()}]; save(); render(); return; }
    const last=(it.tries||[]).slice(-1)[0]; if(last && String(last.v)===String(raw) && !last.ok) return;   // same wrong answer again
    const r=CR.check(q,inst,raw); if(r.invalid){ $('caMsg').innerHTML='<span class="ca-bad">'+t('ans')+'?</span>'; return; }
    it.tries.push({v:q.type==='mc'?raw:r.value,ok:r.ok,t:it.timeMs,ts:Date.now(),w:(it.working||'').slice(0,500)});
    if(!r.ok && it.tries.length>=(+A.maxTries||3)) it.closed=true;
    try{ Music.sfx(r.ok?'good':'fail'); }catch(e){} save(); render(); }

  /* ---------- game telemetry (called from the game engine) ---------- */
  function cur(){ return gameCtx&&A&&W?ensureItem(gameCtx.idx):null; }
  function onAttempt(g,s){ const it=cur(); if(!it||g.id!==gameCtx.gid) return; it.game=it.game||{attempts:[],won:false,misses:0};
    const p={}; (g.controls||[]).forEach(c=>{ const v=s.p[c.id]; p[(c.label||c.id)]=c.options?(c.options[v]??v):(+v)+(c.unit||''); });
    it.game.attempts.push({p,t:it.timeMs,ts:Date.now()}); save(); }
  function onToast(g,msg,good){ const it=cur(); if(!it||!it.game||g.id!==gameCtx.gid) return; const a=it.game.attempts.slice(-1)[0];
    if(a && a.msg==null && Date.now()-a.ts<20000){ a.msg=String(msg).slice(0,80); a.ok=good===true?true:good===null?null:false; if(good===false||good===undefined) it.game.misses=(it.game.misses||0)+1; save(); } }
  function onWin(g){ const it=cur(); if(!it||g.id!==gameCtx.gid) return; it.game.won=true; it.game.winT=it.timeMs; const a=it.game.attempts.slice(-1)[0]; if(a&&a.msg==null){ a.ok=true; a.msg='win'; } save();
    setTimeout(()=>{ const c=$('cardBody'); if(c && gameCtx && !c.querySelector('.ca-backbtn')){ const b=document.createElement('button'); b.className='cbtn p ca-backbtn'; b.textContent=t('backA'); b.onclick=back; const row=c.querySelector('.cbtns'); (row||c).prepend(b); } },1000); }
  function onOpen(g){ const bar=$('caGameBar'); if(bar) bar.remove(); if(!gameCtx) return; if(g.id!==gameCtx.gid){ gameCtx=null; return; }
    const b=document.createElement('div'); b.id='caGameBar'; b.className='ca-gamebar'; b.innerHTML='<span>📝 '+esc(A.title)+'</span><button class="pc-btn">'+t('backA')+'</button>'; b.querySelector('button').onclick=back;
    const gm=$('game'); gm.insertBefore(b,gm.firstChild); }
  function back(){ const bar=$('caGameBar'); if(bar) bar.remove(); gameCtx=null; save(); show('assignView'); render(); }
  const inGame=()=>!!gameCtx;

  return { openHub, banner, openAssignment, onAttempt, onToast, onWin, onOpen, back, inGame, show, t };
})();
