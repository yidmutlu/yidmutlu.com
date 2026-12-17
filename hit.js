/* isimsiz ziyaret kaydı — sadece yiğit'in gizli istatistik sayfası (/istatistik/) için.
   tutulan: saat, sayfa yolu, nereden gelindi (instagram/linkedin/google/doğrudan…), cihaz türü, ülke (saat diliminden).
   tutulmayan: ip, isim, konum izni, çerez. aynı sayfa 2 dakikada bir sayılır. "bu cihazı sayma" diyen cihaz hiç kaydedilmez. */
(function () {
  try {
    if (!/(^|\.)yidmutlu\.com$/.test(location.hostname) || localStorage.getItem('ym-me') === '1') return;   // yerel denemeler ve 'bu cihazı sayma' sayılmaz
    var p = location.pathname, sk = 'ym-h-' + p, now = Date.now();
    if (now - (+sessionStorage.getItem(sk) || 0) < 120000) return; sessionStorage.setItem(sk, String(now));
    var ua = navigator.userAgent || '', r = document.referrer || '', h = '';
    try { h = r ? new URL(r).hostname.replace(/^www\./, '') : ''; } catch (e) {}
    var q = (location.search.match(/[?&](?:ref|utm_source)=([^&#]+)/) || [])[1];
    var src = /Instagram/i.test(ua) ? 'instagram' : /FBAN|FBAV/i.test(ua) ? 'facebook' : /LinkedInApp/i.test(ua) ? 'linkedin'
      : q ? decodeURIComponent(q).toLowerCase().slice(0, 24)
      : /(^|\.)instagram\.com$/.test(h) ? 'instagram' : /linkedin\.com$|lnkd\.in$/.test(h) ? 'linkedin' : /(^|\.)google\./.test(h) ? 'google'
      : /bing\.|yandex\.|duckduckgo|startpage/.test(h) ? 'arama motoru' : /^t\.co$|twitter\.com$|(^|\.)x\.com$/.test(h) ? 'x' : /medium\.com$/.test(h) ? 'medium'
      : /yidmutlu\.com$/.test(h) ? 'site içi' : h ? h.slice(0, 28) : 'doğrudan';
    var dev = /iPhone/.test(ua) ? 'iphone' : /iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? 'ipad'
      : /Android/.test(ua) ? (/Mobile/.test(ua) ? 'android telefon' : 'android tablet') : /Windows/.test(ua) ? 'windows pc' : /Macintosh/.test(ua) ? 'mac' : /Linux/.test(ua) ? 'linux' : 'diğer';
    var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    if (tz !== 'Europe/Istanbul' && tz !== 'Asia/Istanbul') return;   // 2026-12-18: türkiye dışı ziyaretler kaydedilmez (kullanıcı isteği)
    var place = tz === 'Europe/Istanbul' || tz === 'Asia/Istanbul' ? 'türkiye' : tz ? tz.split('/').pop().replace(/_/g, ' ').toLowerCase() : '';
    var K = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndvaW1vYWdmaW10c2ZndWlxdHlwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2Nzg4MjgsImV4cCI6MjExMjI1NDgyOH0.Nc0BhOh-bMpAJ0qLhe7Bbhcjrw43CfxqdTW5w9efUhM';
    fetch('https://woimoagfimtsfguiqtyp.supabase.co/rest/v1/hits', { method: 'POST', keepalive: true,
      headers: { apikey: K, Authorization: 'Bearer ' + K, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ path: p.slice(0, 80), src: src.slice(0, 30), dev: dev, place: place.slice(0, 30) }) }).catch(function () {});
  } catch (e) {}
})();
