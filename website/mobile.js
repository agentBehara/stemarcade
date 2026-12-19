// Phones held upright: game pictures are drawn for a wide screen, so suggest turning the phone sideways (once per game, dismissable).
(function(){
  var T={en:'Turn your phone sideways for a bigger picture',es:'Gira el teléfono de lado para ver el dibujo más grande',hi:'बड़ी तस्वीर के लिए फ़ोन को आड़ा कीजिए',
    te:'బొమ్మ పెద్దగా కనిపించాలంటే ఫోన్‌ను అడ్డంగా తిప్పండి',ta:'படம் பெரிதாகத் தெரிய கைப்பேசியைப் படுக்கவாட்டில் திருப்புங்கள்',
    kn:'ಚಿತ್ರ ದೊಡ್ಡದಾಗಿ ಕಾಣಲು ಫೋನ್ ಅನ್ನು ಅಡ್ಡವಾಗಿ ತಿರುಗಿಸಿ',gu:'મોટું ચિત્ર જોવા ફોનને આડો ફેરવો',ml:'ചിത്രം വലുതായി കാണാൻ ഫോൺ ചെരിച്ചു പിടിക്കൂ'};
  var KEY='pa_rothint';
  function lang(){ try{ return localStorage.getItem('pa_lang')||'en'; }catch(e){ return 'en'; } }
  function make(){
    var st=document.querySelector('.pstage'); if(!st||document.getElementById('rotHint')) return;
    var d=document.createElement('div'); d.id='rotHint'; d.className='rot-hint'; d.setAttribute('role','note');
    d.innerHTML='<span class="rh-ic" aria-hidden="true">📱↻</span><span class="rh-t"></span><button type="button" class="rh-x" aria-label="Close">×</button>';
    st.parentNode.insertBefore(d, st.nextSibling);
    d.querySelector('.rh-x').onclick=function(){ d.classList.remove('show'); try{ localStorage.setItem(KEY,'1'); }catch(e){} };
  }
  function update(){
    make(); var d=document.getElementById('rotHint'); if(!d) return;
    var off=false; try{ off=localStorage.getItem(KEY)==='1'; }catch(e){}
    d.querySelector('.rh-t').textContent=T[lang()]||T.en;
    d.classList.toggle('show', !off && document.body.classList.contains('playing'));
  }
  window.addEventListener('hashchange',function(){ setTimeout(update,200); });
  document.addEventListener('DOMContentLoaded',function(){ setTimeout(update,300); });
  if(document.readyState!=='loading') setTimeout(update,300);
})();
