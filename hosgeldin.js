(() => {
  const ANAHTAR = 'eupano_giris', ARA = 30 * 6e4, S = window.SG_SAAT, E = (t, c, m) => { const x = document.createElement(t); if (c) x.className = c; if (m != null) x.textContent = m; return x; };
  const oku = () => { try { return JSON.parse(localStorage.getItem(ANAHTAR)); } catch (e) { return null; } }, yaz = (o) => { try { localStorage.setItem(ANAHTAR, JSON.stringify(o)); return !!localStorage.getItem(ANAHTAR); } catch (e) { return false; } };
  let baz = null, saklar = false;
  const giris = () => { const n = Date.now(), k = oku(); if (k && k.son <= n) baz = n - k.son > ARA ? k.son : k.baz || null; saklar = yaz({son: n, baz}); };
  const TR = (o) => new Intl.DateTimeFormat('tr-TR', {timeZone: 'Europe/Istanbul', ...o}), gunNo = (t) => Date.parse(new Intl.DateTimeFormat('en-CA', {timeZone: 'Europe/Istanbul'}).format(new Date(t))) / 864e5, saat = (t) => TR({hour: '2-digit', minute: '2-digit'}).format(new Date(t)).replace(':', '.');
  const nf = new Intl.NumberFormat('tr-TR', {maximumFractionDigits: 1}), yz = (v) => (v > 0 ? '+' : v < 0 ? '−' : '') + '\u2060%\u2060' + nf.format(Math.abs(v)), al = (i) => { const o = dash.data(i); return o.status === 'ok' ? o.data : null; }, bitti = (i) => dash.data(i).status !== 'loading';
  const once = (n) => { const m = (n - baz) / 6e4, g = gunNo(n) - gunNo(baz); if (m < 60) return 'Son girişin ' + Math.round(m) + ' dakika önceydi.'; if (g === 0 || m < 720) return 'Son girişin ' + Math.round(m / 60) + ' saat önceydi.'; if (g === 1) return 'Son girişin dün saat ' + saat(baz) + ' idi.'; if (g < 30) return g + ' gündür yoktun.'; return 'Uzun zaman oldu, ' + g + ' gündür yoktun.'; };
  const sirada = (n) => { for (let i = 0; i < 12; i++) { const g = new Intl.DateTimeFormat('en-CA', {timeZone: 'America/New_York'}).format(new Date(n + i * 864e5)), h = new Date(g + 'T12:00Z').getUTCDay(); if (h === 0 || h === 6 || S.TATIL.includes(g)) continue; for (const s of [10, 16]) { const t = S.nySaat(g, s, '30'); if (t > n) { const f = gunNo(t) - gunNo(n), sa = +TR({hour: 'numeric', hourCycle: 'h23'}).format(new Date(t)); return (f <= 1 && sa < 6 ? 'bu gece ' : f === 0 ? 'bugün ' : f === 1 ? 'yarın ' : TR({day: 'numeric', month: 'long', weekday: 'long'}).format(new Date(t)) + ' ') + saat(t); } } } return null; };
  const cikis = (g) => S.nySaat(g, 16, '35'), kod = (l) => l.slice(0, 5).map((r) => r.kod).join(', ') + (l.length > 5 ? ' ve ' + (l.length - 5) + ' hisse daha' : '');
  const AD = {YUK: 'yükseliş onaylı', BASKI: 'yükseliş baskı altında', GECIS: 'yükselişe geçebilir', DUZ: 'düzeltme', AYI: 'ayı piyasası', AYI_TEPKI: 'ayı piyasası'};
  const BILGI = ['"Trend bozuldu" yazısı, hissenin son 200 günün ortalama fiyatının altına indiğini gösterir.', 'Hisse sor bölümüne kod yazınca o hissenin kartı açılır.', 'Karne kaybeden hisseleri de yazar, hiçbir kayıt silinmez.', 'Gücü 90 ve üstü olan hisse, piyasanın en güçlü %10\'undadır.', 'Bir sektöre basınca alt sektörleri ve lider adayları açılır.', 'Portföyümüz bölümündeki kartal, nakit azaldıkça hırçınlaşır.', 'Haritada sağ üstteki alanlar hem son 1 ayda hem son 3 ayda S&P 500\'ün önündedir.'];
  const yeni = (n) => {
    const o = [], z = (al('dallar') || [])[0], v = z && S.veriSaati(z.zaman, n), g = (al('yon_gun_av') || []).filter((r) => r.endeks === 'S&P 500').sort((a, b) => (a.tarih < b.tarih ? -1 : 1)), son = g[g.length - 1], spy = (al('dal_ana') || []).find((r) => r.id === 'e:SPY');
    if (v && v > baz && son && spy) {
      const ny = new Intl.DateTimeFormat('en-CA', {timeZone: 'America/New_York'}).format(new Date(v)), acik = ny > son.tarih && v >= S.nySaat(ny, 9, '30') && !S.TATIL.includes(ny), gor = g.filter((r) => cikis(r.tarih) <= baz).pop();
      if (gor && (gor !== son || acik)) o.push('Son gördüğün kapanıştan beri S&P 500 ' + yz(100 * (son.kapanis * (acik ? 1 + spy.g1 / 100 : 1) / gor.kapanis - 1)) + '.');
      if (gor && AD[gor.durum] !== AD[son.durum]) o.push('S&P 500\'ün durumu değişti: ' + AD[son.durum] + '.');
    }
    const k = al('karne') || [], bas = (k.find((r) => !r.kod) || {}).basla, K = k.filter((r) => r.kod), s = (a) => K.filter((r) => r[a] && cikis(r[a]) > baz && !(a === 'giris' && r.giris === bas)), a = s('giris'), b = s('cikti'), c = s('boz');
    if (a.length) o.push('Öne çıkanlara giren: ' + kod(a) + '.'); if (b.length) o.push('Öne çıkanlardan çıkan: ' + kod(b) + '.'); if (c.length) o.push('Trendi bozulan: ' + kod(c) + '.');
    const p = window.SG_PZ && S.veriSaati(window.SG_PZ, n); if (p && p > baz) o.push('Portföyümüz güncellendi.');
    return o;
  };
  const listem = () => { const L = window.SG_LISTE; if (!L) return []; const D = L.durum(); if (!D.n) return ['Kendi hisselerini "Benim listem" bölümüne ekle, burada onların durumunu da yazalım.']; if (!D.bilinen) return []; const g = L.degisen(); return [...(g.length ? ['Listende değişen: ' + kod(g.map((k) => ({kod: k}))) + '. Ayrıntısı "Listende ne değişti?" bölümünde.'] : []), D.bozuk.length ? 'Listendeki ' + D.n + ' hissenin ' + D.bozuk.length + ' tanesinde trend bozuk: ' + kod(D.bozuk.map((k) => ({kod: k}))) + '.' : 'Listendeki ' + (D.n === 1 ? 'hissede' : D.n + ' hissenin hepsinde') + ' trend sürüyor.']; };
  const olay = (n) => { const G = al('gundem') || [], b = gunNo(n), o = []; for (const [d, ad] of [[0, 'Bugün'], [1, 'Yarın']]) { const l = G.filter((r) => r.gun && Date.parse(r.gun) / 864e5 === b + d && (r.tur === 'tatil' ? !(d === 0 && /erken/.test(r.ad) && +saat(n).slice(0, 2) >= 21) : r.tur === 'veri' && r.saat && (d || r.saat > saat(n)))); if (l.length) { o.push(ad + ': ' + l.slice(0, 2).map((r) => (r.saat ? r.saat + ' ' : '') + r.ad).join(', ') + '.'); break; } } return o; };
  dash.draw('hosgeldin', (el) => {
    if (!saklar) return el.replaceChildren(); const n = Date.now(), k = E('div', 'sg-kart sg-hg'); k.append(E('h2', '', baz ? 'Tekrar hoş geldin' : 'Hoş geldin'));
    if (!baz) k.append(E('p', '', 'Burada piyasanın yönünü, güçlü sektörleri, öne çıkan hisseleri ve portföyümüzü görürsün. Bir dahaki gelişinde sen yokken ne olduğunu burada bulacaksın.'), E('p', 'sg-not', 'Son girişini yalnız kendi cihazın hatırlar, bize gelmez.'));
    else { k.append(E('p', 'sg-not', once(n))); if (['dallar', 'yon_gun_av', 'karne', 'gundem', 'liderler'].every(bitti)) { const Y = yeni(n), u = E('ul'), s = sirada(n); (Y.length ? Y : ['Sen yokken yeni veri gelmedi' + (s ? ', sıradaki güncelleme ' + s : '') + '.']).concat(listem(), olay(n), Y.length > 1 || (window.SG_LISTE && !window.SG_LISTE.durum().n) ? [] : ['Biliyor musun? ' + BILGI[Math.floor(n / 36e5) % BILGI.length]]).forEach((m) => u.append(E('li', '', m))); k.append(u); } }
    el.replaceChildren(k);
  });
  giris(); dash.draw('hosgeldin');
  document.addEventListener('visibilitychange', () => { if (document.hidden) { const k = oku(); if (k) yaz({...k, son: Date.now()}); } else { giris(); dash.draw('hosgeldin'); } });
})();
