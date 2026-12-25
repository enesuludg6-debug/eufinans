(async () => {
  const el = document.getElementById('karar_ic'), E = (t, c, m) => { const x = document.createElement(t); if (c) x.className = c; if (m != null) x.textContent = m; return x; };
  const bos = (m) => el.replaceChildren(E('p', 'sg-not', m)); el.style.minHeight = 0;
  let p, d; try { p = await window.SG_OKU('portfoy'); } catch (e) { return bos('Portföy şu an okunamıyor.'); }
  const K = p.satirlar.filter((r) => r.kod !== 'NAKIT'); if (!K.length) return bos('Portföy şu an tamamen nakitte, yönetilecek hisse yok.');
  try { d = await window.SG_OKU('karar'); } catch (e) { return bos('Sistemin kararı bir sonraki güncellemede burada olacak.'); }
  const R = Object.fromEntries(d.karar.map((r) => [r.kod, r])), SIRA = ['sat', 'parca', 'sur'], RENK = {sat: 'sg-kotu', parca: 'sg-krs', sur: 'sg-iyi'};
  const PY = {YUK: 'yükseliş onaylı', BASKI: 'yükseliş baskı altında, yeni alımda yavaş', GECIS: 'yükselişe geçebilir, henüz onaylı değil', DUZ: 'düzeltme, yeni alım yapılmaz', AYI: 'ayı piyasası, yeni alım yapılmaz', AYI_TEPKI: 'ayı piyasası, yeni alım yapılmaz'};
  const AY = 'Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık'.split(' '), gun = (s) => +s.slice(8) + ' ' + AY[s.slice(5, 7) - 1];
  const V = K.map((k) => R[k.kod] || {kod: k.kod}).sort((a, b) => (a.durum ? SIRA.indexOf(a.durum) : 9) - (b.durum ? SIRA.indexOf(b.durum) : 9)), say = (...a) => V.filter((r) => a.includes(r.durum)).length;
  const oz = [[say('sat'), 'hissede kalanını sat'], [say('parca'), 'hissede bir parça sat'], [say('sur'), 'hissede sür']].filter((x) => x[0]).map((x) => x.join(' ')), l = E('div', 'sg-kr2');
  V.forEach((r) => {
    const x = E('div'), b = E('div', 'bas'); b.append(E('span', 'kod', r.kod)); x.append(b); l.append(x);
    if (!r.durum) return x.append(E('p', 'sg-not', 'Portföye yeni girdi. Karar sonraki güncellemede yazılır.'));
    b.append(E('span', 'krr ' + RENK[r.durum], r.baslik)); x.append(E('p', '', r.neden));
    if (r.sonra) x.append(E('p', '', r.sonra));
    const O = r.olcu || [], di = O.filter((o) => o[2] === 'dikkat');
    if (O.length) {
      const dt = E('details', 'sg-kd'), HAL = {iyi: ['Olumlu', 'sg-iyi'], dikkat: ['Dikkat', 'sg-krs'], notr: ['Nötr', 'sg-not']};
      dt.append(E('summary', '', O.length + ' ölçüye bakıldı: ' + O.filter((o) => o[2] === 'iyi').length + ' olumlu, ' + di.length + ' dikkat'));
      ['Sektörü doğru mu?', 'Hisse güçlü mü?', 'Alınan yer', 'Sürerken'].forEach((ad, i) => { const g = O.filter((o) => o[3] === i + 1); if (!g.length) return; dt.append(E('b', 'adm', ad)); const u = E('dl'); g.forEach((o) => { const s = E('div'), t = E('dt', '', o[0]); t.append(E('span', HAL[o[2]][1], HAL[o[2]][0])); s.append(t, E('dd', '', o[1])); u.append(s); }); dt.append(u); });
      x.append(dt);
    }
    if (r.bilanco) x.append(E('p', 'sg-not', 'Bilançosu ' + gun(r.bilanco) + '. Fiyat gece sert oynayabilir.'));
  });
  el.replaceChildren(E('p', 'sg-not', 'Son güncelleme: ' + d.zaman + '. ' + (PY[d.piyasa] ? 'Piyasa: ' + PY[d.piyasa] + '. ' : '') + 'Bugün ' + oz.join(', ') + '. Yalnız bizim portföyümüz için kuralların sonucudur, al ya da sat tavsiyesi değildir.'), l);
})();
