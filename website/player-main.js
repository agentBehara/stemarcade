(function(){ var id=(new URLSearchParams(location.search).get('v')||'').replace(/[^\w-]/g,'').slice(0,11);
  if(!id || !Tutorials.isApproved(id)){ document.body.innerHTML='<div class="no">This video is not on the approved lesson list.</div>'; return; }
  var f=document.createElement('iframe');
  f.src='https://www.youtube-nocookie.com/embed/'+id+'?rel=0&iv_load_policy=3&modestbranding=1&playsinline=1&origin='+encodeURIComponent(location.origin);
  f.title='Lesson video'; f.allow='accelerometer; encrypted-media; gyroscope; picture-in-picture'; f.allowFullscreen=true;
  f.setAttribute('sandbox','allow-scripts allow-same-origin allow-presentation'); f.referrerPolicy='strict-origin-when-cross-origin';
  document.body.appendChild(f); })();
