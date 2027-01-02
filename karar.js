(async () => {
  const el = document.getElementById('karar_ic'), E = (t, c, m) => { const x = document.createElement(t); if (c) x.className = c; if (m != null) x.textContent = m; return x; };
  const bos = (m) => el.replaceChildren(E('p', 'sg-not', m)); el.style.minHeight = 0;
  let p, d; try { p = await window.SG_OKU('portfoy'); } catch (e) { return bos('Portföy şu an okunamıyor.'); }
  const K = p.satirlar.filter((r) => r.kod !== 'NAKIT'); if (!K.length) return bos('Portföy şu an tamamen nakitte, yönetilecek hisse yok.');
  try { d = await window.SG_OKU('karar'); } catch (e) { return bos('Sistemin kararı bir sonraki güncellemede burada olacak.'); }
  const R = Object.fromEntries(d.karar.map((r) => [r.kod, r])), SIRA = ['sat', 'parca', 'sur'], RENK = {sat: 'sg-kotu', parca: 'sg-krs', sur: 'sg-iyi'};
  const AY = 'Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık'.split(' '), gun = (s) => +s.slice(8) + ' ' + AY[s.slice(5, 7) - 1];
  const V = K.map((k) => R[k.kod] || {kod: k.kod}).sort((a, b) => (a.durum ? SIRA.indexOf(a.durum) : 9) - (b.durum ? SIRA.indexOf(b.durum) : 9)), say = (...a) => V.filter((r) => a.includes(r.durum)).length;
  const oz = [[say('sat'), 'hissede kalanını sat'], [say('parca'), 'hissede bir parça sat'], [say('sur'), 'hissede sür']].filter((x) => x[0]).map((x) => x.join(' ')), l = E('div', 'sg-kr2');
  const yz = (v, b = 1) => '%' + Math.abs(v).toLocaleString('tr-TR', {maximumFractionDigits: b});
  const cikis = (c) => 'Çıkış yeri: maliyetin ' + (Math.abs(c.m) < 0.05 ? 'kendisi' : yz(c.m) + (c.m < 0 ? ' altı' : ' üstü')) + (c.tur === '200' ? ' (200 günlük ortalaması)' : '') + ', bugünkü fiyatın ' + (c.f < 0.5 ? 'hemen altında.' : yz(c.f) + ' altında.');
  V.forEach((r) => {
    const x = E('div'), b = E('div', 'bas'); b.append(E('span', 'kod', r.kod)); x.append(b); l.append(x);
    if (!r.durum) return x.append(E('p', 'sg-not', 'Portföye yeni girdi. Karar sonraki güncellemede yazılır.'));
    b.append(E('span', 'krr ' + RENK[r.durum], r.baslik)); if (r.km != null) x.append(E('p', 'km ' + (r.km >= 0 ? 'sg-iyi' : 'sg-kotu'), 'Maliyete göre ' + yz(r.km) + (r.km >= 0 ? ' kârda' : ' zararda')));
    if (r.eski) x.append(E('p', 'sg-krs', 'Fiyatı okunamadı, karar ' + r.eski + ' tarihli.'));
    x.append(E('p', '', r.durum === 'sur' ? r.neden.split(/\.(?= |$)/)[0] + '.' : r.neden));
    if (r.cikis) x.append(E('p', '', r.yarim != null && r.cikis.m < -5 ? 'Çıkış yeri: maliyetin %5 altında yarısı, ' + yz(r.cikis.m) + ' altında kalanı. İlki bugünkü fiyatın ' + yz(r.yarim) + ' altında.' : cikis(r.cikis)));
    if (r.maliyet_not) x.append(E('p', 'sg-krs', r.maliyet_not));
    if (r.bilanco) x.append(E('p', 'sg-not', 'Bilançosu ' + gun(r.bilanco) + '.'));
  });
  const AL = [], a = d.alim; if (a) {
    AL.push(E('h3', 'sg-al', 'Piyasa yeni alıma uygun mu?'), E('p', 'krr2 ' + (a.uygun ? 'sg-iyi' : 'sg-kotu'), a.uygun ? 'Uygun' : 'Şimdilik uygun değil'), E('p', 'sg-gn', a.uygun ? 'Yükseliş onaylı ve geniş tabanlı.' : 'Uygun olana kadar yeni hisse alınmaz, eldekiler taşınır.'));
    if (a.sira && a.sira.length) { const t = E('details', 'sg-kd'), o = E('ol', 'kn'); t.append(E('summary', '', a.uygun ? 'Adaylar, en güçlüden başlayarak' : 'Uygun olunca bakılacaklar')); a.sira.forEach((s) => o.append(E('li', '', `${s[0]}, ${s[1]}` + (K.some((k) => k.kod === s[0]) ? ', portföyde' : '')))); t.append(o); AL.push(t); }
  }
  el.replaceChildren(E('p', 'sg-not', 'Son güncelleme: ' + d.zaman + '. Bugün ' + oz.join(', ') + '.'), ...AL, l, E('p', 'sg-not', 'Bizim portföyümüz için kuralların sonucudur, al ya da sat tavsiyesi değildir.'));
})();
