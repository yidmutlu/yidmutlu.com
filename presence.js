/*
  Canlı ziyaretçi sayacı: "● 1 keeping going right now"
  Üzerine gelince / dokununca: "27 people have kept going so far" (TOPLAM farklı ziyaretçi, sıfırlanmaz; visitors_total())
  Alt sayfalarda adres satırının sağında, sosyal ikonların solunda durur (about me'de YOK).

  Nasıl sayar (Supabase, ücretsiz):
  - Şu an sitede olanlar: Realtime Presence (her sekme rastgele bir kimlikle; kişisel bilgi YOK).
  - Son 24 saat: her cihaz için tarayıcıda rastgele bir kimlik tutulur, saatte en fazla bir kez
    "visits" tablosuna yazılır; sayı visitors_24h() fonksiyonundan gelir. Kurulum: tools/supabase-kurulum.sql
  - URL / anahtar boşsa sayaç hiç görünmez, site normal çalışır.

*/
var SUPABASE_URL = "https://woimoagfimtsfguiqtyp.supabase.co";       // örn: https://abcdefgh.supabase.co
var SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndvaW1vYWdmaW10c2ZndWlxdHlwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2Nzg4MjgsImV4cCI6MjExMjI1NDgyOH0.Nc0BhOh-bMpAJ0qLhe7Bbhcjrw43CfxqdTW5w9efUhM";  // "anon public" / "publishable" anahtar

(function () {
  if ((!SUPABASE_URL || !SUPABASE_ANON_KEY)) return;

  // yer: sosyal ikonların hemen solu (alt sayfalarda .follow var; about'ta yok → sayaç da yok)
  // keep going'de üstteki ikonlar kalktı (2026-12-17): .follow yoksa sayaç adres satırının sonuna oturur
  var follow = document.querySelector('.has-follow .follow');
  var row = follow ? follow.parentNode : document.querySelector('.has-follow');
  if (!row) return;

  var pill = document.createElement('button');
  pill.type = 'button';
  pill.className = 'live';
  pill.hidden = true;
  pill.setAttribute('aria-label', 'visitors');
  pill.innerHTML = '<i></i><b>1</b><span class="verb">keeps going right now</span>' +
    '<em class="live-tip" role="tooltip"><b class="n24">…</b> <span class="w24">people have</span> kept going so far</em>';
  if (follow) row.insertBefore(pill, follow); else row.appendChild(pill);
  var num = pill.querySelector('b'), n24 = pill.querySelector('.n24');

  // telefonda dokununca ipucu açılsın/kapansın
  pill.addEventListener('click', function (e) { e.stopPropagation(); pill.classList.toggle('open'); });
  document.addEventListener('click', function () { pill.classList.remove('open'); });

  function showLive(n) { num.textContent = n; pill.querySelector('.verb').textContent = (n === 1 ? 'keeps' : 'keep') + ' going right now'; pill.hidden = false; }
  function show24(n) { n24.textContent = n; pill.querySelector('.w24').textContent = n === 1 ? 'person has' : 'people have'; pill.classList.add('has24'); }  // sayı gelmezse ipucu hiç görünmez


  var s = document.createElement('script');
  s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0';
  s.crossOrigin = 'anonymous';
  s.integrity = 'sha384-WNkkpSDVun++lc5olg6hk3UJoG6WIndnfdfLtjOTYBJYWqroRMUETn46wGgXAmM5';
  s.onload = function () {
    try {
      var client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
        auth: { persistSession: false, detectSessionInUrl: false, autoRefreshToken: false }
      });

      // 1) şu an sitede olanlar
      var tab = Math.random().toString(36).slice(2) + Date.now().toString(36);
      var ch = client.channel('yidmutlu-live', { config: { presence: { key: tab } } });
      ch.on('presence', { event: 'sync' }, function () {
        showLive(Math.max(1, Object.keys(ch.presenceState()).length));
      });
      ch.subscribe(function (status) {
        if (status === 'SUBSCRIBED') ch.track({ online: true });
      });

      // 2) son 24 saat: cihaz başına rastgele kimlik, saatte en fazla bir kayıt
      var visitor = '', last = 0;
      try {
        visitor = localStorage.getItem('ym-v') || '';
        if (!visitor) { visitor = Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem('ym-v', visitor); }
        last = +localStorage.getItem('ym-v-t') || 0;
      } catch (e) { visitor = tab; }
      var write = Date.now() - last > 3600 * 1000
        ? client.from('visits').insert({ visitor: visitor }).then(function (result) {
            if (result.error) return;
            try { localStorage.setItem('ym-v-t', String(Date.now())); } catch (e) {}
          })
        : Promise.resolve();
      write.then(function () { return client.rpc('visitors_total'); }).then(function (r) {
        if (r && typeof r.data === 'number' && r.data > 0) show24(r.data);
      });
    } catch (e) { /* sayaç çalışmazsa sessizce gizli kalsın */ }
  };
  document.head.appendChild(s);
})();
