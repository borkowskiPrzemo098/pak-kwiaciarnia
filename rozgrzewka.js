// Rozgrzewka: karta graficzna przygotowuje wszystkie sekcje przy wczytywaniu strony, a nie dopiero w trakcie przewijania.
// Każda sekcja na chwilę pojawia się jako niewidoczna kopia, potem rusza animacja pierwszego kwiatu.
(async () => {
  const klatka = () => new Promise(r => { setTimeout(r, 120); requestAnimationFrame(() => requestAnimationFrame(r)); });
  const czekaj = ms => new Promise(r => setTimeout(r, ms)), t0 = performance.now();
  await Promise.race([document.fonts.ready, czekaj(1200)]);
  ScrollTrigger.refresh();
  if (scrollY < 40) {
    const p = document.createElement('div'), tla = [...document.querySelectorAll('.niebo i')];
    p.className = 'proba'; p.setAttribute('aria-hidden', 'true'); p.inert = true;
    document.body.append(p);
    for (const [q, dol] of [['.wybor'], ['.sezon'], ['.zamow'], ['.zamow', 1], ['.slub-z'], ['footer']]) {
      if (scrollY > 40 || performance.now() - t0 > 2600) break;
      const k = document.querySelector(q).cloneNode(true);
      k.querySelectorAll('img').forEach(i => { i.loading = 'eager'; });
      p.replaceChildren(k);
      if (dol) p.scrollTop = 1e5;
      const n = tla.find(i => i.style.visibility === 'hidden' && !i.dataset.g);
      if (n) { n.dataset.g = 1; n.style.visibility = 'visible'; n.style.opacity = .004; }
      await Promise.race([Promise.all([...k.querySelectorAll('img[src]')].map(i => i.decode().catch(() => {}))), czekaj(350)]);
      await klatka(); await klatka();
    }
    p.replaceChildren();
    p.hidden = true;
    dispatchEvent(new Event('scroll'));
  }
  wstep.play();
})();
