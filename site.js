// Site içi arama ve GKS kutularının yüksekliği
(() => {
  const SAYFALAR = [["/", "Giriş"], ["/olgular/", "Beyin Tümörü"], ["/bel-fıtığı/", "Bel Fıtığı"], ["/kafa-travması/", "Kafa Travması"], ["/gks/", "GKS"]];
  const q = document.getElementById('s-q'), kutu = document.getElementById('s-sonuc');
  const sade = s => s.toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  let dizin;
  const yukle = () => dizin ||= Promise.all(SAYFALAR.map(async ([url, ad]) => {
    try {
      const d = new DOMParser().parseFromString(await (await fetch(url)).text(), 'text/html');
      return { url, ad, metin: sade(ad + ' ' + d.querySelector('main').textContent) };
    } catch { return { url, ad, metin: sade(ad) }; }
  }));
  const ara = async () => {
    const s = sade(q.value.trim());
    if (s.length < 2) { kutu.hidden = true; return; }
    const liste = await yukle();
    if (s !== sade(q.value.trim())) return;
    kutu.replaceChildren();
    const satir = (url, ad, alt) => {
      const a = document.createElement('a'), b = document.createElement('b');
      a.href = url; b.textContent = ad; a.append(b, alt || ''); kutu.append(a);
    };
    const bulunan = liste.filter(x => s.split(/\s+/).every(k => x.metin.includes(k)));
    bulunan.forEach(x => satir(x.url, x.ad));
    if (!bulunan.length) { const p = document.createElement('p'); p.textContent = 'Sayfalarda sonuç yok.'; kutu.append(p); }
    satir('/kutuphane/?ara=' + encodeURIComponent(q.value.trim()), 'Kütüphanede ara', '“' + q.value.trim() + '”');
    kutu.hidden = false;
  };
  q.addEventListener('input', ara);
  q.addEventListener('focus', () => { if (q.value) ara(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') kutu.hidden = true; });
  addEventListener('click', e => { if (!e.target.closest('.s-ara')) kutu.hidden = true; });
  document.querySelectorAll('.s-kutu').forEach(f => {
    const ayarla = () => {
      const c = f.contentDocument?.querySelector('.container');
      if (!c) return;
      const boy = () => { f.style.height = c.getBoundingClientRect().height + 24 + 'px'; };
      boy(); new ResizeObserver(boy).observe(c);
    };
    f.addEventListener('load', ayarla);
    if (f.contentDocument?.readyState === 'complete') ayarla();
  });
})();
