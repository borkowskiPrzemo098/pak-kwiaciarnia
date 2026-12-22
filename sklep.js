(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], nb = ' ', zl = n => n + nb + 'zł', spokojnie = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // ---------- oferta: tu zmienia się bukiety, ceny i sezony ----------
  const B = {
    slonce:  { n: 'Słońce', c: 179, a: '#a9cdfb', b: '#ffeab0', t: '#143a7c', img: 'b-slonce', w: 1302, alt: 'Bukiet z żółtych lilii, piwonii i hiperikum', o: ['urodziny', 'podziekowanie', 'dom'], d: 'Żółte lilie, czerwone jagody i nawłoć. Najweselszy bukiet, jaki mamy.' },
    wstazka: { n: 'Wstążka', c: 129, a: '#ffb9c4', b: '#ffe9dc', t: '#7a1432', img: 'b-wstazka', w: 736, alt: 'Różowe i kremowe eustomy z różową wstążką', o: ['milosc', 'podziekowanie', 'urodziny'], d: 'Różowe i kremowe eustomy, związane wstążką. Stoją w wazonie nawet dwa tygodnie.' },
    obraz:   { n: 'Obraz', c: 289, a: '#ffd66e', b: '#ffd9c4', t: '#5c2a00', img: 'b-obraz', w: 1211, alt: 'Wielobarwny bukiet z hortensją, strelicją i różami w białym dzbanie', o: ['urodziny', 'dom'], d: 'Hortensja, strelicja, róże i orchidea. Wygląda jak martwa natura, tylko żywa. Z dzbanem.' },
    list:    { n: 'List', c: 219, a: '#ffc49c', b: '#e4dcff', t: '#6b2a10', img: 'b-listy', w: 1176, alt: 'Kremowe róże, fioletowa driakiew i bordowy goździk', o: ['milosc', 'podziekowanie'], d: 'Kremowe róże, driakiew i jeden bordowy goździk. Na słowa, których nie chce się mówić przez telefon.' },
    piwonie: { n: 'Piwonie', c: 189, a: '#a8dcc0', b: '#ffdfe6', t: '#0d4632', img: 'k-piwonia', w: 1700, h: 1395, alt: 'Różowa piwonia z bliska', o: ['milosc', 'dom'], d: 'Piętnaście różowych piwonii i nic więcej. Kupujesz pąki, a po dwóch dniach masz to.', s: [5, 6] },
    maki:    { n: 'Maki', c: 149, img: 'mak-caly', w: 1900, s: [6, 7], tylko: 1 },
    anemony: { n: 'Anemony', c: 169, img: 'b-wstazka', w: 736, s: [11, 12, 1, 2], tylko: 1 },
  };
  const OKAZJE = [['', 'Bez okazji'], ['urodziny', 'Na urodziny'], ['milosc', 'Dla ukochanej osoby'], ['podziekowanie', 'W podziękowaniu'], ['dom', 'Do domu']];
  const M = ['sty', 'lut', 'mar', 'kwi', 'maj', 'cze', 'lip', 'sie', 'wrz', 'paź', 'lis', 'gru'];
  const WM = ['W styczniu', 'W lutym', 'W marcu', 'W kwietniu', 'W maju', 'W czerwcu', 'W lipcu', 'W sierpniu', 'We wrześniu', 'W październiku', 'W listopadzie', 'W grudniu'];
  const S = [['tulipan', 'Tulipany', 'Anemony', 'Hiacynty', 'Amarylisy'], ['tulipan', 'Tulipany', 'Jaskry', 'Anemony', 'Mimoza'], ['tulipan', 'Tulipany', 'Narcyzy', 'Jaskry', 'Hiacynty'], ['tulipan', 'Tulipany', 'Szafirki', 'Jaskry', 'Narcyzy'], ['piwonia', 'Piwonie', 'Bzy', 'Konwalie', 'Irysy'], ['mak', 'Maki', 'Piwonie', 'Ostróżki', 'Róże'], ['mak', 'Maki', 'Słoneczniki', 'Hortensje', 'Lawenda'], ['dalia2', 'Dalie', 'Mieczyki', 'Cynie', 'Słoneczniki'], ['dalia2', 'Dalie', 'Astry', 'Hortensje', 'Rozchodniki'], ['dalia2', 'Dalie', 'Chryzantemy', 'Astry', 'Miechunki'], ['anemon', 'Anemony', 'Chryzantemy', 'Eustomy', 'Wrzosy'], ['anemon', 'Anemony', 'Amarylisy', 'Ciemierniki', 'Ostrokrzew']];
  const dzis = new Date(), mies = dzis.getMonth();

  // ---------- wybór bukietu ----------
  const lista = Object.keys(B).filter(k => !B[k].tylko), stan = { b: '', o: '', max: 300 };
  $('#okazje').innerHTML = OKAZJE.map(([k, n]) => `<button type="button" role="radio" data-o="${k}">${n.replace(/ (?=\S+$)/, nb)}</button>`).join('');
  $('#probki').innerHTML = lista.map(k => `<button type="button" data-b="${k}" aria-label="${B[k].n}, ${zl(B[k].c)}" style="--a:${B[k].a}"><img src="img/${B[k].img}.webp" alt="" width="${B[k].w}" height="${B[k].h || 1500}"></button>`).join('');
  const pasuje = k => (!stan.o || B[k].o.includes(stan.o)) && B[k].c <= stan.max;
  function pokaz(k, e) {
    const b = B[k], w = $('.wybor'), img = $('#b-img'), zmiana = stan.b && stan.b !== k; stan.b = k;
    const dobre = lista.filter(pasuje);
    $('#b-uwaga').textContent = pasuje(k) ? '' : !dobre.length ? `Do ${zl(stan.max)} nie mamy nic na tę okazję. To jest najbliżej.` : B[k].c > stan.max ? `Kosztuje więcej niż ${zl(stan.max)}.` : 'Zwykle wybierany na inne okazje.';
    $('#b-nazwa').textContent = b.n; $('#b-opis').textContent = b.d.replace(/ (i|a|z|w|o|na|do|po|to|co|że) /gi, ` $1${nb}`); $('#b-cena').textContent = zl(b.c); $('#b-zam').dataset.zam = k;
    $$('#probki button').forEach(p => { p.toggleAttribute('aria-current', p.dataset.b === k); p.classList.toggle('nie', !pasuje(p.dataset.b)); });
    $$('#okazje button').forEach(p => p.setAttribute('aria-checked', p.dataset.o === stan.o)); $('#kwota').textContent = zl(stan.max);
    w.style.setProperty('--t', b.t); if (stan.b && (zmiana || !w.dataset.ok)) odcien('wybor', b.a, b.b, !zmiana); w.dataset.ok = 1;
    const wstaw = () => { img.src = `img/${b.img}.webp`; img.width = b.w; img.height = b.h || 1500; img.alt = b.alt; };
    if (!zmiana || spokojnie) return wstaw();
    gsap.killTweensOf([img, '.wynik > *']); gsap.timeline().to(img, { autoAlpha: 0, scale: .94, y: -26, duration: .28, ease: 'sine.in' }).add(wstaw).add(() => img.decode().catch(() => {})).fromTo(img, { autoAlpha: 0, scale: .9, y: 44, rotation: 3 }, { autoAlpha: 1, scale: 1, y: 0, rotation: 0, duration: 1, ease: 'power3.out' }, '+=.04');
    gsap.fromTo('.wynik > *', { y: 22, opacity: .2 }, { y: 0, opacity: 1, duration: .7, stagger: .05, ease: 'power3.out' });
  }
  const dobierz = e => { const d = lista.filter(pasuje); pokaz(pasuje(stan.b) ? stan.b : d[0] || lista.filter(k => !stan.o || B[k].o.includes(stan.o)).sort((a, b) => B[a].c - B[b].c)[0], e); };
  $('#okazje').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { stan.o = b.dataset.o; dobierz(e); } });
  $('#okazje').addEventListener('keydown', e => { const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!k) return; e.preventDefault(); const L = $$('#okazje button'), n = L[(L.indexOf(document.activeElement) + k + L.length) % L.length]; n.focus(); n.click(); });
  $('#budzet').addEventListener('input', e => { stan.max = +e.target.value; dobierz(); });
  $('#probki').addEventListener('click', e => { const b = e.target.closest('button'); if (b) pokaz(b.dataset.b, e); });
  pokaz('slonce'); lista.forEach(k => { const w = () => { new Image().src = `img/${B[k].img}.webp`; }; 'requestIdleCallback' in window ? requestIdleCallback(w, { timeout: 5000 }) : setTimeout(w, 2500); });

  // ---------- sezon ----------
  let foty = $$('.s-kwiat img'), ktory = -1;
  const F = { tulipan: ['k-tulipan', '#ffdf7d', '#ffd9c9', '#6e1a08'], piwonia: ['k-piwonia', '#ffb4c5', '#ffe9dc', '#6b1236'], mak: ['k-mak', '#ffb59e', '#ffe6e9', '#6d120e'], dalia2: ['k-dalia', '#ffc09f', '#ffe3ee', '#6b1f2c'], anemon: ['k-anemon', '#b9beff', '#e9e2ff', '#211e73'] };
  $('#miesiace').innerHTML = M.map((m, i) => `<button type="button" data-m="${i}" aria-label="${WM[i]}">${m}</button>`).join('');
  function sezon(i) {
    if (i === ktory) return; const [f, ...kw] = S[i], [img, a, b, t] = F[f], start = ktory < 0, inne = start || S[ktory][0] !== f; ktory = i;
    $('#sezon-t').textContent = i === mies ? 'Teraz kwitną' : WM[i] + ' kwitną'; $('#s-lista').innerHTML = kw.map(k => `<li>${k}</li>`).join(''); $('.sezon').style.setProperty('--t', t);
    $$('#miesiace button').forEach((b, k) => b.toggleAttribute('aria-current', k === i)); if (!spokojnie) gsap.from('#s-lista li', { y: 26, opacity: .15, duration: .8, stagger: .06, ease: 'power3.out' });
    if (!inne) return; odcien('sezon', a, b, start); const [st, no] = foty = [foty[1], foty[0]]; no.src = `img/${img}.webp`; no.className = f; gsap.killTweensOf([st, no]);
    const d = spokojnie || start ? 0 : 1; gsap.to(st, { autoAlpha: 0, scale: 1.06, duration: d * .55, ease: 'sine.inOut' }); gsap.fromTo(no, { autoAlpha: 0, scale: .88, rotation: -5 }, { autoAlpha: 1, scale: 1, rotation: 0, duration: d * 1.15, delay: d * .12, ease: 'power3.out' });
  }
  $('#miesiace').addEventListener('click', e => { const b = e.target.closest('button'); if (b) sezon(+b.dataset.m); });
  sezon(mies);

  // ---------- zamówienie ----------
  const DN = ['niedz.', 'pon.', 'wt.', 'śr.', 'czw.', 'pt.', 'sob.'], GODZ = ['10:00–13:00', '13:00–16:00', '16:00–19:00'], z = { b: 'slonce', d: null, g: 1 };
  $('#co').innerHTML = Object.entries(B).map(([k, b]) => `<option value="${k}">${b.n}, ${zl(b.c)}</option>`).join('');
  const godzWolna = g => !z.d || z.d.toDateString() !== dzis.toDateString() || dzis.getHours() < [9, 12, 14][g];
  function dni() {
    const b = B[z.b], poza = b.s && !b.s.includes(mies + 1), od = poza ? 3 : dzis.getHours() < 14 ? 0 : 1, L = [];
    for (let i = od; L.length < 6; i++) { const d = new Date(dzis.getFullYear(), dzis.getMonth(), dzis.getDate() + i), n = d.getDay(), swieto = [[0, 1], [0, 6], [4, 1], [4, 3], [10, 1], [10, 11], [11, 24], [11, 25], [11, 26]].some(([m, x]) => d.getMonth() === m && d.getDate() === x); if (n && !swieto) L.push(d); }
    if (!z.d || !L.some(d => +d === +z.d)) z.d = L[0];
    $('#d-uwaga').textContent = poza ? `${b.n} są teraz poza sezonem. Sprowadzamy je w trzy dni.` : '';
    $('#dni').innerHTML = L.map(d => { const r = Math.round((d - new Date(dzis.getFullYear(), dzis.getMonth(), dzis.getDate())) / 864e5); return `<button type="button" data-d="${+d}" aria-pressed="${+d === +z.d}">${r === 0 ? 'dziś' : r === 1 ? 'jutro' : DN[d.getDay()]}<small>${d.getDate()}.${String(d.getMonth() + 1).padStart(2, '0')}</small></button>`; }).join('');
    if (!godzWolna(z.g)) z.g = [0, 1, 2].find(godzWolna);
    $('#godz').innerHTML = GODZ.map((g, i) => `<button type="button" data-g="${i}" aria-pressed="${i === z.g}" ${godzWolna(i) ? '' : 'disabled'}>${g}</button>`).join('');
    const dow = b.c >= 200 ? 0 : 20; $('#suma').textContent = zl(b.c + dow); $('#suma-op').textContent = dow ? `Z dostawą za ${zl(20)}` : 'Dostawa gratis';
  }
  function ustawBukiet(k) { z.b = k; const b = B[k], i = $('#z-img'), kw = { maki: 'k-mak', anemony: 'k-anemon' }[k] || b.img; i.src = `img/${kw}.webp`; i.width = { maki: 1600, anemony: 1700 }[k] || b.w; i.height = { maki: 1507, anemony: 1471 }[k] || b.h || 1500; i.alt = b.alt || b.n; $('#co').value = k; if (!spokojnie) gsap.fromTo(i, { scale: .92, opacity: .2 }, { scale: 1, opacity: 1, duration: .8, ease: 'power3.out' }); dni(); }
  const bilecik = () => { const t = $('#tresc').value; $('#z-tresc').textContent = t || 'Tu pojawi się Twój tekst'; $('#z-tresc').classList.toggle('dlugi', t.length > 75 || t.split('\n').length > 3); $('#z-podpis').textContent = $('#podpis').value; $('#ile').textContent = `${t.length}/140`; };
  $('#co').addEventListener('change', e => ustawBukiet(e.target.value));
  $('#dni').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { const v = b.dataset.d; z.d = new Date(+v); dni(); $(`[data-d="${v}"]`).focus({ preventScroll: true }); } });
  $('#godz').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { z.g = +b.dataset.g; dni(); $(`[data-g="${z.g}"]`).focus({ preventScroll: true }); } });
  $('#form').addEventListener('input', bilecik);
  $('#form').addEventListener('submit', e => {
    e.preventDefault(); const zle = [['kto', v => v.trim().length > 1, 'Wpisz, kto dostanie kwiaty.'], ['tel', v => v.replace(/\D/g, '').length >= 9, 'Podaj telefon, minimum 9 cyfr.'], ['adres', v => v.trim().length > 5, 'Podaj adres dostawy.']].filter(([i, f]) => { const ok = f($('#' + i).value); $('#' + i).setAttribute('aria-invalid', !ok); return !ok; });
    $('#blad').textContent = zle.length ? zle[0][2] : ''; if (zle.length) return $('#' + zle[0][0]).focus();
    $('#gotowe-t').textContent = `${B[z.b].n} dla: ${$('#kto').value.trim()}. Dostawa ${z.d.getDate()}.${String(z.d.getMonth() + 1).padStart(2, '0')} w godzinach ${GODZ[z.g].replace('–', '\u2060–\u2060')}. To wersja pokazowa, więc zamówienie nie zostało wysłane.`;
    $('#form').hidden = true; $('#gotowe').hidden = false; $('#gotowe').focus({ preventScroll: true }); $('.zamow').scrollIntoView(); ScrollTrigger.refresh();
  });
  $('#nowe').addEventListener('click', () => { $('#gotowe').hidden = true; $('#form').hidden = false; $('#kto').value = $('#adres').value = ''; $('.zamow').scrollIntoView(); ScrollTrigger.refresh(); });
  document.addEventListener('click', e => { const a = e.target.closest('[data-zam]'); if (a) ustawBukiet(a.dataset.zam); });
  bilecik(); dni();
  document.fonts.ready.then(() => ScrollTrigger.refresh());
})();
