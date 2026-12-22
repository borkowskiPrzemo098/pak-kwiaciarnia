(() => {
  const $ = s => document.querySelector(s), zl = n => String(n).replace(/(\d)(?=(\d{3})+$)/g, '$1\u00a0') + '\u00a0zł';
  const P = [['Bukiet ślubny', 450, 1, 1], ['Butonierki', 45, 4, 20], ['Bukiety dla druhen', 180, 2, 10], ['Stoły gości', 160, 10, 40], ['Dekoracja ceremonii', 1400, 1, 1]];   // nazwa, cena, na start, najwięcej
  const rys = () => { $('#liczniki').innerHTML = P.map(([n, c, i, m], k) => `<div class="licz"><span>${n}<small>${zl(c)}${m > 1 ? ' za sztukę' : ''}</small></span><button type="button" data-k="${k}" data-z="-1" aria-label="${n}: mniej" ${i ? '' : 'disabled'}>−</button><b>${i}</b><button type="button" data-k="${k}" data-z="1" aria-label="${n}: więcej" ${i < m ? '' : 'disabled'}>+</button></div>`).join(''); $('#razem').textContent = zl(P.reduce((s, p) => s + p[1] * p[2], 0)); };
  $('#liczniki').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const { k, z } = b.dataset; P[k][2] += +z; rys(); const n = $(`[data-k="${k}"][data-z="${z}"]`); (n.disabled ? $(`[data-k="${k}"]:not(:disabled)`) : n).focus({ preventScroll: true }); });
  const d = new Date(), iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; $('#s-data').min = iso(d);
  $('#s-form').addEventListener('submit', e => { e.preventDefault(); const zle = [['s-data', v => v && v >= iso(new Date()), 'Podajcie datę ślubu.'], ['s-miejsce', v => v.trim().length > 1, 'Podajcie miejsce.'], ['s-imie', v => v.trim().length > 1, 'Wpiszcie imiona.'], ['s-mail', v => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v), 'Sprawdźcie adres e-mail.']].filter(([i, f]) => { const ok = f($('#' + i).value); $('#' + i).setAttribute('aria-invalid', !ok); return !ok; });
    $('#s-blad').textContent = zle.length ? zle[0][2] : ''; if (zle.length) return $('#' + zle[0][0]).focus();
    $('#s-gt').textContent = `${$('#s-imie').value.trim()}, dziękujemy. To wersja pokazowa, więc zapytanie na ${$('#s-data').value.split('-').reverse().join('.')} nie zostało wysłane.`; $('#s-form').hidden = true; $('#s-gotowe').hidden = false; $('#s-gotowe').focus(); });
  rys();
})();
