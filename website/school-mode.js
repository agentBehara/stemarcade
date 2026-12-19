/* School edition switch.
   Public site (stemarcade.org)         -> games only; "My class" and "Teacher dashboard" are hidden.
   School edition (stemarcade.org/school) -> the same games plus "My class" and "Teacher dashboard".
   The Android / iOS apps always run as the school edition (they have no address bar).
   A student who has already joined a class keeps "My class" on the public address too, so homework is never lost. */
window.SchoolMode = (() => {
  const path = location.pathname.replace(/\/+$/, '');
  const on = /\/school(\.html)?$/.test(path) || /[?&]school(=|&|$)/.test(location.search) || !!(window.APP && APP.native);
  const root = document.documentElement;
  root.classList.toggle('school', on);
  const url = hash => (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? location.pathname + '?school=1' : '/school') + (hash || '');
  function refresh(){ let joined = false; try { joined = !!(window.Score && Score.profile && Score.myClasses().length); } catch(e){}
    root.classList.toggle('has-class', joined); }
  // a teacher link opened on the public address moves to the school edition
  function guard(){ if(!on && location.hash === '#teacher'){ location.replace(url('#teacher')); return true; } return false; }
  guard(); addEventListener('hashchange', guard);
  return { on, url, refresh, guard };
})();
