(() => {
  gsap.registerPlugin(ScrollTrigger);
  const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const spokojnie = matchMedia('(prefers-reduced-motion: reduce)').matches, NAZWY = ['piwonia', 'mak', 'anemon'];
  const tel = matchMedia('(max-width:760px),(max-aspect-ratio:4/5)').matches, sr = tel ? '50% 76%' : '70% 52%';
  const slowa = p => $$(`.${p} .w>span`), reszta = p => $$(`.${p} .opis, .${p} .cena`);
  let teraz = 0;
  const ustaw = i => { if (i === teraz) return; teraz = i; document.body.dataset.kwiat = NAZWY[i]; $$('.kropki button').forEach((a, k) => k === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); };

  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.droga', start: 'top top', end: 'bottom bottom', scrub: spokojnie ? true : .6 } });
  tl.eventCallback('onUpdate', () => { const t = tl.time(); ustaw(t < .95 ? 0 : t < 2.72 ? 1 : 2); });
  const wyjdz = (p, t) => tl.to(slowa(p), { yPercent: -125, stagger: .05, duration: .4, ease: 'power2.in' }, t).to(reszta(p), { y: -60, autoAlpha: 0, duration: .35 }, t);
  const wejdz = (p, t) => tl.fromTo(slowa(p), { yPercent: 125 }, { yPercent: 0, stagger: .07, duration: .5, ease: 'power3.out' }, t).fromTo(reszta(p), { y: 60, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: .08, duration: .4, ease: 'power2.out' }, t + .2);

  // piwonia -> mak: kropla farby rozlewa się ze środka kwiatu
  wyjdz('piwonia', .3);
  tl.to('.piwonia .kwiat', { scale: 1.22, rotation: 7, duration: 1 }, .25)
    .fromTo('.farba', { clipPath: `circle(0% at ${sr})` }, { clipPath: `circle(125% at ${sr})`, duration: .85, ease: 'power1.in' }, .4)
    .fromTo('.mak .kwiat', { xPercent: tel ? 0 : 108, yPercent: tel ? 110 : 0, rotation: 26 }, { xPercent: 0, yPercent: 0, rotation: 0, duration: .8, ease: 'power3.out' }, .72);
  wejdz('mak', 1.05);
  // mak -> anemon: niebieski kwiat otwiera się z pręcików maku
  wyjdz('mak', 2.1);
  tl.fromTo('.anemon', { clipPath: `circle(0% at ${tel ? '62% 82%' : '80% 45%'})` }, { clipPath: `circle(130% at ${tel ? '62% 82%' : '80% 45%'})`, duration: .95, ease: 'power2.in' }, 2.15)
    .fromTo('.pelne', { scale: 1.25, transformOrigin: '60% 40%' }, { scale: 1, duration: 1.3, ease: 'power2.out' }, 2.15);
  wejdz('anemon', 2.85);
  tl.to({}, { duration: .1 }, 3.7);

  if (!spokojnie && scrollY < 50) gsap.timeline()
    .from('.piwonia .kolysz picture', { display: 'block', scale: .55, rotation: -28, yPercent: 40, transformOrigin: '50% 100%', duration: 1.5, ease: 'expo.out' })
    .from('.piwonia .tekst', { y: 50, duration: 1.1, ease: 'expo.out' }, .1);

  // nagłówek: kolor sekcji, znika przy przewijaniu w dół
  const g = $('.gora'); let py = scrollY;
  const KOL = [['.wybor', () => { const c = $('.wybor').style; return [c.getPropertyValue('--t'), c.getPropertyValue('--na')]; }], ['.sezon', () => ['#fff', '#0a1830']], ['.zamow', () => ['#6d0413', '#ffa6c5']], ['.slub-z', () => ['#1c3327', '#f3f0ed']], ['footer', () => ['#fff', '#d42412']]];
  const maluj = () => { let k = null; for (const [q, f] of KOL) if ($(q).getBoundingClientRect().top < 45) k = f; const [a, b] = k ? k() : ['', '']; g.style.setProperty('--t', a); g.style.setProperty('--p', b); if (!a) { g.style.removeProperty('--t'); g.style.removeProperty('--p'); } g.classList.toggle('pelna', !!k); g.classList.toggle('schowana', !!k && scrollY > py + 1); if (Math.abs(scrollY - py) > 1) py = scrollY; };
  addEventListener('scroll', maluj, { passive: true }); $('.wybor').addEventListener('click', () => setTimeout(maluj, 60));
  g.addEventListener('focusin', () => g.classList.remove('schowana'));
  if (!spokojnie) gsap.from('.slub-z .w>span', { yPercent: 120, stagger: .09, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.slub-z', start: 'top 55%' } });
  if (!spokojnie) gsap.from('.wielki', { yPercent: 45, ease: 'none', scrollTrigger: { trigger: 'footer', start: 'top bottom', end: 'bottom bottom', scrub: true } });

  $$('[data-idz]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); const d = $('.droga'), i = +a.dataset.idz; scrollTo({ top: (d.offsetHeight - innerHeight) * [0, 1.86 / 3.8, 1][i], behavior: spokojnie ? 'auto' : 'smooth' }); }));
})();
