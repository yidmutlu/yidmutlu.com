// yeni tema: koyu/açık düğmesi (düğmeden büyüyen daire) ve şino'nun gözleri. Bütün yeni sayfalarda ortak.
(() => {
  const root = document.documentElement, btn = document.getElementById('theme'), bar = document.querySelector('meta[name=theme-color]'), still = root.classList.contains('still') || root.classList.contains('az');
  const paint = () => { const d = root.dataset.theme === 'dark'; if (btn) btn.setAttribute('aria-pressed', d); if (bar) bar.content = d ? '#1a1a1a' : '#ffffff'; };
  paint();
  // telefonun/bilgisayarın teması değişirse site de değişir; düğmeyle seçildiyse o ziyaret boyunca seçim geçerli
  if (btn && !root.classList.contains('game')) matchMedia('(prefers-color-scheme: light)').addEventListener('change', e => { try { if (sessionStorage.getItem('ym-theme')) return; } catch (x) {} root.dataset.theme = e.matches ? 'light' : 'dark'; paint(); });
  if (btn) btn.addEventListener('click', () => {
    const go = () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; try { sessionStorage.setItem('ym-theme', root.dataset.theme); } catch (e) {} paint(); };
    if (!document.startViewTransition || still) return go();
    const b = btn.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2;
    root.style.setProperty('--x', x + 'px'); root.style.setProperty('--y', y + 'px'); root.style.setProperty('--rad', Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 'px');
    root.classList.add('flip'); document.startViewTransition(go).finished.finally(() => root.classList.remove('flip'));
  });
  if (!still && matchMedia('(hover: hover)').matches) {
    let q = 0, mx, my; const cats = document.querySelectorAll('.cat');
    addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; if (q) return; q = requestAnimationFrame(() => { q = 0; cats.forEach(c => { const r = c.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; const a = Math.atan2(my - r.top - r.height / 2, mx - r.left - r.width / 2); c.style.setProperty('--ex', Math.cos(a) * 1.5 + 'px'); c.style.setProperty('--ey', Math.sin(a) + 'px'); }); }); }, { passive: true });
  }
})();
