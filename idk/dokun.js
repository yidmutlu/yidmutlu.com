// bütün oyunlarda ortak: düğmelere hızlı basınca tarayıcı sayfayı yakınlaştırmasın, yakınlaşırsa hemen düzelsin
(function () {
  var s = document.createElement('style'); s.textContent = 'html,body{touch-action:none;-webkit-text-size-adjust:100%}body *{touch-action:manipulation}canvas{touch-action:none!important}button,a,label,.hud,.hud *{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}@media(pointer:coarse){input,select,textarea{font-size:max(16px,1em)!important}}'; document.head.appendChild(s);
  var iptal = function (e) { if (e.cancelable) e.preventDefault(); }, son = 0, sx = 0, sy = 0;
  ['gesturestart', 'gesturechange', 'gestureend', 'dblclick'].forEach(function (t) { document.addEventListener(t, iptal, { passive: false }); });
  document.addEventListener('touchmove', function (e) { if (e.touches.length > 1) iptal(e); }, { passive: false });
  // düğme olmayan yere art arda dokunma: ios burada yakınlaştırır. düğmelere karışılmaz, basışları kaybolmaz
  document.addEventListener('touchend', function (e) { var t = e.changedTouches[0], n = Date.now(), y = t && Math.hypot(t.clientX - sx, t.clientY - sy) < 60, el = e.target; if (n - son < 420 && y && !(el.closest && el.closest('button,a,input,select,textarea,label,[data-v],[data-w]'))) iptal(e); son = n; if (t) { sx = t.clientX; sy = t.clientY; } }, { passive: false });
  // yine de yakınlaşmışsa görünümü bire döndür
  var v = window.visualViewport, m = document.querySelector('meta[name=viewport]'), bek = 0; if (v && m) { var ilk = m.content; v.addEventListener('resize', function () { if (v.scale < 1.02 || bek) return; bek = setTimeout(function () { m.content = ilk.replace(/initial-scale=1(\.0)?/, 'initial-scale=1.0001'); setTimeout(function () { m.content = ilk; bek = 0; }, 60); }, 120); }); }
})();
