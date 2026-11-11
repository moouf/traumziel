// Usage events. They are queued here and cloud.js forwards them to Google Analytics (published site only).

// ═════════ إحصائيات الاستخدام — cloud.js بيبعتها لـ Google Analytics (على الموقع المنشور بس) ═════════
var _tzq = [];
function tzTrack(name, params) {
  try {
    if(window._tzLog) window._tzLog(name, params || {});
    else if(_tzq.length < 100) _tzq.push([name, params || {}]);
  } catch(e) {}
}
window.addEventListener('appinstalled', () => tzTrack('app_installed'));
