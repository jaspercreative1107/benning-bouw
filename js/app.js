(() => {
  const d = document, $ = (s, r = d) => r.querySelector(s), $$ = (s, r = d) => [...r.querySelectorAll(s)];
  const rustig = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // kop: vastzetten bij scrollen, mobiel menu
  const kop = $('.kop');
  const opScroll = () => kop.classList.toggle('is-vast', scrollY > 24);
  addEventListener('scroll', opScroll, { passive: true }); opScroll();
  const knop = $('.kop__menu');
  const zetMenu = (open) => { d.documentElement.classList.toggle('menu-open', open); knop.setAttribute('aria-expanded', open); };
  knop.addEventListener('click', () => zetMenu(!d.documentElement.classList.contains('menu-open')));
  addEventListener('keydown', (e) => e.key === 'Escape' && zetMenu(false));
  $$('.menu a').forEach((a) => a.addEventListener('click', () => zetMenu(false)));

  // inkomst bij scrollen
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  $$('[data-r]').forEach((el) => io.observe(el));

  // held: wissel tussen drie projecten
  const gevel = $('[data-gevel]');
  if (gevel) {
    const fotos = $$('img', gevel), duimen = $$('.duimen button'), naam = $('[data-heldnaam]'), soort = $('[data-heldsoort]'), link = $('[data-heldlink]');
    let i = 0, t;
    const toon = (n) => {
      i = (n + fotos.length) % fotos.length;
      fotos.forEach((f, k) => f.classList.toggle('is-actief', k === i));
      duimen.forEach((b, k) => { b.classList.toggle('is-actief', k === i); b.setAttribute('aria-pressed', k === i); });
      naam.textContent = fotos[i].dataset.naam; soort.textContent = fotos[i].dataset.soort; link.href = fotos[i].dataset.href;
    };
    const start = () => { clearInterval(t); if (!rustig) t = setInterval(() => toon(i + 1), 6500); };
    duimen.forEach((b, k) => b.addEventListener('click', () => { toon(k); start(); }));
    toon(0); start();
  }

  // diensten-panelen
  $$('.panelen').forEach((p) => {
    const ps = $$('.paneel', p);
    const kies = (x) => ps.forEach((y) => y.classList.toggle('is-actief', y === x));
    ps.forEach((x) => { x.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && kies(x)); x.addEventListener('focus', () => kies(x)); });
  });

  // voor/na-schuif
  $$('[data-schuif]').forEach((s) => {
    const inp = $('input', s);
    const zet = (v) => s.style.setProperty('--p', v + '%');
    inp.addEventListener('input', () => { s.dataset.zelf = 1; zet(inp.value); });
    if (rustig) return;
    new IntersectionObserver((es, o) => es.forEach((e) => {
      if (!e.isIntersecting) return; o.disconnect();
      const t0 = performance.now();
      const stap = (t) => {
        if (s.dataset.zelf) return;
        const k = Math.min(1, (t - t0) / 1900), v = 50 + 30 * Math.sin(k * Math.PI * 2) * (1 - k);
        zet(v); inp.value = v; if (k < 1) requestAnimationFrame(stap);
      };
      requestAnimationFrame(stap);
    }), { threshold: 0.5 }).observe(s);
  });

  // werkwijze: gele lijn loopt mee
  const st = $('.stappen');
  if (st) {
    const upd = () => { const r = st.getBoundingClientRect(); st.style.setProperty('--v', Math.max(0, Math.min(1, (innerHeight * 0.82 - r.top) / (r.height + innerHeight * 0.25)))); };
    addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
  }

  // muisvolger op projectkaarten
  if (matchMedia('(hover:hover) and (pointer:fine)').matches && $('.kaart')) {
    const v = d.createElement('div'); v.className = 'volger'; v.textContent = 'Bekijk'; v.setAttribute('aria-hidden', 'true'); d.body.append(v);
    let x = 0, y = 0, tx = 0, ty = 0, loopt = false;
    const tik = () => { x += (tx - x) * 0.2; y += (ty - y) * 0.2; v.style.transform = `translate(${x}px,${y}px)`; if (Math.abs(tx - x) + Math.abs(ty - y) > 0.3) requestAnimationFrame(tik); else loopt = false; };
    addEventListener('pointermove', (e) => { tx = e.clientX; ty = e.clientY; v.classList.toggle('is-aan', !!e.target.closest?.('.kaart figure')); if (!loopt) { loopt = true; requestAnimationFrame(tik); } }, { passive: true });
  }

  // projectfilter
  const filters = $$('.filters button');
  if (filters.length) {
    const kaarten = $$('.rooster .kaart');
    const pas = (cat) => {
      filters.forEach((b) => b.setAttribute('aria-pressed', b.dataset.cat === cat));
      kaarten.forEach((k) => { k.hidden = cat !== 'alle' && k.dataset.cat !== cat; });
    };
    filters.forEach((b) => b.addEventListener('click', () => (d.startViewTransition && !rustig ? d.startViewTransition(() => pas(b.dataset.cat)) : pas(b.dataset.cat))));
  }

  // lichtbak voor fotoreeksen
  const licht = $('.licht');
  if (licht) {
    const knoppen = $$('[data-foto]'), img = $('img', licht), tel = $('[data-tel]', licht);
    let n = 0;
    const toon = (k) => { n = (k + knoppen.length) % knoppen.length; img.src = knoppen[n].dataset.foto; img.alt = $('img', knoppen[n]).alt; tel.textContent = `${n + 1} / ${knoppen.length}`; };
    knoppen.forEach((b, k) => b.addEventListener('click', () => { toon(k); licht.showModal(); }));
    $('[data-sluit]', licht).addEventListener('click', () => licht.close());
    $('[data-vorige]', licht).addEventListener('click', () => toon(n - 1));
    $('[data-volgende]', licht).addEventListener('click', () => toon(n + 1));
    licht.addEventListener('click', (e) => e.target === licht && licht.close());
    licht.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') toon(n - 1); if (e.key === 'ArrowRight') toon(n + 1); });
    let sx = null;
    licht.addEventListener('touchstart', (e) => (sx = e.touches[0].clientX), { passive: true });
    licht.addEventListener('touchend', (e) => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) toon(n + (dx < 0 ? 1 : -1)); sx = null; });
  }

  // contactformulier: opent een ingevulde mail aan Benning Bouw (nog geen eigen verzendadres gekoppeld)
  $$('form[data-mail]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    const g = new FormData(f), r = (k) => (g.get(k) || '').toString().trim();
    const tekst = [r('bericht'), '', `Naam: ${r('naam')}`, `Telefoon: ${r('telefoon')}`, `E-mail: ${r('email')}`, `Postcode en plaats: ${r('plaats')}`, `Soort project: ${g.getAll('soort').join(', ')}`].join('\n');
    location.href = `mailto:${f.dataset.mail}?subject=${encodeURIComponent('Bericht via de website van ' + r('naam'))}&body=${encodeURIComponent(tekst)}`;
    f.classList.add('is-klaar');
  }));
})();
