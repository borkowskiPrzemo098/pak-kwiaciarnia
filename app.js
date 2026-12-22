(() => {
  gsap.registerPlugin(ScrollTrigger);
  const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)], spok = matchMedia('(prefers-reduced-motion: reduce)').matches, N = ['piwonia', 'mak', 'anemon'], S = KWIATY.stan, root = document.body;
  // ---------- pierwszy ekran ----------
  const tl = gsap.timeline({ defaults: { ease: 'sine.inOut' }, scrollTrigger: { trigger: '.droga', start: 'top top', end: 'bottom bottom', scrub: spok ? true : .7 }, onUpdate: () => { KWIATY.rysujBez(); niebo(); } });
  const wyjdz = (p, t) => tl.to(`.${p} .tekst > *`, { y: -46, autoAlpha: 0, stagger: .05, duration: .4 }, t).to(S[p], { o: 0, s: 1.22, r: .12, y: -.05, duration: .85 }, t + .05);
  const wejdz = (p, t) => tl.fromTo(`.${p} .tekst > *`, { y: 46, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: .07, duration: .45 }, t + .35).fromTo(S[p], { o: 0, otw: .35, s: .84, r: -.14, y: .06 }, { o: 1, otw: 1, s: 1, r: 0, y: 0, duration: 1 }, t);
  wyjdz('piwonia', .35); wejdz('mak', .55); wyjdz('mak', 2.15); wejdz('anemon', 2.35); tl.to({}, { duration: .25 }, 3.75);
  window.wstep = gsap.timeline({ paused: true }); if (!spok && scrollY < 40) { wstep.from(S.piwonia, { otw: .1, s: .72, r: -.22, duration: 2.6, ease: 'power3.out', onUpdate: KWIATY.rysujBez }, 0).from('.piwonia .tekst > *', { y: 34, duration: 1.3, stagger: .09, ease: 'power3.out' }, 0); }
  $$('[data-idz]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); const d = $('.droga'), i = +a.dataset.idz; scrollTo({ top: (d.offsetHeight - innerHeight) * [0, 1.98 / 4, 1][i], behavior: spok ? 'auto' : 'smooth' }); }));

  // ---------- jedno tło pod całą stroną: odcienie przenikają się podczas przewijania ----------
  const W = ['piwonia', 'mak', 'anemon', 'wybor', 'sezon', 'zamow', 'slub', 'stopka'], el = {}, n = $('#niebo'); W.forEach(k => { const i = document.createElement('i'); i.className = 'n-' + k; if (k === 'wybor' || k === 'sezon') i.innerHTML = '<u></u><u></u>'; n.append(i); el[k] = i; });
  const SEK = { wybor: $('.wybor'), sezon: $('.sezon'), zamow: $('.zamow'), slub: $('.slub-z'), stopka: $('footer') }, g = x => Math.max(0, Math.min(1, x)), ml = x => x * x * (3 - 2 * x), g0 = $('.gora'); let py = scrollY, motyw = '';
  function niebo() {
    const t = tl.time(), vh = innerHeight, o = { piwonia: 1, mak: ml(g((t - .4) / .9)), anemon: ml(g((t - 2.2) / .9)) }; for (const k in SEK) o[k] = ml(g((vh * .92 - SEK[k].getBoundingClientRect().top) / (vh * .8)));
    let zasl = false; for (const k of [...W].reverse()) { const v = !zasl && o[k] > .002; el[k].style.visibility = v ? 'visible' : 'hidden'; if (v) el[k].style.opacity = o[k]; if (o[k] > .998) zasl = true; }
    const m = [...W].reverse().find(k => o[k] > .5); if (m !== motyw) { motyw = m; root.dataset.t = m; $$('.kropki button').forEach((b, i) => b.toggleAttribute('aria-current', N[i] === m)); }
    g0.classList.toggle('pelna', o.wybor > .5); g0.classList.toggle('schowana', o.wybor > .5 && scrollY > py + 1 && !g0.matches(':focus-within')); if (Math.abs(scrollY - py) > 1) py = scrollY;
  }
  addEventListener('scroll', niebo, { passive: true }); addEventListener('resize', niebo); niebo();
  // nowy odcień w sekcji (bukiet, miesiąc) przenika się z poprzednim
  window.odcien = (k, a, b, od) => { const u = $$('u', el[k]), [st, no] = u[0].dataset.w ? [u[0], u[1]] : [u[1], u[0]]; no.style.setProperty('--a', a); no.style.setProperty('--b', b); delete st.dataset.w; no.dataset.w = 1; el[k].append(no); gsap.killTweensOf(u); gsap.set(st, { opacity: 1 }); gsap.fromTo(no, { opacity: 0 }, { opacity: 1, duration: od || spok ? 0 : .9, ease: 'sine.inOut' }); };
  if (!spok) for (const [q, y0, y1] of [['.bukiet', 7, -5], ['.s-kwiat', 9, -5], ['.slub-z img', 6, -4]]) gsap.fromTo(q, { yPercent: y0 }, { yPercent: y1, ease: 'none', scrollTrigger: { trigger: q.split(' ')[0] === '.bukiet' ? '.wybor' : q.split(' ')[0] === '.s-kwiat' ? '.sezon' : '.slub-z', start: 'top bottom', end: 'bottom top', scrub: .6 } });
})();
