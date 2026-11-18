/* Where is the app running? The same files power the website and the Android / iOS apps (Capacitor). */
window.APP = (() => {
  const C = window.Capacitor;
  const native = !!(C && C.isNativePlatform && C.isNativePlatform());
  const cfg = window.CLASSROOM_CONFIG || {};
  return {
    native,
    platform: native && C.getPlatform ? C.getPlatform() : 'web',      // 'android' | 'ios' | 'web'
    website: (cfg.website || '').replace(/\/$/, '')                      // e.g. https://stemarcade.org
  };
})();
