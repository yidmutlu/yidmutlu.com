/*
  Canlı ziyaretçi sayacı: "● 3 here right now"
  Bütün sayfalardaki ziyaretçileri birlikte sayar (Supabase Realtime Presence).

  KURULUM: supabase.com'da ücretsiz proje aç, Project Settings > API kısmındaki
  iki değeri aşağıya yapıştır. Boş bırakılırsa sayaç hiç görünmez, site normal çalışır.
  Ziyaretçiden hiçbir kişisel bilgi alınmaz; her sekme rastgele bir kimlikle sayılır.

  Önizleme: adrese ?live-demo eklenirse sahte bir sayı gösterir (sadece görünümü denemek için).
*/
var SUPABASE_URL = "";       // örn: https://abcdefgh.supabase.co
var SUPABASE_ANON_KEY = "";  // "anon public" anahtar

(function () {
  var demo = /[?&]live-demo/.test(location.search);
  if (!demo && (!SUPABASE_URL || !SUPABASE_ANON_KEY)) return;

  // sayacı üst menüde "follow me on" kapsülünün soluna yerleştir
  var soc = document.querySelector(".topnav .soc");
  if (!soc) return;
  var right = document.createElement("div");
  right.className = "nav-right";
  soc.parentNode.insertBefore(right, soc);
  var pill = document.createElement("span");
  pill.className = "live";
  pill.hidden = true;
  pill.innerHTML = '<i></i><b>1</b><span>here right now</span>';
  right.appendChild(pill);
  right.appendChild(soc);
  var num = pill.querySelector("b");

  function show(n) {
    num.textContent = n;
    pill.title = n === 1 ? "just you right now" : n + " people on the site right now";
    pill.hidden = false;
  }

  if (demo) { show(3); return; }

  var s = document.createElement("script");
  s.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
  s.onload = function () {
    try {
      var client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
      var id = Math.random().toString(36).slice(2) + Date.now().toString(36);
      var ch = client.channel("yidmutlu-live", { config: { presence: { key: id } } });
      ch.on("presence", { event: "sync" }, function () {
        show(Math.max(1, Object.keys(ch.presenceState()).length));
      });
      ch.subscribe(function (status) {
        if (status === "SUBSCRIBED") ch.track({ page: location.pathname });
      });
    } catch (e) { /* sayaç çalışmazsa sessizce gizli kalsın */ }
  };
  document.head.appendChild(s);
})();
