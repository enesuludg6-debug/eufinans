window.SG_COZ = (() => { const K = new WeakMap(); return (l) => { if (!l || !l.map) return l; if (!K.has(l)) K.set(l, l.map((r) => { const y = {...r}; for (const k of ['cizgi', 'soru', 'gruplar']) if (typeof y[k] === 'string' && y[k]) y[k] = JSON.parse(y[k]); return y; })); return K.get(l); }; })();
/*PUAN*/
window.SG_PUAN = (l, t) => { const m = new Map(), L = new Map(l.map((r) => [r.kod, r])); l.forEach((r) => { if (r.kod && (r.lider || r.dlider)) m.set(r.kod, {l: r}); }); t.forEach((r) => { if (r.kod) m.set(r.kod, {l: L.get(r.kod), t: r}); });
  return [...m].map(([kod, h]) => { const r = h.l || {}, q = h.t, S = (q && q.soru) || {}, g = r.guc || (q && q.guc) || 0, kir = !!q && q.durum === 'kirdi', taban = kir || !!(q && q.ort), kar = !!(r.buyuyor || (q && q.buyuyor)), gust = !!(r.gust || S.grup), hacim = !!S.hacim, puan = 2 * kar + 2 * (g >= 90) + gust + taban + hacim, boy = +!!(!h.l || r.orta || r.kucuk);
    return {kod, ad: r.ad || q.ad, puan, g, kar, gust, taban, kir, hacim, lider: !!(r.lider || r.dlider), alt: r.alt200 === 1, grup: puan >= 5 ? 0 : taban ? 1 : 2, boy, r, q}; }).filter((x) => x.puan >= 4).sort((a, b) => a.grup - b.grup || b.puan - a.puan || a.boy - b.boy || b.taban - a.taban || b.kar - a.kar || b.g - a.g); };
/*PUAN SONU*/
/*NOT*/
window.SG_NOTLAR = (() => { let K = null; return (l, dal) => { if (K && K.l === l && K.dal === dal) return K.m; const m = new Map(), D = new Map(dal.map((r) => [r.id, r])), G = dal.filter((r) => (r.tur === 'Alt dal' || r.tur === 'Tema') && r.a3 != null && r.a6 != null), yer = (k) => new Map([...G].sort((a, b) => a[k] - b[k]).map((r, i) => [r.id, i])), y3 = yer('a3'), y6 = yer('a6'), A = new Map([...G].sort((a, b) => y3.get(b.id) + y6.get(b.id) - y3.get(a.id) - y6.get(a.id)).map((r, i) => [r.id, (i + 1) / G.length])), tem = {};
  Object.entries(window.SG_TEMA || {}).forEach(([k, h]) => h.forEach((t) => (tem[t] = tem[t] || []).push('t:' + k)));
  const H = l.filter((r) => r.kod && ['a1', 'a3', 'a6', 'y1'].every((k) => r[k] != null && r[k] > -100)).map((r) => { const g = [r.a1, r.a3, r.a6, r.y1].map((x) => 1 + x / 100), h = [g[0], g[1] / g[0], g[2] / g[1], g[3] / g[2]].map(Math.log); return {r, geri: Math.min(1, ...g), op: Math.sqrt((h[0] ** 2 + h[1] ** 2 / 2 + h[2] ** 2 / 3 + h[3] ** 2 / 6) / 12)}; });
  [...H].sort((a, b) => a.op - b.op).forEach((h, i) => { h.os = (i + 1) / H.length; }); [...H].sort((a, b) => (a.r.guc || 0) - (b.r.guc || 0)).forEach((h, i, q) => { h.gs = i && (q[i - 1].r.guc || 0) === (h.r.guc || 0) ? q[i - 1].gs : (i + 1) / q.length; }); const kis = (x) => Math.max(0, Math.min(1, x));
  H.forEach(({r, geri, os, gs}) => { const dl = r.dal || r.kdal, al = ['d:' + dl].concat(tem[r.kod] || []).filter((x) => A.has(x)).map((x) => A.get(x)), alan = al.length ? Math.min(...al) : null, x = {oynak: os > .8, alan, sektor: (D.get('d:' + dl) || {}).ust || null}; if (r.guc != null && r.alt200 != null) { x.p = {guc: 30 * gs, trend: r.alt200 ? 0 : 25, geri: 15 * kis((geri - .6) / .4), alan: 15 * (alan == null ? .5 : 1 - alan), sakin: 15 * kis((1 - os) / .5)}; x.not = Math.round(Object.values(x.p).reduce((a, b) => a + b, 0)); } m.set(r.kod, x); });
  K = {l, dal, m}; return m; }; })();
window.SG_NOTAD = (n) => (n >= 80 ? 'çok güçlü' : n >= 60 ? 'güçlü' : n >= 40 ? 'orta' : n >= 20 ? 'zayıf' : 'çok zayıf');
/*NOT SONU*/
(() => {
  const st = {e: 'S&P 500'}, ZOR = ['error', 'declined', 'missing'];
  const k = () => 'av';
  const nf = new Intl.NumberFormat('tr-TR', {maximumFractionDigits: 1}), yz = (x) => '%' + nf.format(Math.abs(x));
  const gunf = (s) => new Intl.DateTimeFormat('tr-TR', {day: 'numeric', month: 'long', timeZone: 'UTC'}).format(new Date(s));
  const kisa = (d) => new Intl.DateTimeFormat('tr-TR', {day: 'numeric', month: 'short', timeZone: 'UTC'}).format(d);
  const AD = {YUK: 'Yükseliş onaylı', BASKI: 'Yükseliş baskı altında', GECIS: 'Yükselişe geçebilir', DUZ: 'Düzeltme', AYI: 'Ayı piyasası', AYI_TEPKI: 'Ayı piyasası'};
  const RENK = {YUK: 'var(--color-ok)', BASKI: 'var(--color-warn)', GECIS: dash.colors[0], DUZ: 'var(--color-bad)', AYI: 'var(--color-bad)', AYI_TEPKI: 'var(--color-bad)'};
  const alt = (r) => ({
    YUK: 'Endeks 50 günlük ortalamasının üstünde, kurumsal satış az.',
    BASKI: 'Yükseliş sürüyor ama satışlar artıyor ya da 50 günlük ortalama kırıldı.',
    GECIS: 'Dönüş sinyali geldi, düzeltme henüz bitmiş sayılmaz.',
    DUZ: r.deneme_gunu ? 'Yükseliş denemesinin ' + r.deneme_gunu + '. günü. Dönüş sinyali yok.' : 'Yeni dip yapıyor, yükseliş denemesi başlamadı.',
    AYI: 'Zirveden en az %20 düştü. Dönüş sinyali yok.',
    AYI_TEPKI: 'Tepki yükselişi var ama ayı piyasası bitmedi.'}[r.durum]);
  const yon = (x) => (x >= 0 ? 'üstünde' : 'altında');
  const sonra = (r) => ({
    YUK: 'İki gün üst üste 50 günlük ortalamanın altında kapanırsa ya da satış günü 5 olursa baskı altında yazar.',
    BASKI: 'Satış günü 3 ya da altına inip endeks 3 gün ortalamanın üstünde kalırsa yükseliş yeniden onaylanır. Düşüş derinleşirse düzeltmeye döner.',
    GECIS: '50 günlük ortalamanın üstünde 3 gün üst üste kapanırsa yükseliş onaylanır. Son dibin altında kapanırsa düzeltmeye döner.',
    DUZ: 'Denemenin en erken 4. gününde, artan hacimle en az %1,25 yükseliş gelirse dönüş sinyali sayılır. Yeni dip gelirse sayım baştan başlar.',
    AYI: 'Dört şart birlikte gelmeden ayı bitti yazmaz: dipten %20 yükseliş, 200 günlük ortalamanın üstünde 10 gün, 50 günlüğün 200 günlüğü geçmesi ve 200 günlüğün yükselmesi.',
    AYI_TEPKI: 'Dört şart birlikte gelmeden ayı bitti yazmaz: dipten %20 yükseliş, 200 günlük ortalamanın üstünde 10 gün, 50 günlüğün 200 günlüğü geçmesi ve 200 günlüğün yükselmesi.'}[r.durum]);
  const satir = (e) => { const o = dash.data('yon_ozet_' + k()); return {st: o.status, r: o.status === 'ok' ? o.data.find((x) => x.endeks === e) : null}; };
  const el_ = (t, c, m) => { const x = document.createElement(t); if (c) x.className = c; if (m != null) x.textContent = m; return x; };
  const bekle = (el, s) => el.replaceChildren(el_('p', 'sg-not', s === 'error' ? 'Endeks fiyatları hiçbir kaynaktan yüklenemedi.' : s === 'loading' ? 'Yükleniyor' : ''));
  document.querySelectorAll('.sg-r0').forEach((x) => { x.style.background = dash.colors[0]; });
  dash.draw('yon_genel', (el) => {
    const {st: s, r} = satir('Genel'); if (!r) return bekle(el, s);
    const h = el_('div', 'sg-yonad', AD[r.durum]); h.style.color = RENK[r.durum]; h.dataset.source = 'yon_ozet_' + k(); h.dataset.field = 'durum'; h.dataset.where = 'endeks=Genel';
    el.replaceChildren(h, el_('p', 'sg-lead', alt(r)), el_('p', 'sg-not', sonra(r)), el_('p', 'sg-not', gunf(r.tarih) + ' kapanışı. S&P 500 ile Nasdaq 100\'den zayıf olanın durumu yazılır.'));
  });
  dash.draw('yon_kart', (el) => {
    const s = satir('S&P 500'); if (!s.r) return bekle(el, s.st);
    el.replaceChildren(...['S&P 500', 'Nasdaq 100', 'Dow Jones'].map((e) => {
      const r = satir(e).r, b = el_('button', 'sg-kart sg-yonk'); b.type = 'button'; b.setAttribute('aria-pressed', String(st.e === e));
      b.onclick = () => { st.e = e; dash.draw('yon_kart'); dash.draw('yon_grafik'); };
      const a = el_('div', 'v', AD[r.durum]); a.style.color = RENK[r.durum];
      const sin = r.donus_sinyali && (r.durum === 'GECIS' || r.durum === 'AYI_TEPKI'), dl = el_('div', 'sg-olcu'), ek = (ad, alan, m) => { const x = el_('div'), v = el_('b', '', m); v.dataset.source = 'yon_ozet_' + k(); v.dataset.field = alan; v.dataset.where = 'endeks=' + encodeURIComponent(e); x.append(el_('span', '', ad), v); dl.append(x); };
      ek('Zirveden', 'zirveden', (r.zirveden < 0 ? '−' : '') + yz(r.zirveden)); ek('50 günlük ortalamanın', 'fark50', yz(r.fark50) + ' ' + yon(r.fark50)); ek('200 günlük ortalamanın', 'fark200', yz(r.fark200) + ' ' + yon(r.fark200)); ek(sin ? 'Sinyalden beri satış günü' : 'Satış günü (25 günde)', 'satis_gunu', String(r.satis_gunu));
      if (sin) ek('Dönüş sinyali', 'donus_sinyali', gunf(r.donus_sinyali));
      if (r.ayi_siniri != null) ek('Ayı sınırına kalan düşüş', 'ayi_siniri', yz(r.ayi_siniri)); else ek('Dipten yükseliş', 'dipten', yz(r.dipten));
      b.append(el_('div', 'k', e), a, el_('div', 'd', alt(r)), dl); return b;
    }));
  });
  dash.draw('yon_grafik', (el) => {
    const o = dash.data('yon_gun_' + k()); el.dataset.source = 'yon_gun_' + k(); if (o.status !== 'ok') return bekle(el, o.status);
    const p = o.data.filter((r) => r.endeks === st.e).map((r) => ({...r, d: new Date(r.tarih)})), H = 340, w = Math.max(280, el.clientWidth), m = {t: 30, r: 10, b: 28, l: 44};
    el.replaceChildren(); const s = d3.select(el).append('svg').attr('width', w).attr('height', H).attr('role', 'img').attr('aria-label', st.e + ' son bir yıl, piyasa durumuna göre renkli');
    const x = d3.scaleUtc(d3.extent(p, (r) => r.d), [m.l, w - m.r]), y = d3.scaleLinear(d3.extent(p.flatMap((r) => [r.kapanis, r.ort50, r.ort200].filter((v) => v != null))), [H - m.b, m.t]).nice();
    let i = 0; while (i < p.length) { let j = i; while (j + 1 < p.length && p[j + 1].durum === p[i].durum) j++; const x1 = x(p[Math.min(j + 1, p.length - 1)].d); s.append('rect').attr('x', x(p[i].d)).attr('width', Math.max(1, x1 - x(p[i].d))).attr('y', m.t).attr('height', H - m.b - m.t).style('fill', RENK[p[i].durum]).style('opacity', p[i].durum.startsWith('AYI') ? 0.34 : 0.15); i = j + 1; }
    y.ticks(5).forEach((v) => { s.append('line').attr('x1', m.l).attr('x2', w - m.r).attr('y1', y(v)).attr('y2', y(v)).style('stroke', 'var(--cds-chart-grid)'); s.append('text').attr('x', m.l - 6).attr('y', y(v) + 4).attr('text-anchor', 'end').text(nf.format(v)); });
    x.ticks(w < 520 ? 4 : 8).forEach((v) => { if (x(v) > m.l + 14 && x(v) < w - 24) s.append('text').attr('x', x(v)).attr('y', H - 8).attr('text-anchor', 'middle').text(kisa(v)); });
    const c = (a, stil) => { const q = s.append('path').attr('d', d3.line((r) => x(r.d), (r) => y(r[a])).defined((r) => r[a] != null)(p)).style('fill', 'none'); Object.entries(stil).forEach(([n, v]) => q.style(n, v)); };
    c('ort200', {stroke: 'var(--color-fg-muted)', 'stroke-width': 1.5, 'stroke-dasharray': '2 3'}); c('ort50', {stroke: 'var(--color-fg-muted)', 'stroke-width': 1.5}); c('kapanis', {stroke: 'var(--color-fg)', 'stroke-width': 2});
    s.append('text').attr('class', 'g').attr('x', m.l).attr('y', 16).text(st.e + ' fonu, $');
    const t = el_('div', 'sg-tip'); t.hidden = true; el.append(t);
    const cz = s.append('line').attr('y1', m.t).attr('y2', H - m.b).style('stroke', 'var(--cds-chart-axis)').style('display', 'none');
    s.append('rect').attr('x', m.l).attr('y', m.t).attr('width', w - m.l - m.r).attr('height', H - m.t - m.b).style('fill', 'transparent').on('pointermove pointerdown', (e) => {
      const r = p[d3.bisector((q) => q.d).center(p, x.invert(d3.pointer(e)[0]))]; cz.style('display', null).attr('x1', x(r.d)).attr('x2', x(r.d));
      t.replaceChildren(el_('b', '', gunf(r.tarih)), el_('div', '', AD[r.durum] + (r.durum === 'AYI_TEPKI' ? ', tepki yükselişi' : '')), el_('div', '', 'Kapanış: ' + nf.format(r.kapanis) + ' $'), el_('div', '', 'Satış günü: ' + r.satis_gunu)); t.hidden = false;
      const b = el.getBoundingClientRect(); t.style.left = Math.max(0, Math.min(e.clientX - b.left + 14, el.clientWidth - t.offsetWidth)) + 'px'; t.style.top = '34px';
    }).on('pointerleave', () => { t.hidden = true; cz.style('display', 'none'); });
  });
  dash.draw('yon_kaynak', (el) => { el.textContent = 'Kaynak: finviz.com ve Alpha Vantage. Son kapanmış günü gösterir, günde iki kez kaydedilir.'; });
})();

(() => {
  const st = {d: 'a1', acik: null, dal: null, tum: false, ara: ''}, ZOR = ['error', 'declined', 'missing'], AD = {g1: 'Son 1 gün', h1: 'Son 1 hafta', a1: 'Son 1 ay', a3: 'Son 3 ay', a6: 'Son 6 ay', y1: 'Son 1 yıl'};
  const kay = () => 'dal_ana';
  const nf = new Intl.NumberFormat('tr-TR', {minimumFractionDigits: 1, maximumFractionDigits: 1});
  const nf2 = new Intl.NumberFormat('tr-TR', {maximumFractionDigits: 2}), yz = (x) => { if (x == null) return '—'; if (Math.abs(x) < 0.05 + 1e-9 && Math.round(x * 100)) return (x > 0 ? '+' : '−') + '%' + nf2.format(Math.abs(x)); const v = Math.round(x * 10) / 10; return (v > 0 ? '+' : v < 0 ? '−' : '') + '%' + nf.format(Math.abs(v)); };
  const E = (t, c, m) => { const x = document.createElement(t); if (c) x.className = c; if (m != null) x.textContent = m; return x; };
  document.querySelectorAll('.sg [data-donem]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.donem === st.d)); b.addEventListener('click', () => { st.d = b.dataset.donem; document.querySelectorAll('.sg [data-donem]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); dash.draw('sek_liste'); dash.draw('sek_baslik'); }); });
  dash.draw('sek_baslik', (el) => { el.textContent = AD[st.d] + ', en iyiden en kötüye' + (st.ara ? '. Aramayı silince sektörler geri gelir.' : '.'); const k = dash.data('dallar'), r = kay() === 'dal_ana' && k.status === 'ok' && k.data.find((x) => x.ing === 'SPY'); if (r && r.zaman) { const z = E('span', '', r.zaman); z.dataset.source = 'dallar'; z.dataset.field = 'zaman'; z.dataset.where = 'ing=SPY'; el.append(' Son güncelleme: ', z); } });
  const kucuk = (s) => s.toLocaleLowerCase('tr'), HIS = window.SG_HISSE || {}, TEM = window.SG_TEMA || {}, FON = window.SG_FON || {}, ADL = {};
  Object.values(HIS).forEach((l) => l.forEach(([t, a]) => { ADL[t] = a; }));
  const his = (r) => (r.tur === 'Alt dal' ? HIS[r.id.slice(2)] || [] : r.tur === 'Tema' ? (TEM[r.kod] || []).map((t) => [t, ADL[t] || '']) : []);
  const ara = document.querySelector('.sg [data-sekara]'); ara.addEventListener('input', () => { st.ara = kucuk(ara.value.trim()); dash.draw('sek_liste'); dash.draw('sek_baslik'); });
  const bul = (r) => { const q = st.ara, k = q.toUpperCase().replace(/İ/g, 'I'), h = his(r), tam = h.filter(([t]) => t === k); if (tam.length) return {r, puan: 3, h: tam};
    if (r.tur === 'Tema' && r.kod === k) return {r, puan: 3, h: []}; if (r.tur === 'Alt dal' && FON[k] === r.id.slice(2)) return {r, puan: 3, h: []}; if (kucuk(r.ad).includes(q)) return {r, puan: 2, h: []}; if (q.length < 2) return null;
    const y = h.filter(([t, a]) => t.startsWith(k) || kucuk(a).split(' ').some((w) => w.startsWith(q)) || (a && a.toLowerCase().startsWith(q))); return y.length ? {r, puan: 1, h: y} : null; };
  const ETIKET = {saglam: 'Sağlam', guclen: 'Güçleniyor', yorul: 'Yoruluyor'}, gidis = (r) => { const o = dash.data('liderler'); return o.status === 'ok' ? o.data.find((x) => x.sektor === r.id.slice(2) && x.onde != null) : null; };
  const liste = (satirlar, ayar) => {
    const l = [...satirlar].sort((a, b) => (b[st.d] ?? -1e9) - (a[st.d] ?? -1e9)), v = l.map((r) => r[st.d] ?? 0), en = Math.min(0, ...v), ust = Math.max(0, ...v), g = ust - en || 1, kap = E('div', 'sg-lst');
    l.slice(0, ayar.en || l.length).forEach((r) => {
      const ac = ayar.ac && ayar.ac(r), x = E(ac ? 'button' : 'div', 'sg-str' + (r.tur === 'Endeks' ? ' endeks' : '') + (r.vurgu ? ' vurgu' : '')), n = r[st.d], ad = E('span', 'ad', r.ad), yol = E('span', 'yol'), c = E('i'), s = E('b', '', yz(n));
      if (r.tur === 'Tema') ad.append(E('small', '', r.kod));
      const gd = r.tur === 'Sektör' && gidis(r); if (gd && gd.etiket) ad.append(' ', E('small', 'et ' + gd.etiket, ETIKET[gd.etiket]));
      if (r.tur === 'Hisse') { const k = E('small', r.guc >= 80 ? 'guclu' : '', 'Güç '), q = E('span', '', r.guc == null ? '—' : String(r.guc)); if (r.guc != null) { q.dataset.source = 'dal_hisse_guc'; q.dataset.field = 'guc'; q.dataset.where = 'hisse=' + r.kod; } k.append(q); ad.append(k); }
      const not = r.not || (r.tur === 'Sektör' ? r.ozet : ac && ac.acik ? '' : his(r).slice(0, 4).map((q) => q[0]).join(', ')); if (not) ad.append(E('em', '', not));
      c.style.left = (100 * (Math.min(0, n ?? 0) - en)) / g + '%'; c.style.width = (100 * Math.abs(n ?? 0)) / g + '%'; if (r.tur !== 'Endeks') c.className = n < 0 ? 'eksi' : 'arti'; yol.append(c);
      if (n != null) { s.dataset.source = ayar.kaynak; s.dataset.field = st.d; s.dataset.where = ayar.alan ? 'kod=' + r.kod : r.tur === 'Hisse' ? 'hisse=' + r.kod : 'id=' + encodeURIComponent(r.id); } x.append(ad, yol, s); kap.append(x);
      if (ac) { x.type = 'button'; x.setAttribute('aria-expanded', String(ac.acik)); x.dataset.sek = r.id;
        x.onclick = () => { ac.bas(); dash.draw('sek_liste'); const y = [...document.querySelectorAll('.sg [data-sek]')].find((q) => q.dataset.sek === r.id); if (y) { y.focus({preventScroll: true}); y.scrollIntoView({block: 'nearest'}); } };
        if (ac.acik) kap.append(ac.cocuk()); }
    });
    return kap;
  };
  const duz = (a) => (a || '').trim().toLowerCase().replace(/(^|[\s-])([a-z])/g, (x, b, c) => b + c.toUpperCase());
  const hisseler = (r, aranan, end) => {
    const k = E('div', 'sg-ic his'), d = dash.data('dal_hisse_guc'); k.append(E('h3', '', 'Hisseler. Güç 1-99: 80 ve üstü güçlü'));
    if (d.status !== 'ok') { k.append(E('p', 'sg-not', d.status === 'loading' ? 'Yükleniyor' : 'Hisse verisi şu an okunamıyor.')); return k; }
    const m = {}; d.data.forEach((q) => { m[q.hisse] = q; });
    const l = his(r).filter(([t]) => m[t.replace('-', '')]).map(([t, a]) => ({...m[t.replace('-', '')], id: 'h:' + t, tur: 'Hisse', ad: t, kod: t.replace('-', ''), not: a || duz(m[t.replace('-', '')].ad), vurgu: aranan && aranan.includes(t)})), EN = 10, hep = st.tum || !!aranan;
    l.sort((a, b) => (b[st.d] ?? -1e9) - (a[st.d] ?? -1e9));
    const spy = m.SPY, gor = hep ? l : l.slice(0, EN); if (spy) gor.push({...spy, id: 'h:SPY', tur: 'Endeks', ad: 'S&P 500', kod: 'SPY'});
    k.append(liste(gor, {kaynak: 'dal_hisse_guc'}));
    if (l.length > EN && !hep) { const b = E('button', 'sg-hep', 'Hepsini göster (' + l.length + ')'); b.type = 'button'; b.onclick = () => { st.tum = true; dash.draw('sek_liste'); }; k.append(b); }
    return k;
  };
  const enIyi = (s) => {
    const o = dash.data('liderler'), sk = s.id.slice(2), altmi = s.tur === 'Alt dal', LA = altmi ? 'dlider' : 'lider', b = E('h3', '', 'En iyi 5 hisse, ' + AD[st.d].toLocaleLowerCase('tr')); if (o.status !== 'ok') return [b, E('p', 'sg-not', o.status === 'loading' ? 'Yükleniyor' : 'Hisse listesi şu an okunamıyor.')];
    const h = o.data.filter((r) => r.kod && !r.kucuk && (altmi ? r.dal : r.sektor) === sk), l = h.filter((r) => !r.orta), m = h.filter((r) => r.orta); if (altmi && !h.length) return [E('p', 'sg-not', 'Bu alt sektörde 2 milyar doların üstünde şirket yok.')];
    const eni = (q, n) => q.filter((r) => r[st.d] != null).sort((x, y) => y[st.d] - x[st.d]).slice(0, n), lidi = (q) => q.filter((r) => r[LA]).sort((x, y) => x[LA] - y[LA]), en = eni(l, 5), lid = lidi(l), enO = eni(m, 3), lidO = lidi(m);
    const say = (r, f) => { const x = E('b', r[f] < 0 ? 'eksi' : 'arti', yz(r[f])); x.dataset.source = 'liderler'; x.dataset.field = f; x.dataset.where = 'kod=' + r.kod; return x; };
    const tablo = (q) => { const t = E('div', 'sg-lid'), u = E('div', 'bas'); u.append(E('span', '', ''), E('span', '', '1 ay'), E('span', '', '3 ay'), E('span', '', '6 ay')); t.append(u);
      q.forEach((r) => { const x = E('div'), a = E('span', 'ad', r.kod); a.append(E('em', '', r.ad)); if (r.lp != null) a.append(E('em', 'buyu', 'Puan ' + r.lp + ', kâr ' + [r.buyuyor, r.yil, r.roe].filter(Boolean).length + '/3')); x.append(a, say(r, 'a1'), say(r, 'a3'), say(r, 'a6')); t.append(x); }); return t; };
    const satirlar = (q) => liste(q.map((r) => ({...r, id: 'l:' + r.kod, tur: 'Şirket', ad: r.kod, not: r.ad})), {kaynak: 'liderler', alan: 'kod'});
    if (altmi && en.length < 5) b.textContent = 'Büyük şirketleri, ' + AD[st.d].toLocaleLowerCase('tr'); const ks = [];
    if (l.length) ks.push(b, satirlar(en), E('h3', '', 'Lider adayları'),
      E('p', 'sg-not', lid.length ? 'Son 1, 3 ve 6 ayın üçünde de hem ' + (altmi ? 'alt sektörünü' : 'sektörünü') + ' hem S&P 500\'ü geçenler. Puanın %65\'i getiri, %35\'i kâr. Kâr 3/3: son çeyreği, yıllık büyümesi ve özkaynak kârlılığı güçlü. Yükseleceği anlamına gelmez.' : 'Şu an son 1, 3 ve 6 ayın üçünde de ' + (altmi ? 'alt sektörünü' : 'sektörünü') + ' ve S&P 500\'ü geçen büyük şirket yok.'), ...(lid.length ? [tablo(lid)] : []));
    else ks.push(E('p', 'sg-not', 'Bu alt sektörde 10 milyar doların üstünde şirket yok.'));
    if (enO.length) ks.push(E('h3', '', 'Orta boy şirketleri, ' + AD[st.d].toLocaleLowerCase('tr')), E('p', 'sg-not', 'Piyasa değeri 2-10 milyar dolar. Daha sert oynadıkları için ayrı sıralanır.'), satirlar(enO), ...(lidO.length ? [E('h3', '', 'Orta boy lider adayları'), tablo(lidO)] : []));
    return ks;
  };
  const altIc = (r, aranan, end) => { if (r.tur === 'Tema') return hisseler(r, aranan, end); const k = E('div', 'sg-ic his'); k.append(...enIyi(r)); if (!window.SG_UYE && his(r).length) k.append(...hisseler(r, aranan, end).childNodes); return k; };
  const dalAc = (end, aranan) => (r) => (r.tur === 'Alt dal' || (r.tur === 'Tema' && his(r).length && !window.SG_UYE) ? {acik: st.dal === r.id, bas: () => { st.dal = st.dal === r.id ? null : r.id; st.tum = false; }, cocuk: () => altIc(r, aranan && aranan(r), end)} : null);
  const altNot = (r) => { const o = dash.data('liderler'); if (o.status !== 'ok') return ''; const l = o.data.filter((x) => x.kod && !x.kucuk && x.dal === r.id.slice(2)), k = (or) => l.filter((x) => x.dlider && !!x.orta === or).sort((x, y) => x.dlider - y.dlider).map((x) => x.kod).join(', '), a = k(false), m = k(true); return a || m ? [a && 'Lider adayları: ' + a, m && 'Orta boy: ' + m].filter(Boolean).join('. ') : l.length ? 'Şu an lider adayı yok' : '2 milyar $ üstü şirket yok'; };
  dash.draw('sek_liste', (el) => {
    const i = kay(), d = dash.data(i); if (d.status !== 'ok') return el.replaceChildren(E('p', 'sg-not', d.status === 'loading' ? 'Yükleniyor' : 'Sektör verisi yüklenemedi.'));
    const end = d.data.filter((r) => r.tur === 'Endeks');
    if (st.ara) { let b = d.data.filter((r) => r.tur === 'Alt dal' || r.tur === 'Tema').map(bul).filter(Boolean); if (b.some((x) => x.puan === 3)) b = b.filter((x) => x.puan === 3);
      const tek = b.filter((x) => x.r.tur === 'Alt dal' && x.h.length); if (st.son !== st.ara) { st.dal = tek.length === 1 ? tek[0].r.id : b.length === 1 ? b[0].r.id : null; } st.son = st.ara;
      if (!b.length) return el.replaceChildren(E('p', 'sg-not', d.data.some((r) => r.tur === 'Alt dal') ? 'Bulunamadı. Aramada 1013 hisse, bütün alt dallar ve temalar var.' : 'Alt dal tablosu şu an okunamıyor, hisse araması da çalışmıyor. Biraz sonra yenile.'));
      return el.replaceChildren(liste([...end, ...b.map((x) => ({...x.r, not: x.r.ust + (x.r.tur === 'Tema' ? ', tema' : '') + (x.h.length ? ': ' + x.h.slice(0, 4).map(([t, a]) => t + ' ' + a).join(', ') : '')}))], {kaynak: i, ac: dalAc(end, (r) => { const x = b.find((y) => y.r.id === r.id); return x && x.h.length ? x.h.map(([t]) => t) : null; })})); }
    const ic = (s) => {
      const k = E('div', 'sg-ic'), alt = d.data.filter((r) => r.tur === 'Alt dal' && r.ust === s.ust), tema = d.data.filter((r) => r.tur === 'Tema' && r.ust === s.ust);
      const gd = gidis(s); if (gd) k.append(E('p', 'sg-gd', (gd.etiket ? ETIKET[gd.etiket] + '. ' : '') + 'S&P 500\'ü geçen hisse oranı son 3 ayda %' + gd.gen3 + ', son 1 ayda %' + gd.gen1 + '. 6 ayın üç diliminden ' + gd.onde + ' tanesinde endeksin önünde.'));
      const no = [...alt].sort((x, y) => (y[st.d] ?? -1e9) - (x[st.d] ?? -1e9));
      if (alt.length) k.append(E('h3', '', 'Alt sektörler (' + alt.length + '), en iyiden en kötüye'), E('p', 'sg-not', 'Bas, en iyi hisseleri ve lider adayları açılsın.'), liste([...end, ...no.map((r, q) => ({...r, ad: (q + 1) + '. ' + r.ad, not: altNot(r)}))], {kaynak: i, ac: dalAc(end)}));
      if (tema.length) k.append(E('h3', '', 'Temalar'), liste([...end, ...tema], {kaynak: i, ac: dalAc(end)}));
      k.append(E('h3', 'sg-tum', 'Sektörün tamamı'), ...enIyi(s));
      if (!alt.length) k.append(E('p', 'sg-not', 'Alt dal tablosu şu an okunamıyor.'));
      return k;
    };
    el.replaceChildren(liste([...end, ...d.data.filter((r) => r.tur === 'Sektör')], {kaynak: i, ac: (s) => (s.tur !== 'Sektör' ? null : {acik: st.acik === s.ust, bas: () => { st.acik = st.acik === s.ust ? null : s.ust; st.dal = null; }, cocuk: () => ic(s)})}));
  });
  dash.draw('harita', (el) => {
    const i = 'dal_ana', o = dash.data(i); el.dataset.source = i;
    if (o.status !== 'ok') return el.replaceChildren(E('p', 'sg-not', o.status === 'loading' ? 'Yükleniyor' : 'Harita verisi yüklenemedi.'));
    const sp = o.data.find((r) => r.id === 'e:SPY'), yuv = (v) => Math.round(v * 100) / 100, du = (a, b) => (b >= 0 ? (a >= 0 ? 'Lider' : 'Zayıflıyor') : a >= 0 ? 'Güçleniyor' : 'Geride');
    const l = o.data.filter((r) => r.tur !== 'Endeks' && r.a1 != null && r.a3 != null).map((r) => { const a1 = yuv(r.a1 - sp.a1), a3 = yuv(r.a3 - sp.a3); return {id: r.id, tur: r.tur, ust: r.ust, ad: r.ad, a1, a3, durum: du(a1, a3)}; });
    const w = Math.max(280, el.clientWidth), H = w < 560 ? 760 : 700, m = {t: 14, r: 10, b: 40, l: 38}, RENK = {Lider: 'var(--color-ok)', 'Güçleniyor': dash.colors[0], 'Zayıflıyor': 'var(--color-warn)', Geride: 'var(--color-bad)'};
    const im = (x) => (x > 0 ? '+' : x < 0 ? '−' : '') + nf.format(Math.abs(x)), ek = (v) => (v > 0 ? '+' + v : String(v).replace('-', '−'));
    el.replaceChildren(); const s = d3.select(el).append('svg').attr('width', w).attr('height', H).attr('role', 'img').attr('aria-label', 'Son 3 ay ve son 1 ayda S&P 500\'e göre güç haritası, ' + l.length + ' nokta');
    const t = E('div', 'sg-tip'); t.hidden = true; t.style.pointerEvents = 'none'; el.append(t);
    const olc = (k, a, b) => { const u = d3.extent([...l.map((r) => r[k]), 0]); return d3.scaleSymlog().constant(7).domain([u[0] * 1.15 - 1, u[1] * 1.15 + 1]).range([a, b]); }, x = olc('a3', m.l, w - m.r), y = olc('a1', H - m.b, m.t), TK = [-60, -30, -15, -5, 0, 5, 15, 30, 60], ic = (q, v) => v > q.domain()[0] && v < q.domain()[1];
    s.append('line').attr('x1', x(0)).attr('x2', x(0)).attr('y1', m.t).attr('y2', H - m.b).style('stroke', 'var(--cds-chart-reference)');
    s.append('line').attr('y1', y(0)).attr('y2', y(0)).attr('x1', m.l).attr('x2', w - m.r).style('stroke', 'var(--cds-chart-reference)');
    TK.filter((v) => ic(x, v)).forEach((v) => s.append('text').attr('x', x(v)).attr('y', H - m.b + 16).attr('text-anchor', 'middle').text(ek(v)));
    TK.filter((v) => ic(y, v)).forEach((v) => s.append('text').attr('x', m.l - 6).attr('y', y(v) + 4).attr('text-anchor', 'end').text(ek(v)));
    s.append('text').attr('x', (m.l + w - m.r) / 2).attr('y', H - 6).attr('text-anchor', 'middle').text('Son 3 ay farkı');
    [['Güçleniyor', m.l + 4, m.t + 12, 'start'], ['Lider', w - m.r - 4, m.t + 12, 'end'], ['Geride', m.l + 4, H - m.b - 6, 'start'], ['Zayıflıyor', w - m.r - 4, H - m.b - 6, 'end']].forEach(([a, X, Y, k]) => s.append('text').attr('class', 'kose').attr('x', X).attr('y', Y).attr('text-anchor', k).text(a));
    const kutu = [], ONCE = {'Sektör': 0, 'Alt dal': 1, Tema: 1}, sirali = [...l].sort((a, b) => ONCE[a.tur] - ONCE[b.tur] || Math.hypot(b.a1, b.a3) - Math.hypot(a.a1, a.a3)), G = s.append('g');
    [...sirali].reverse().forEach((r) => { const X = x(r.a3), Y = y(r.a1), n = r.tur === 'Tema' ? G.append('rect').attr('x', X - 3.6).attr('y', Y - 3.6).attr('width', 7.2).attr('height', 7.2).attr('transform', 'rotate(45 ' + X + ' ' + Y + ')') : G.append('circle').attr('cx', X).attr('cy', Y).attr('r', r.tur === 'Sektör' ? 8 : 4); n.style('fill', RENK[r.durum]); if (r.tur === 'Sektör') n.style('stroke', 'var(--color-fg)').style('stroke-width', 1.5); else n.style('opacity', 0.8); });
    sirali.forEach((r) => {
      const X = x(r.a3), Y = y(r.a1), bs = r.tur === 'Sektör', kisa = {'s:Consumer Cyclical': 'İsteğe bağlı tüketim', 's:Consumer Defensive': 'Temel tüketim', 's:Utilities': 'Elektrik, gaz, su'}[r.id] || r.ad.split(',')[0], et = s.append('text').attr('class', 'g').text(bs ? kisa : kisa.length > 22 ? kisa.slice(0, 21) + '…' : kisa).style('pointer-events', 'none').style('font-size', bs ? '14px' : '11px').style('font-weight', bs ? 700 : 400).style('paint-order', 'stroke').style('stroke', 'var(--color-panel)').style('stroke-width', '3px'), bw = et.node().getComputedTextLength(), d = bs ? 11 : 7, h = bs ? 8 : 6;
      const yer = [[X + d, Y], [X - d - bw, Y], [X - bw / 2, Y - d - 5], [X - bw / 2, Y + d + 6], [X + d, Y - 8], [X + d, Y + 9]].find(([a, b]) => a >= m.l && a + bw <= w && b > m.t + 18 && b < H - m.b - 14 && !kutu.some((k) => a < k[2] + 2 && a + bw > k[0] - 2 && b - h < k[3] && b + h > k[1]) && l.filter((q) => q !== r && x(q.a3) > a - 2 && x(q.a3) < a + bw + 2 && Math.abs(y(q.a1) - b) < h).length <= (bs ? 3 : 0));
      if (yer) { et.attr('x', yer[0]).attr('y', yer[1] + (bs ? 5 : 4)); kutu.push([yer[0], yer[1] - h, yer[0] + bw, yer[1] + h]); } else et.remove();
    });
    const hal = s.append('circle').attr('r', 11).style('fill', 'none').style('stroke', 'var(--color-fg)').style('stroke-width', 2).style('display', 'none').style('pointer-events', 'none');
    s.append('rect').attr('x', m.l).attr('y', m.t).attr('width', w - m.l - m.r).attr('height', H - m.t - m.b).style('fill', 'transparent').on('pointermove pointerdown', (e) => {
      const [a, b] = d3.pointer(e), r = d3.least(l, (q) => Math.hypot(x(q.a3) - a, y(q.a1) - b)), X = x(r.a3), Y = y(r.a1); if (Math.hypot(X - a, Y - b) > 40) return;
      hal.style('display', null).attr('cx', X).attr('cy', Y); t.replaceChildren(E('b', '', r.ad), E('div', '', r.tur === 'Sektör' ? 'Sektör' : (r.tur === 'Tema' ? 'Tema, ' : 'Alt sektör, ') + r.ust), E('div', '', '1 ay farkı: ' + im(r.a1)), E('div', '', '3 ay farkı: ' + im(r.a3))); t.hidden = false;
      t.style.left = Math.max(0, Math.min(X + 14, w - t.offsetWidth)) + 'px'; t.style.top = Math.max(0, Math.min(Y + 14, H - t.offsetHeight)) + 'px';
    }).on('pointerleave', (e) => { if (e.pointerType === 'mouse') { t.hidden = true; hal.style('display', 'none'); } });
  });
})();

(() => {
  const st = {tum: false}, E = (t, c, m) => { const x = document.createElement(t); if (c) x.className = c; if (m != null) x.textContent = m; return x; };
  const bekle = (el, s) => el.replaceChildren(E('p', 'sg-not', s === 'loading' ? 'Yükleniyor' : 'Bu bölüm şu an okunamıyor.'));
  const AD = (x) => (x < 25 ? 'Aşırı korku' : x < 45 ? 'Korku' : x <= 55 ? 'Nötr' : x <= 75 ? 'Açgözlülük' : 'Aşırı açgözlülük'), RENK = (x) => (x < 45 ? 'var(--color-bad)' : x <= 55 ? 'var(--color-warn)' : 'var(--color-ok)');
  const say = (t, m, alan) => { const x = E(t, '', m); x.dataset.source = 'gundem'; x.dataset.field = alan; x.dataset.where = 'tur=korku'; return x; };
  dash.draw('korku', (el) => {
    const o = dash.data('gundem'), r = o.status === 'ok' && o.data.find((x) => x.tur === 'korku'); if (!r) return bekle(el, o.status);
    const t = E('div', 'sg-kt'), a = E('span', '', AD(r.skor)), b = E('div', 'sg-kb'), i = E('i'), u = E('div', 'sg-ku'), dl = E('div', 'sg-olcu'); a.style.color = RENK(r.skor); t.append(say('b', String(r.skor), 'skor'), a);
    i.style.left = r.skor + '%'; b.append(i); u.append(E('span', '', '0 aşırı korku'), E('span', '', '100 aşırı açgözlülük'));
    [['Önceki kapanış', 'dun'], ['1 hafta önce', 'hafta'], ['1 ay önce', 'ay'], ['1 yıl önce', 'yil']].forEach(([m, k]) => { const x = E('div'); x.append(E('span', '', m), say('b', r[k] + ', ' + AD(r[k]).toLocaleLowerCase('tr'), k)); dl.append(x); });
    const n = E('p', 'sg-not', 'Kaynak: CNN, ' + r.zaman + '. Yatırımcı duygusunu 0 ile 100 arasında ölçer.'); n.style.margin = '12px 0 0'; n.style.setProperty('margin-bottom', '0', 'important'); el.replaceChildren(t, b, u, dl, n);
  });
  const gunAd = (g) => new Intl.DateTimeFormat('tr-TR', {weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC'}).format(new Date(g));
  dash.draw('takvim', (el) => {
    const o = dash.data('gundem'); if (o.status !== 'ok') return bekle(el, o.status);
    const bg = new Intl.DateTimeFormat('en-CA', {timeZone: 'Europe/Istanbul'}).format(new Date()), son = new Date(Date.parse(bg) + 7 * 864e5).toISOString().slice(0, 10), SIRA = {tatil: 0, veri: 1, bilanco: 2};
    const l = o.data.filter((r) => r.gun && r.gun >= bg && r.gun <= son), G = [...new Set(l.map((r) => r.gun))].sort(), k = E('div', 'sg-tk');
    if (!l.length) return el.replaceChildren(E('p', 'sg-not', 'Önümüzdeki 7 günde önemli bir veri görünmüyor.'));
    (st.tum ? G : G.slice(0, 3)).forEach((g) => {
      k.append(E('h3', '', (g === bg ? 'Bugün, ' : '') + gunAd(g))); const d = l.filter((r) => r.gun === g).sort((a, b) => SIRA[a.tur] - SIRA[b.tur] || String(a.saat || '').localeCompare(String(b.saat || '')));
      const ek = (s, m, alt) => { const x = E('div'), y = E('div', '', m); if (alt) y.append(alt); x.append(E('span', '', s), y); k.append(x); };
      d.filter((r) => r.tur === 'tatil').forEach((r) => ek('', r.ad)); let once = '';
      d.filter((r) => r.tur === 'veri').forEach((r) => { const a = E('em'), p = []; if (r.gercek) p.push(['Açıklanan ', r.gercek]); if (r.beklenti) p.push(['Beklenti ', r.beklenti]); if (r.onceki) p.push(['Önceki ', r.onceki]);
        p.forEach(([m, v], i) => { a.append((i ? ', ' : '') + (i ? m.toLocaleLowerCase('tr') : m)); a.append(i === 0 && r.gercek ? E('b', '', v) : v); }); ek(r.saat === once ? '' : r.saat, r.ad, p.length ? a : null); once = r.saat; });
      [['b', 'Açılıştan önce bilanço'], ['a', 'Kapanıştan sonra bilanço'], ['', 'Bilanço']].forEach(([an, m]) => { const b = d.filter((r) => r.tur === 'bilanco' && (r.an || '') === an); if (b.length) ek('', m, E('em', '', b.map((r) => r.ad + ' (' + r.kod + ')').join(', '))); });
    });
    const ks = [k]; if (!l.some((r) => r.tur === 'bilanco')) { const n = E('p', 'sg-not', 'Önümüzdeki günlerde 10 milyar doların üstünde bir şirketin bilançosu yok.'); n.style.marginTop = '10px'; ks.push(n); }
    if (G.length > 3 && !st.tum) { const b = E('button', 'sg-hep', 'Bütün günleri göster (' + G.length + ')'); b.type = 'button'; b.onclick = () => { st.tum = true; dash.draw('takvim'); }; ks.push(b); }
    el.replaceChildren(...ks);
  });
})();

(() => {
  const st = {tum: false}, NS = 'http://www.w3.org/2000/svg', E = (t, c, m) => { const x = document.createElement(t); if (c) x.className = c; if (m != null) x.textContent = m; return x; };
  const nf = new Intl.NumberFormat('tr-TR', {maximumFractionDigits: 1}), yz = (v) => (v > 0 ? '+' : v < 0 ? '−' : '') + '%' + nf.format(Math.abs(v)), gun = (g) => new Intl.DateTimeFormat('tr-TR', {day: 'numeric', month: 'long', timeZone: 'UTC'}).format(new Date(g));
  const cizgi = (r) => {
    const s = document.createElementNS(NS, 'svg'), W = 104, H = 40, l = r.cizgi, en = Math.min(...l), ust = Math.max(...l, r.tavan), y = (v) => H - 2 - ((v - en) / (ust - en || 1)) * (H - 4), ek = (t, o) => { const x = document.createElementNS(NS, t); Object.entries(o).forEach(([k, v]) => x.setAttribute(k, v)); s.append(x); };
    s.setAttribute('viewBox', '0 0 ' + W + ' ' + H); s.setAttribute('role', 'img'); s.setAttribute('aria-label', r.kod + ' haftalık fiyat, son ' + nf.format(l.length * 4 / 52) + ' yıl');
    ek('line', {x1: 0, x2: W, y1: y(r.tavan), y2: y(r.tavan), style: 'stroke:var(--color-fg-muted);stroke-dasharray:3 3'});
    ek('polyline', {points: l.map((v, i) => (i * W / (l.length - 1)).toFixed(1) + ',' + y(v).toFixed(1)).join(' '), style: 'fill:none;stroke-width:1.5;stroke-linejoin:round;stroke:' + (r.durum === 'kirdi' ? 'var(--color-ok)' : dash.colors[0])}); return s;
  };
  dash.draw('taban', (el) => {
    const o = dash.data('taban'); if (o.status !== 'ok') return el.replaceChildren(E('p', 'sg-not', o.status === 'loading' ? 'Yükleniyor' : 'Bu bölüm şu an okunamıyor.'));
    const TV = window.SG_COZ(o.data);
    const da = dash.data('dal_ana'), grup = (id) => { const x = da.status === 'ok' && da.data.find((q) => q.id === id); return x ? x.ad : id.slice(2); }, SA = da.status === 'ok' ? da.data : [], SEK = SA.filter((q) => q.tur === 'Sektör'), SPY = SA.find((q) => q.id === 'e:SPY');
    const sira = (q, l, f) => l.filter((x) => x[f] > q[f]).length + 1, sr = (q, l) => q.ad + ': 1 ayda ' + sira(q, l, 'a1') + '., 3 ayda ' + sira(q, l, 'a3') + '. ', yer = (id) => { const g = SA.find((q) => q.id === id), k = g && SEK.find((q) => q.ust === g.ust); return {g, k, geri: !!(k && SPY && k.a3 < SPY.a3)}; };
    const yerYaz = (id) => { const {g, k} = yer(id); if (!g) return [E('em', '', grup(id))]; const l = SA.filter((q) => q.tur === g.tur && (g.tur === 'Tema' || q.ust === g.ust)); return [...(k ? [E('em', '', sr(k, SEK) + '(' + SEK.length + ' sektör)')] : []), E('em', '', sr(g, l) + '(' + (g.tur === 'Tema' ? l.length + ' tema)' : l.length + ' alt dal)'))]; };
    const satir = (r) => { const x = E('div', 'sg-tb'), a = E('span', 'ad', r.kod), b = E('b', r.uzak > 0 ? 'arti' : '', yz(r.uzak)); b.dataset.source = 'taban'; b.dataset.field = 'uzak'; b.dataset.where = 'kod=' + r.kod;
      const tg = yer(r.grup), ilk10 = r.sira <= ((TV.find((q) => q.durum === 'guclu') || {}).toplam || 0) / 10; if (ilk10 && tg.g) a.append(' ', E('small', 'et saglam', tg.g.tur === 'Tema' ? 'Teması güçlü' : 'Alt sektörü güçlü')); else if (tg.geri) a.append(' ', E('small', 'et yorul', 'Sektörü geride'));
      const u = E('span', 'ad alt'); a.append(E('em', '', r.ad)); u.append(...yerYaz(r.grup), E('em', '', nf.format(r.yil) + ' yıllık taban' + (r.kir ? ', ' + gun(r.kir) + ' haftasında kırdı' : '') + (r.hacim ? ', hacim ' + nf.format(r.hacim) + ' kat' : '')));
      if (r.buyuyor) u.append(E('em', 'buyu', 'Kârı ve satışı hızlı büyüyor')); x.append(a, cizgi(r), b, u); return x; };
    const ARTI = {kar: 'kârı ve satışı hızlı büyüyor', guc: 'hisse piyasanın en güçlü %10\'unda', grup: 'alanı bütün piyasada ilk %10\'da', hacim: 'güçlü hacimle kırdı'}, EKSI = {kar: 'kâr ve satış büyümesi şartı tutmuyor', guc: 'hisse en güçlü %10\'da değil', grup: 'alanı ilk %10\'da değil', hacim: 'kırarken hacim güçlü değildi'};
    const ARTI2 = {...ARTI, hacim: 'yükselen haftaların hacmi düşenlerin üstünde'}, EKSI2 = {...EKSI, hacim: 'alıcı hacmi güçlü değil'};
    const bey = (r) => { const AR = r.durum === 'kirdi' ? ARTI : ARTI2, EK = r.durum === 'kirdi' ? EKSI : EKSI2, x = E('div', 'sg-by'), k = Object.keys(AR), a = E('p', '', ''), e = E('p', '', ''); a.append(E('b', '', 'Artısı: '), k.filter((q) => r.soru[q]).map((q) => AR[q]).join(', ') + '.'); e.append(E('b', '', 'Eksiği: '), (k.filter((q) => !r.soru[q]).map((q) => EK[q]).join(', ') || 'yok') + '.'); x.append(satir(r), E('p', 'pn', '7 üzerinden ' + r.puan + ' puan'), a, e); return x; };
    const yo = ['yon_ozet_av'].map((q) => dash.data(q)).find((q) => q.status === 'ok'), ge = yo && yo.data.find((q) => q.endeks === 'Genel'), B = TV.filter((r) => r.begen && r.durum === 'kirdi').sort((x, y) => x.begen - y.begen), kb = [E('h3', '', 'Sistemin en beğendiği kırılımlar'), ...(B.length ? B.map(bey) : [E('p', 'sg-not', 'Bugün hiçbirini yeterince beğenmedi.')])];
    if (ge && ge.durum !== 'YUK') kb.push(E('p', 'sg-not', 'Piyasada yükseliş henüz onaylı değil. Böyle dönemlerde kırılımların tutmama ihtimali artar.'));
    const K = TV.filter((r) => r.durum === 'kirdi' && !r.begen), H = TV.filter((r) => r.begen && r.durum === 'yakin').sort((x, y) => x.begen - y.begen), Y = TV.filter((r) => r.durum === 'yakin' && !r.begen), ks = [E('p', 'sg-gg', 'Son 3 ayın en güçlü sektörleri: ' + [...SEK].sort((x, y) => y.a3 - x.a3).slice(0, 3).map((q) => q.ad).join(' / ') + '.'), ...kb, E('h3', '', B.length ? 'Diğer yeni kıranlar' : 'Yeni kırdı')];
    ks.push(...(K.length ? K.map(satir) : [E('p', 'sg-not', B.length ? 'Başka yok.' : 'Güçlü gruplarda son 8 haftada kıran yok.')]), E('h3', '', 'Kırılmaya en hazır olanlar'), E('p', 'sg-not', 'Henüz kırmadılar. Tavanı hiç geçemeyebilirler.'), ...(H.length ? H.map(bey) : [E('p', 'sg-not', 'Bugün yeterince hazır olan yok.')]), E('h3', '', H.length ? 'Tavana yakın diğerleri' : 'Tavana yakın'), ...(Y.length ? (st.tum ? Y : Y.slice(0, 5)).map(satir) : [E('p', 'sg-not', 'Şu an yok.')]));
    if (!st.tum && Y.length > 5) { const b = E('button', 'sg-hep', 'Hepsini göster (' + Y.length + ')'); b.type = 'button'; b.onclick = () => { st.tum = true; dash.draw('taban'); }; ks.push(b); }
    const z = E('p', 'sg-not', 'Son güncelleme: ' + TV[0].zaman); z.style.marginTop = '10px'; ks.push(z); el.replaceChildren(...ks);
  });
})();

(() => {
  const st = {kod: '', ara: '', tum: false}, E = (t, c, m) => { const x = document.createElement(t); if (c) x.className = c; if (m != null) x.textContent = m; return x; };
  const nf = new Intl.NumberFormat('tr-TR', {minimumFractionDigits: 1, maximumFractionDigits: 1}), nf2 = new Intl.NumberFormat('tr-TR', {maximumFractionDigits: 2}), yz = (v) => { if (v == null) return '—'; if (Math.abs(v) < 0.05 + 1e-9 && Math.round(v * 100)) return (v > 0 ? '+' : '−') + '%' + nf2.format(Math.abs(v)); const x = Math.round(v * 10) / 10; return (x > 0 ? '+' : x < 0 ? '−' : '') + '%' + nf.format(Math.abs(x)); };
  const gunAd = (g) => new Intl.DateTimeFormat('tr-TR', {day: 'numeric', month: 'long', timeZone: 'UTC'}).format(new Date(g)), kucuk = (x) => (x || '').toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/i̇/g, 'i'), n1 = new Intl.NumberFormat('tr-TR', {maximumFractionDigits: 1});
  const al = (i) => { const o = dash.data(i); return o.status === 'ok' ? (i === 'taban' ? window.SG_COZ(o.data) : o.data) : null; }, bekle = (el, l) => el.replaceChildren(E('p', 'sg-not', l.some((i) => dash.data(i).status === 'loading') ? 'Yükleniyor' : 'Bu bölüm şu an okunamıyor.'));
  const dalV = () => { const d = al('dal_ana'); if (!d) return null; const S = d.filter((r) => r.tur === 'Sektör'), A = d.filter((r) => r.tur === 'Alt dal'); return {S, A, T: d.filter((r) => r.tur === 'Tema'), spy: d.find((r) => r.id === 'e:SPY'), bul: (id) => d.find((r) => r.id === id)}; };
  const sira = (q, l, f) => l.filter((x) => x[f] > q[f]).length + 1, AY3 = [['a1', '1 ayda'], ['a3', '3 ayda'], ['a6', '6 ayda']];
  const sor = (kod) => { st.kod = kod; st.ara = ''; const g = document.querySelector('[data-hissesor]'); if (g) g.value = kod; dash.draw('hisse_sor'); const s = document.getElementById('hisse'); if (s) s.scrollIntoView({block: 'start'}); };
  const satir = (kod, ad, alt, sag, renk) => { const x = E('button', 'sg-hs'), a = E('span', 'ad', kod); x.type = 'button'; a.append(E('em', '', ad), ...alt.map((m) => (Array.isArray(m) ? E('em', m[1], m[0]) : E('em', '', m)))); x.append(a, E('b', renk, sag)); x.onclick = () => sor(kod); return x; };

  dash.draw('ozet', (el) => {
    const V = dalV(); if (!V || !V.spy) return bekle(el, ['dal_ana']);
    const yo = ['yon_ozet_av'].map(al).find(Boolean), g = yo && yo.find((q) => q.endeks === 'Genel'), AD = {YUK: 'yükseliş onaylı', BASKI: 'yükseliş baskı altında', GECIS: 'yükselişe geçebilir, henüz onaylı değil', DUZ: 'düzeltme sürüyor', AYI: 'ayı piyasası', AYI_TEPKI: 'ayı piyasası, tepki yükselişi var'};
    const s = [...V.S].sort((a, b) => b.g1 - a.g1), z = al('dallar'), za = z && z.find((r) => r.ing === 'SPY'), p = (b, m) => { const x = E('p'); x.append(E('b', '', b + ' '), m.replace(/([−+])%/g, '$1\u2060%\u2060')); return x; }, l = al('liderler'), t = al('taban'), ks = [];
    if (g) ks.push(p('Piyasa:', AD[g.durum] + '. S&P 500 son günde ' + yz(V.spy.g1) + ', son 1 ayda ' + yz(V.spy.a1) + '.'));
    ks.push(p('Sektörler:', 'Günün en güçlüsü ' + s[0].ad + ' (' + yz(s[0].g1) + '), en zayıfı ' + s[s.length - 1].ad + ' (' + yz(s[s.length - 1].g1) + ').'));
    if (l && t) { const bg = (l.find((r) => r.gun) || {}).gun, L = l.filter((r) => r.giris && r.giris === bg && (r.lider || r.dlider)), T = t.filter((r) => r.giris && r.giris === bg), n = [];
      if (T.length) n.push('uzun tabanlara ' + T.slice(0, 5).map((r) => r.kod).join(', ')); if (L.length) n.push('lider adaylarına ' + [...L].sort((a, b) => !!a.orta - !!b.orta || (b.guc || 0) - (a.guc || 0)).slice(0, 6).map((r) => r.kod).join(', ') + (L.length > 6 ? ' ve ' + (L.length - 6) + ' hisse daha' : ''));
      ks.push(p('Yeni girenler:', n.length ? n.join('; ').replace(/^./, (c) => c.toLocaleUpperCase('tr')) + ' girdi.' : 'son günde listelere yeni giren hisse yok.')); }
    if (za) ks.push(E('p', 'sg-not', za.zaman + ' verisiyle')); el.replaceChildren(...ks);
  });

  document.querySelectorAll('.sg-nav [data-git]').forEach((b) => { if (!document.getElementById(b.dataset.git) && b.dataset.git === 'portfoy') b.hidden = true; b.addEventListener('click', () => { const h = document.getElementById(b.dataset.git); if (!h) return; if (h.tagName === 'DETAILS') h.open = true; h.scrollIntoView({block: 'start'}); }); });
  document.querySelectorAll('.sg details.sg-kp').forEach((k) => k.addEventListener('toggle', () => { if (k.open) k.querySelectorAll('[data-draw]').forEach((x) => dash.draw(x.dataset.draw)); }));

  const TATIL = ['2026-12-25', '2027-01-01', '2027-01-18', '2027-02-15', '2027-03-26', '2027-05-31', '2027-06-18', '2027-07-05', '2027-09-06', '2027-11-25', '2027-12-24'];
  const AYLAR = 'Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık'.split(' ');
  const nySaat = (g, s, d) => { const t = Date.parse(g + 'T' + String(s).padStart(2, '0') + ':' + d + ':00Z'), f = +new Intl.DateTimeFormat('en-US', {timeZone: 'America/New_York', hour: 'numeric', hourCycle: 'h23'}).format(new Date(t)); return t + ((s - f + 24) % 24) * 36e5; };
  const beklenen = (n) => { for (let i = 0; i < 12; i++) { const g = new Intl.DateTimeFormat('en-CA', {timeZone: 'America/New_York'}).format(new Date(n - i * 864e5)), h = new Date(g + 'T12:00Z').getUTCDay(); if (h === 0 || h === 6 || TATIL.includes(g)) continue; for (const s of [16, 10]) { const t = nySaat(g, s, '30'); if (n - t > 54e5) return t; } } return null; };
  const veriSaati = (z, n) => { const m = /^(\d+) (\S+) (\d+)\.(\d+)/.exec(z || ''); if (!m || AYLAR.indexOf(m[2]) < 0) return null; const y = new Date(n).getUTCFullYear(); return [y - 1, y, y + 1].map((q) => Date.UTC(q, AYLAR.indexOf(m[2]), +m[1], +m[3] - 3, +m[4])).sort((a, b) => Math.abs(a - n) - Math.abs(b - n))[0]; };
  window.SG_SAAT = {TATIL, nySaat, veriSaati}; // uye/hosgeldin.js kullanır
  window.SG_ESKI = (z, n) => { const v = veriSaati(z, n), b = beklenen(n); return v && b && v < b - 6e5 ? b : null; };
  dash.draw('eski_veri', (el) => { const d = al('dallar'), z = d && d[0] && (d.find((r) => r.ing === 'SPY') || d[0]).zaman, b = z && window.SG_ESKI(z, Date.now()); el.replaceChildren(...(b ? [E('p', 'sg-uy', 'Veri eski. Son güncelleme ' + z + ', ' + new Intl.DateTimeFormat('tr-TR', {timeZone: 'Europe/Istanbul', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit'}).format(new Date(b)).replace(':', '.') + ' güncellemesi gelmedi. Sayılara dikkatli bak.')] : [])); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) dash.draw('eski_veri'); });

  const girdi = document.querySelector('[data-hissesor]');
  if (girdi) { girdi.addEventListener('input', () => { st.ara = girdi.value.trim(); st.kod = ''; dash.draw('hisse_sor'); }); girdi.addEventListener('keydown', (e) => { if (e.key === 'Enter') { const b = document.querySelector('[data-draw="hisse_sor"] button.sg-hs'); if (b) b.click(); girdi.blur(); } }); }
  const hepsi = () => { const l = al('liderler') || [], t = al('taban') || [], m = new Map(); l.forEach((r) => { if (r.kod) m.set(r.kod, {kod: r.kod, ad: r.ad, l: r}); }); t.forEach((r) => { if (r.kod) m.set(r.kod, {kod: r.kod, ad: r.ad, ...(m.get(r.kod) || {}), t: r}); }); return m; };
  const SORU = {kar: 'kâr ve satış büyümesi yetmiyor', guc: 'en güçlü %10\'da değil', grup: 'alanı bütün piyasada ilk %10\'da değil', hacim: 'hacim güçlü değil'};
  const one = () => { const l = al('liderler'), t = al('taban'); if (!l || !t) return null; const V = dalV();
    return window.SG_PUAN(l, t).map((x) => { const {r, q, kir} = x, D = V && (r.gr ? V.bul(r.gr) : x.gust ? V.bul(q.grup) : null), N = [];
      if (x.kar) N.push('kârı ve satışı hızlı büyüyor'); if (x.g >= 90) N.push('güç ' + x.g); if (x.gust) N.push((D ? D.ad : 'alanı') + ' ilk %10\'da'); if (x.taban) N.push(kir ? n1.format(q.yil) + ' yıllık tabanını kırdı' : 'tavana %' + n1.format(Math.abs(q.uzak)) + ' kaldı'); if (x.hacim) N.push(kir ? 'güçlü hacimle' : 'alıcı hacmi güçlü'); return {...x, N}; }); };
  const kart = (h) => {
    const V = dalV(), l = h.l, t = h.t, dal = l ? l.dal || l.kdal : null, D = V && (dal ? V.bul('d:' + dal) : t && V.bul(t.grup)), S = V && (l && l.sektor ? V.bul('s:' + l.sektor) : D && V.S.find((q) => q.ust === D.ust)), spy = V && V.spy, x = E('div', 'sg-hk');
    const buyuk = l && !l.kucuk, lider = l && (l.lider || l.dlider), bas = E('div', 'bas'); bas.append(E('strong', '', h.kod), E('span', '', h.ad || '')); x.append(bas);
    const son = t && t.begen ? (t.durum === 'kirdi' ? 'Sistemin en beğendiği kırılımlar arasında' : 'Kırılmaya en hazır olanlar arasında') + (lider ? ', aynı zamanda lider adayı' : '') : lider ? (l.orta ? 'Orta boylar arasında lider adayı' : 'Lider adayı') + (t ? ', uzun taban listesinde de var' : '') : t ? 'Uzun taban listesinde, ama öne çıkmıyor' : 'Sistem şu an öne çıkarmıyor'; x.append(E('p', 'son' + (t && t.begen || lider ? ' iyi' : ''), son + '.')); if (l && l.alt200 === 1) x.append(E('p', 'sg-tr', 'Trend bozuldu: 200 günlük ortalamasının altında.'));
    const nt = notlar().get(h.kod); if (nt && nt.not != null) { const y = E('div', 'sg-nt'), c = E('div', 'cub'), i = E('i'), t2 = [['guc', 'güç', 30], ['trend', 'trend', 25], ['geri', 'geri çekilmemiş', 15], ['alan', 'alanı', 15], ['sakin', 'sakinlik', 15]]; i.style.width = nt.not + '%'; c.append(i); const b = E('p'); b.append(E('b', '', 'Not ' + nt.not), ' / 100, ' + window.SG_NOTAD(nt.not) + (nt.oynak ? '. Çok oynak hisse' : '')); y.append(b, c, E('p', 'sg-not', t2.map(([k, ad, en]) => ad + ' ' + Math.round(nt.p[k]) + '/' + en).join(', ').replace(/^./, (q) => q.toLocaleUpperCase('tr')) + '.')); x.append(y); }
    if (l && spy) { const g = E('div', 'sg-lid'), sr = (ad, r) => { const y = E('div'); y.append(E('span', 'ad', ad), ...AY3.map(([f]) => E('b', r[f] < 0 ? 'eksi' : 'arti', yz(r[f])))); return y; }, u = E('div', 'bas'); u.append(E('span', '', ''), E('span', '', '1 ay'), E('span', '', '3 ay'), E('span', '', '6 ay')); g.append(u, sr(h.kod, l)); if (D) g.append(sr(D.ad, D)); g.append(sr('S&P 500', spy)); x.append(g); }
    const L = E('ul', 'sg-hl'), ek = (d, m) => { const y = E('li', d === true ? 'evet' : d === false ? 'hayir' : 'notr'); y.append(E('i', '', d === true ? '✓' : d === false ? '✕' : '–'), E('span', '', m)); L.append(y); }, guc = l ? l.guc : t && t.guc;
    if (guc) ek(guc >= 80, 'Güç ' + guc + ' (en yüksek 99): ' + (guc >= 90 ? 'çok güçlü' : guc >= 80 ? 'güçlü' : guc >= 50 ? 'orta' : 'zayıf')); else ek(null, 'Güç hesaplanamadı, borsada bir yıllık geçmişi yok');
    if (l && l.alt200 != null) ek(!l.alt200, l.alt200 ? '200 günlük ortalamasının altında' : '200 günlük ortalamasının üstünde, uzun vadeli trend sürüyor');
    if (l && D && spy && dal) { const e = AY3.filter(([f]) => l[f] == null || l[f] <= D[f] || l[f] <= spy[f]); ek(!e.length, e.length ? 'Alt sektörünün ya da S&P 500\'ün gerisinde kaldığı süre: ' + e.map((q) => q[1].replace('da', '')).join(', ').trim() : '1, 3 ve 6 ayın üçünde de alt sektörünü ve S&P 500\'ü geçiyor'); }
    if (S && spy) ek(S.a3 > spy.a3, S.ad + ' sektörü: 1 ayda ' + sira(S, V.S, 'a1') + '., 3 ayda ' + sira(S, V.S, 'a3') + '. (11 sektör)' + (S.a3 > spy.a3 ? '' : ', son 3 ayda S&P 500\'ün gerisinde'));
    if (D && D.tur === 'Alt dal' && spy) { const k = V.A.filter((q) => q.ust === D.ust); ek(D.a3 > spy.a3, D.ad + ' alt sektörü: 1 ayda ' + sira(D, k, 'a1') + '., 3 ayda ' + sira(D, k, 'a3') + '. (' + k.length + ' alt sektör)'); }
    if (V && spy) { const T = V.T, b = T.filter((q) => (window.SG_TEMA && window.SG_TEMA[q.kod] || []).includes(h.kod) && q.a3 != null).sort((p, q) => q.a3 - p.a3)[0]; if (b) ek(b.a3 > spy.a3, b.ad + ' teması: 1 ayda ' + sira(b, T, 'a1') + '., 3 ayda ' + sira(b, T, 'a3') + '. (' + T.length + ' tema)' + (b.a3 > spy.a3 ? '' : ', son 3 ayda S&P 500\'ün gerisinde')); }
    if (buyuk && dal) { const k = (al('liderler') || []).filter((q) => q.kod && q.dal === dal && q.a3 != null); if (l.a3 != null && k.length > 1) ek(null, 'Alt sektöründeki ' + k.length + ' şirket içinde 3 ayda ' + sira(l, k, 'a3') + '.' + (l.dlider ? ', ' + (l.orta ? 'orta boylarda ' : '') + 'lider adayı sırası ' + l.dlider + '.' : '')); }
    const by = l ? l.buyuyor : t && t.buyuyor; ek(by ? true : l && l.kucuk ? null : false, by ? 'Kârı ve satışı hızlı büyüyor' : 'Kâr ve satış büyümesi şartı tutmuyor (kâr en az %25, satış en az %20)' + (l && l.kucuk ? ' ya da verisi yok' : ''));
    if (t) { const e = t.soru ? Object.keys(t.soru).filter((q) => !t.soru[q]).map((q) => SORU[q]) : []; ek(t.soru ? t.puan >= 4 : null, (t.durum === 'kirdi' ? n1.format(t.yil) + ' yıllık tabanını ' + gunAd(t.kir) + ' haftasında kırdı' : n1.format(t.yil) + ' yıllık tabanı var, tavana %' + nf.format(Math.abs(t.uzak)) + ' kaldı') + (t.soru ? '. 7 üzerinden ' + t.puan + ' puan' + (e.length ? '. Eksiği: ' + e.join(', ') : '') : '')); }
    else ek(null, 'Uzun taban listesinde yok');
    const oc = (one() || []).findIndex((q) => q.kod === h.kod); if (oc >= 0) ek(true, 'Bugünün öne çıkanlarında ' + (oc + 1) + '. sırada');
    if (window.SG_LISTE) x.append(window.SG_LISTE.dugme(h.kod)); x.append(L); if (l && l.orta) x.append(E('p', 'sg-not', 'Orta boy şirket: piyasa değeri 2-10 milyar dolar. Geçmişte orta boylar 6 ayda %30\'dan çok düşmeyi büyüklerden yaklaşık bir buçuk kat sık yaşadı.')); if (l && l.kucuk) x.append(E('p', 'sg-not', 'Piyasa değeri 2 milyar doların altında ya da az işlem gördüğü için lider adayı listesine girmiyor.')); return x;
  };
  const notlar = () => { const l = al('liderler'), d = al('dal_ana'); return l && d ? window.SG_NOTLAR(l, d) : new Map(); };
  window.SG_KAYIT = {hepsi, one, sor, notlar}; // uye/listem.js kullanır
  dash.draw('hisse_sor', (el) => {
    if (!al('liderler')) return bekle(el, ['liderler']); const m = hepsi(), q = kucuk(st.ara), K = st.ara.toUpperCase().replace(/İ/g, 'I').replace(/ı/g, 'I');
    if (!st.kod && K && m.has(K)) return el.replaceChildren(kart(m.get(K)), ...[...m.values()].filter((h) => h.kod !== K && (h.kod.startsWith(K) || (q.length > 2 && kucuk(h.ad).startsWith(q)))).slice(0, 3).map((h) => satir(h.kod, h.ad, [], '', '')));
    if (st.kod && m.has(st.kod)) return el.replaceChildren(kart(m.get(st.kod)));
    if (!q) return el.replaceChildren(E('p', 'sg-not', m.size + ' hisse var: 2 milyar doların üstünde olup yeterince işlem görenlerin hepsi, daha küçüklerden bilinenler.'));
    const b = [...m.values()].map((h) => [h.kod.startsWith(K) ? 0 : kucuk(h.ad).startsWith(q) ? 1 : q.length > 2 && kucuk(h.ad).includes(q) ? 2 : 9, h]).filter((h) => h[0] < 9).sort((a, c) => a[0] - c[0] || a[1].kod.length - c[1].kod.length).slice(0, 6);
    el.replaceChildren(...(b.length ? b.map(([, h]) => satir(h.kod, h.ad, [], '', '')) : [E('p', 'sg-not', 'Bulunamadı. Çok küçük şirketler kayıtta yok.')]));
  });

  const sz = {s: new Set(['guc', 'trend']), sek: '', k: 'not', tum: false}, SART = [['guc', 'Gücü 90 üstü', (h) => h.guc >= 90], ['trend', 'Trendi sağlam', (h) => h.l.alt200 === 0], ['not', 'Notu 80 üstü', (h) => h.n.not >= 80], ['kar', 'Kârı ve satışı hızlı büyüyen', (h) => !!(h.l.buyuyor || (h.t && h.t.buyuyor))], ['alan', 'Alanı ilk %10\'da', (h) => h.gust], ['sakin', 'Çok oynak olmayan', (h) => h.n.oynak === false], ['taban', 'Uzun tabanı olan', (h) => !!h.t], ['buyuk', '10 milyar doların üstünde', (h) => !h.l.kucuk && !h.l.orta], ['orta', 'Orta boy (2-10 milyar dolar)', (h) => !!h.l.orta]], SIRA = [['not', 'Nota göre'], ['guc', 'Güce göre'], ['g1', 'Son güne göre'], ['a1', '1 aya göre'], ['a3', '3 aya göre'], ['a6', '6 aya göre'], ['y1', '1 yıla göre']];
  const szKutu = E('div'), szGovde = E('div'), secim = (ad, l, f) => { const s = E('select', 'sg-sc'); s.setAttribute('aria-label', ad); l.forEach(([v, m]) => { const o = E('option', '', m); o.value = v; s.append(o); }); s.onchange = () => { f(s.value); sz.tum = false; suz(); }; return s; };
  const suz = () => { const m = hepsi(), N = notlar(), spy = dalV().spy, H = [...m.values()].filter((h) => h.l).map((h) => { const n = N.get(h.kod) || {}, l = h.l, D = l.kdal && dalV().bul('d:' + l.kdal); return {...h, n, guc: l.guc || 0, gust: !!(l.gust || (h.t && h.t.soru && h.t.soru.grup) || (l.kucuk && D && n.alan != null && n.alan <= .1 && D.a3 > spy.a3 && D.a6 > spy.a6))}; });
    const deger = (h) => (sz.k === 'not' ? h.n.not : h.l[sz.k]), S = H.filter((h) => SART.every(([k, , f]) => !sz.s.has(k) || f(h)) && (!sz.sek || h.n.sektor === sz.sek)).sort((a, b) => (deger(b) ?? -1e9) - (deger(a) ?? -1e9) || b.guc - a.guc), g = sz.tum ? S : S.slice(0, 8), ks = [E('p', 'sg-szn', S.length ? S.length + ' hisse uyuyor (' + H.length + ' hisse içinde)' : 'Bu şartların hepsine uyan hisse yok. Bir şartı kaldır.')];
    g.forEach((h) => { const v = deger(h), yuz = !['not', 'guc'].includes(sz.k); ks.push(satir(h.kod, h.ad, [(sz.k !== 'not' && h.n.not != null ? 'Not ' + h.n.not + ', güç ' : 'Güç ') + (h.guc || '—') + ', 3 ayda ' + yz(h.l.a3), ...(h.l.alt200 === 1 ? [['Trend bozuldu', 'eksi']] : []), ...(h.n.oynak ? ['Çok oynak'] : []), ...(h.l.orta ? ['Orta boy'] : [])], v == null ? '—' : yuz ? yz(v) : (sz.k === 'not' ? 'Not ' : 'Güç ') + v, yuz && v ? (v > 0 ? 'arti' : 'eksi') : '')); });
    if (g.length < S.length) { const b = E('button', 'sg-hep', 'Hepsini göster (' + S.length + ')'); b.type = 'button'; b.onclick = () => { sz.tum = true; suz(); }; ks.push(b); } szGovde.replaceChildren(...ks); };
  dash.draw('suzgec', (el) => {
    if (!al('liderler') || !al('taban') || !dalV()) return bekle(el, ['liderler', 'taban', 'dal_ana']);
    if (!szKutu.firstChild) { const c = E('div', 'sg-cp'), y = E('div', 'sg-ss'); c.setAttribute('role', 'group'); c.setAttribute('aria-label', 'Şartlar'); SART.forEach(([k, ad]) => { const b = E('button', '', ad); b.type = 'button'; b.setAttribute('aria-pressed', String(sz.s.has(k))); b.onclick = () => { sz.s.has(k) ? sz.s.delete(k) : sz.s.add(k); b.setAttribute('aria-pressed', String(sz.s.has(k))); sz.tum = false; suz(); }; c.append(b); });
      y.append(secim('Sektör', [['', 'Bütün sektörler'], ...dalV().S.map((r) => [r.ad, r.ad]).sort((a, b) => a[1].localeCompare(b[1], 'tr'))], (v) => { sz.sek = v; }), secim('Sıralama', SIRA, (v) => { sz.k = v; })); szKutu.append(c, y); }
    if (szKutu.parentNode !== el) el.replaceChildren(szKutu, szGovde); suz();
  });

  const GRUP = ['5 ve üstü puan', '4 puan, tabanı kırılmış ya da kırılmaya hazır', '4 puan, tabanı yok: izle'], BOZ = ['Trend bozuldu: 200 günlük ortalamasının altında', 'eksi'];
  dash.draw('one_cikan', (el) => {
    const l = one(); if (!l) return bekle(el, ['liderler', 'taban']); const g = st.hep ? l : l.slice(0, Math.max(8, l.filter((x) => !x.grup).length)), bas = (x) => x.replace(/^./, (c) => c.toLocaleUpperCase('tr')), ks = [];
    GRUP.forEach((ad, i) => { const b = g.filter((x) => x.grup === i); if (!b.length) return; ks.push(E('h3', 'sg-gb', ad + ' (' + l.filter((x) => x.grup === i).length + ')')); b.forEach((x) => ks.push(satir(x.kod, x.ad, [bas(x.N.join(', ')) + '.', ...(!i && !x.taban ? ['Tabanı yok, izle'] : []), ...(x.lider || x.r.orta ? [[x.lider && 'Lider adayı', x.r.orta && 'Orta boy'].filter(Boolean).join(', ').replace(', O', ', o')] : []), ...(x.alt ? [BOZ] : [])], x.puan + ' puan', i ? '' : 'arti'))); });
    if (!g.length) ks.push(E('p', 'sg-not', 'Bugün yeterli puanı alan hisse yok.'));
    if (g.length < l.length) { const b = E('button', 'sg-hep', 'Hepsini göster (' + l.length + ')'); b.type = 'button'; b.onclick = () => { st.hep = true; dash.draw('one_cikan'); }; ks.push(b); } el.replaceChildren(...ks);
  });

  dash.draw('uye_sifre', (el) => {
    const r = (al('sifre') || [])[0]; if (!r || window.SG_UYE) return el.replaceChildren(); const k = E('div', 'sg-kart sg-sf'), b = E('button', '', 'Grup mesajını kopyala'), n = E('p', 'sg-not', 'Haftanın son kapanışında kendiliğinden değişir. Yalnız sen görürsün.'), m = 'Üye panosunun ' + r.hafta + ' haftası şifresi: ' + r.sifre + '\nhttps://enesuludg6-debug.github.io/eufinans/\nŞifre yalnız üyelerimiz içindir, lütfen paylaşmayın.';
    b.type = 'button'; b.onclick = async () => { try { await navigator.clipboard.writeText(m); b.textContent = 'Kopyalandı'; } catch (e) { n.textContent = m; n.style.whiteSpace = 'pre-line'; n.style.userSelect = 'all'; } }; k.append(E('h2', '', 'Üyelerin şifresi, ' + r.hafta + ' haftası'), E('b', '', r.sifre), n, b); el.replaceChildren(k);
  });
  window.SG_AGRESIF = (nakit) => {
    const v = Math.max(0, Math.min(100, 100 - nakit)), t = Math.round(v), h = (window.SG_HAYVAN || [])[Math.min(4, Math.floor(v / 20))]; if (!h) return null;
    const x = E('div', 'sg-ag'), bas = E('div', 'bas'), cub = E('div', 'cub'), i = E('i'), hv = E('div', 'hv'), alt = E('div', 'alt'), ku = (a, b) => { const q = E('div'); q.append(E('b', '', '%' + a), E('span', '', b)); return q; };
    bas.append(E('b', '', t), E('span', '', h.kademe)); i.style.width = v + '%'; cub.append(i); hv.innerHTML = h.svg; alt.append(ku(t, 'Hissede'), ku(100 - t, 'Nakitte')); x.append(E('p', 'sg-not ust', 'Agresiflik: nakit azaldıkça civciv kartala döner'), bas, cub, hv, alt); return x;
  };
  window.SG_GETIRI = (el, N) => {
    const son = [...(N || [])].filter((r) => r.gun && r.ytd != null).sort((a, b) => (a.gun < b.gun ? -1 : 1)).pop(); if (!son) return el.replaceChildren();
    const Y = al('yon_gun_av') || [], hes = (e) => { const g = Y.filter((r) => r.endeks === e).sort((a, b) => (a.tarih < b.tarih ? -1 : 1)), b = g.filter((r) => r.tarih < son.gun.slice(0, 4)).pop(), s = g.filter((r) => r.tarih <= son.gun).pop(); return b && s ? 100 * (s.kapanis / b.kapanis - 1) : null; };
    const yf = (v) => (v > 0 ? '+' : v < 0 ? '−' : '') + '%' + n1.format(Math.abs(v)), L = [['Portföyümüz', son.ytd, 1], ...[['S&P 500', 'spy'], ['Nasdaq 100', 'qqq'], ['Dow Jones', 'dia']].map(([a, k]) => [a, son[k] != null ? son[k] : hes(a), 0])].filter((r) => r[1] != null).sort((a, b) => b[1] - a[1]);
    const k = E('div', 'sg-cz sg-gt'), w = Math.min(760, Math.max(280, el.clientWidth)), H = 300, m = {t: 16, r: 172, b: 28, l: 44}; k.style.minHeight = H + 'px'; el.replaceChildren(E('h3', 'sg-gb', 'Yılbaşından beri getiri'), k, E('p', 'sg-not', 'Çizgiler yılbaşı ile ' + gunAd(son.gun) + ' kapanışını birleştirir, yıl içindeki iniş çıkışı göstermez. Endeksler SPY, QQQ ve DIA fonlarıdır, temettü hariç.'));
    const s = d3.select(k).append('svg').attr('width', w).attr('height', H).attr('role', 'img').attr('aria-label', 'Yılbaşından beri getiri: ' + L.map((r) => r[0] + ' ' + yf(r[1])).join(', ')), y = d3.scaleLinear([Math.min(0, ...L.map((r) => r[1])), Math.max(0, ...L.map((r) => r[1]))], [H - m.b, m.t]).nice(), x0 = m.l, x1 = w - m.r;
    y.ticks(4).forEach((v) => { s.append('line').attr('x1', x0).attr('x2', x1).attr('y1', y(v)).attr('y2', y(v)).style('stroke', v ? 'var(--cds-chart-grid)' : 'var(--cds-chart-axis)'); s.append('text').attr('x', x0 - 6).attr('y', y(v) + 4).attr('text-anchor', 'end').text((v < 0 ? '−' : '') + '%' + Math.abs(v)); });
    s.append('text').attr('x', x0).attr('y', H - 8).text('Yılbaşı'); s.append('text').attr('x', x1).attr('y', H - 8).attr('text-anchor', 'end').text(gunAd(son.gun));
    const ye = L.map((r) => y(r[1])); for (let i = 1; i < ye.length; i++) ye[i] = Math.max(ye[i], ye[i - 1] + 20); const alt = H - m.b - 2; if (ye[ye.length - 1] > alt) { ye[ye.length - 1] = alt; for (let i = ye.length - 2; i >= 0; i--) ye[i] = Math.min(ye[i], ye[i + 1] - 20); }
    [...L].map((r, i) => [r, ye[i]]).reverse().forEach(([[ad, v, ben], Y1]) => { const r = ben ? dash.colors[0] : 'var(--color-fg-muted)'; s.append('line').attr('x1', x0).attr('y1', y(0)).attr('x2', x1).attr('y2', y(v)).style('stroke', r).style('stroke-width', ben ? 3 : 2).style('stroke-linecap', 'round'); s.append('path').attr('d', 'M' + (x1 + 5) + ',' + y(v) + 'L' + (x1 + 13) + ',' + Y1).style('fill', 'none').style('stroke', 'var(--cds-chart-axis)'); s.append('circle').attr('cx', x1).attr('cy', y(v)).attr('r', ben ? 5 : 4).style('fill', r);
      const t = s.append('text').attr('class', 'g').attr('x', x1 + 17).attr('y', Y1 + 4); if (ben) t.style('font-weight', 600); t.text(yf(v) + ' '); t.append('tspan').style('fill', ben ? 'var(--color-fg)' : 'var(--color-fg-muted)').text(ad.replace(' 100', '')); });
  };
  const yf1 = (v) => (v > 0 ? '+' : v < 0 ? '−' : '') + '%' + n1.format(Math.abs(v));
  window.SG_TASLAR = (el, N) => {
    let p = [...(N || [])].filter((r) => r.gun && r.ytd != null).sort((a, b) => (a.gun < b.gun ? -1 : 1)); const son = p[p.length - 1]; if (!son) return el.replaceChildren(); const yil = son.gun.slice(0, 4); p = p.filter((r) => r.gun.slice(0, 4) === yil).map((r) => ({...r, fark: r.spy != null ? r.ytd - r.spy : null}));
    const fs = [...p].reverse().find((r) => r.fark != null), AD = {ytd: (e) => (e === 100 ? 'Portföy ikiye katlandı (+%100)' : 'Yılbaşından beri +%' + e), fark: (e) => 'S&P 500\'ün ' + e + ' puan önünde'}, gec = [], sira = [];
    ['ytd', 'fark'].forEach((k) => { const v = p.filter((r) => r[k] != null), sn = k === 'ytd' ? son : fs; if (!sn) return; const en = Math.max(...v.map((r) => r[k])); for (let e = 25; e <= en; e += 25) { const ilk = v.find((r) => r[k] >= e); gec.push({ad: AD[k](e), e, k, gun: ilk === v[0] ? null : ilk.gun}); } const s = Math.max(25, Math.floor(en / 25) * 25 + 25); sira.push({ad: AD[k](s).replace('Portföy ikiye katlandı', 'Portföyü ikiye katlama'), kal: s - sn[k], oran: Math.max(0, Math.min(1, sn[k] / s))}); });
    const son2 = (k) => gec.filter((x) => x.k === k).slice(-2).reverse(), G = [...son2('ytd'), ...son2('fark')], ks = [E('h3', 'sg-gb', yil + ' kilometre taşları')], u = E('div', 'sg-km');
    G.forEach((x) => { const s = E('div', 'gec'); s.append(E('i', '', '✓'), E('span', '', x.ad), E('em', '', x.gun ? gunAd(x.gun) : gunAd(p[0].gun) + ' öncesi')); u.append(s); });
    sira.sort((a, b) => a.kal - b.kal).forEach((x) => { const s = E('div', 'sira'), b = E('div', 'cub'), i = E('i'); i.style.width = 100 * x.oran + '%'; b.append(i); s.append(E('i', '', '○'), E('span', '', x.ad), E('em', '', n1.format(x.kal) + ' puan kaldı'), b); u.append(s); });
    ks.push(u, E('p', 'sg-not', 'Kayıt ' + gunAd(p[0].gun) + ' tarihinde başladı. Geçmiş getiri gelecek için garanti değildir.')); el.replaceChildren(...ks);
  };
  window.SG_AYLAR = (el, A, N) => {
    const son = [...(N || [])].filter((r) => r.gun).sort((a, b) => (a.gun < b.gun ? -1 : 1)).pop(), P = new Map((A || []).map((r) => [r.ay, r])), var_ = (A || []).some((r) => r.p != null); if (!son || (!var_ && window.SG_UYE)) return el.replaceChildren();
    const yil = son.gun.slice(0, 4), bu = +son.gun.slice(5, 7), g = (al('yon_gun_av') || []).filter((r) => r.endeks === 'S&P 500').sort((a, b) => (a.tarih < b.tarih ? -1 : 1)), ADL = 'Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık'.split(' '), T = E('div', 'sg-ay'), L = [];
    for (let i = 1; i <= bu; i++) { const ay = yil + '-' + String(i).padStart(2, '0'), b = g.filter((r) => r.tarih < ay).pop(), s = g.filter((r) => r.tarih.slice(0, 7) === ay && r.tarih <= son.gun).pop(), k = P.get(ay) || {}; L.push({ad: ADL[i - 1], bu: i === bu, p: k.p != null ? k.p : null, spy: b && s ? 100 * (s.kapanis / b.kapanis - 1) : k.spy != null ? k.spy : null}); }
    L.forEach((r) => { const x = E('div'); x.append(E('span', '', r.ad + (r.bu ? ' *' : '')), E('b', r.p > 0 ? 'arti' : r.p < 0 ? 'eksi' : '', r.p == null ? '—' : yf1(r.p)), E('em', '', 'S&P ' + (r.spy == null ? '—' : yf1(r.spy)))); T.append(x); });
    const V = L.filter((r) => r.p != null), K = V.filter((r) => r.spy != null), ks = [E('h3', 'sg-gb', yil + ', ay ay getiri'), T]; if (V.length) { const e = [...V].sort((a, b) => b.p - a.p); ks.push(E('p', 'sg-ayo', V.length + ' ayın ' + V.filter((r) => r.p > 0).length + ' tanesi artıda, ' + K.filter((r) => r.p > r.spy).length + ' tanesinde S&P 500\'ün önünde.' + (V.length > 1 ? ' En iyi ay ' + e[0].ad + ' (' + yf1(e[0].p) + '), en zayıf ay ' + e[e.length - 1].ad + ' (' + yf1(e[e.length - 1].p) + ').' : ''))); }
    ks.push(E('p', 'sg-not', var_ ? '* ' + gunAd(son.gun) + ' kapanışına kadar. Büyük sayı portföyümüz, altındaki S&P 500 (SPY, temettü hariç).' : 'Portföyün aylık getirileri bekleniyor. Sohbete yaz, tablo dolunca üyelere de açılır.')); el.replaceChildren(...ks);
  };
  window.SG_SATIS = (el, S) => {
    const n = new Date(), b = new Date(n.getFullYear(), n.getMonth() - 6, n.getDate()), sinir = b.getFullYear() + '-' + String(b.getMonth() + 1).padStart(2, '0') + '-' + String(b.getDate()).padStart(2, '0'), L = [...(S || [])].filter((r) => r.gun >= sinir && r.getiri != null).sort((x, y) => (x.gun < y.gun ? 1 : x.gun > y.gun ? -1 : y.getiri - x.getiri));
    if (!L.length) return el.replaceChildren(...(window.SG_UYE ? [] : [E('h3', 'sg-gb', 'Kapanan işlemler, son 6 ay'), E('p', 'sg-not', 'Kayıt 25 Aralık 2026\'da başladı, henüz satış yok. Satınca sohbete yaz: "RBLX sattım, +%12".')]));
    const K = L.filter((r) => r.getiri > 0), Z = L.filter((r) => r.getiri < 0), ort = (l) => l.reduce((t, r) => t + r.getiri, 0) / l.length, T = E('div', 'sg-ay sg-sto'), u = E('div', 'sg-st'), kutu = (a, m, f, c) => { const x = E('div'); x.append(E('span', '', a), E('b', c, m), E('em', '', f)); T.append(x); };
    kutu('Kârla kapanan', K.length, K.length ? 'ort. ' + yf1(ort(K)) : '—', 'arti'); kutu('Zararla kapanan', Z.length, Z.length ? 'ort. ' + yf1(ort(Z)) : '—', 'eksi');
    L.forEach((r) => { const x = E('div'), a = E('span', '', r.kod), g = E('b', r.getiri > 0 ? 'arti' : r.getiri < 0 ? 'eksi' : '', yf1(r.getiri)); if (r.kismi) a.append(E('small', '', ' bir bölümü')); x.append(a, E('em', '', gunAd(r.gun)), g); u.append(x); });
    el.replaceChildren(E('h3', 'sg-gb', 'Kapanan işlemler, son 6 ay'), T, u, E('p', 'sg-not', 'Kayıt 25 Aralık 2026\'da başladı. Yüzdeler her işlemin kendi alış ve satış farkıdır, pozisyon büyüklüğü hesaba katılmaz; bu yüzden portföyün getirisi değildir. Zararla kapananlar da yazılır. Al ya da sat önerisi değildir.'));
  };
  window.SG_PORTFOY_ALT = (el, N, A, S) => { const a = E('div'), b = E('div'), c = E('div'), e = E('div'); el.replaceChildren(a, e, b, c); window.SG_GETIRI(a, N); window.SG_SATIS(e, S); window.SG_TASLAR(b, N); window.SG_AYLAR(c, A, N); };
  const degisen = (d) => {
    const x = E('div'), P = (v) => '%' + n1.format(v), onc = d.find((r) => r.onceki_zaman), u = E('ul', 'sg-dg'), ek = (m) => u.append(E('li', '', m)); x.append(E('h3', 'sg-gb', 'Ne değişti?'));
    if (!onc) { x.append(E('p', 'sg-not', 'İlk kıyas bir sonraki portföy görüntüsüyle yazılır.')); return x; }
    const nk = d.find((r) => r.kod === 'NAKIT'), h = d.filter((r) => r !== nk), yeni = h.filter((r) => !r.onceki && r.agirlik), cik = h.filter((r) => r.onceki && !r.agirlik), fark = h.filter((r) => r.onceki && r.agirlik && Math.abs(r.agirlik - r.onceki) >= 0.5).sort((a, b) => Math.abs(b.agirlik - b.onceki) - Math.abs(a.agirlik - a.onceki)).slice(0, 5);
    if (yeni.length) ek('Yeni: ' + yeni.map((r) => r.kod + ' ' + P(r.agirlik)).join(', ')); if (cik.length) ek('Artık yok: ' + cik.map((r) => r.kod + ' (' + P(r.onceki) + ' idi)').join(', ')); if (nk && nk.onceki != null && Math.abs(nk.agirlik - nk.onceki) >= 0.1) ek('Nakit: ' + P(nk.onceki) + ' → ' + P(nk.agirlik)); fark.forEach((r) => ek(r.kod + ': ' + P(r.onceki) + ' → ' + P(r.agirlik)));
    if (!u.children.length) ek('Belirgin değişiklik yok.'); x.append(E('p', 'sg-not', onc.onceki_zaman + ' görüntüsüne göre. Ağırlık fiyat hareketiyle de değişir.'), u); return x;
  };
  dash.draw('portfoy', (el) => {
    const hepsi = al('portfoy'); if (!hepsi && dash.data('portfoy').status !== 'loading') return el.replaceChildren(E('p', 'sg-not', 'Portföy verisi yok. Portföyünün ekran görüntüsünü sohbete at, burada görünsün.')); if (!hepsi) return bekle(el, ['portfoy']); const d = hepsi.filter((r) => !r.tur || r.tur === 'agirlik'), v = d.filter((r) => r.agirlik || r.kod === 'NAKIT'), nk = d.find((r) => r.kod === 'NAKIT'), en = Math.max(...v.map((r) => r.agirlik)) || 1, l = E('div'), gt = E('div'), AD = {}; l.style.maxWidth = '760px';
    Object.values(window.SG_HISSE || {}).forEach((q) => q.forEach(([t, a]) => { AD[t] = a; }));
    v.forEach((r) => { const n = r === nk, x = E('div', 'sg-str'), a = E('span', 'ad', n ? 'Nakit' : r.kod), y = E('span', 'yol'), c = E('i'); if (AD[r.kod]) a.append(E('em', '', AD[r.kod])); c.style.left = 0; c.style.width = 100 * r.agirlik / en + '%'; if (!n) c.style.background = dash.colors[0]; y.append(c); x.append(a, y, E('b', '', '%' + n1.format(r.agirlik))); l.append(x); });
    el.replaceChildren(...[E('p', 'sg-not', 'Son güncelleme: ' + (d[0].zaman || '') + '. Ağırlıklar toplam portföye göredir.'), nk && window.SG_AGRESIF(nk.agirlik), degisen(d), l, gt].filter(Boolean)); window.SG_PORTFOY_ALT(gt, hepsi.filter((r) => r.tur === 'gecmis'), hepsi.filter((r) => r.tur === 'ay'), hepsi.filter((r) => r.tur === 'satis'));
  });

  dash.draw('karne', (el) => {
    const d = al('karne'); if (!d) return bekle(el, ['karne']); const o = d.find((r) => !r.kod) || {}, T = d.filter((r) => r.kod), ol = T.filter((r) => r.gun > 0 && r.fark != null), pf = (v) => (v > 0 ? '+' : v < 0 ? '−' : '') + n1.format(Math.abs(v)) + ' puan', yf = (v) => (v > 0 ? '+\u2060' : v < 0 ? '−\u2060' : '') + '%\u2060' + n1.format(Math.abs(v)), ort = (l) => l.reduce((a, r) => a + r.fark, 0) / l.length, renk = (v) => (v > 0 ? 'arti' : v < 0 ? 'eksi' : '');
    if (!ol.length) return el.replaceChildren(E('p', '', 'Karne ' + gunAd(o.basla) + ' kapanışında başladı. ' + T.length + ' hisse izleniyor.'), E('p', 'sg-not', 'İlk sonuçlar bir sonraki güncellemede yazılır.'));
    const gc = ol.filter((r) => r.fark > 0).length, ks = [E('p', '', gunAd(o.basla) + ' kapanışından beri listeye giren ' + ol.length + ' hissenin ' + gc + ' tanesi S&P 500\'ün önünde. Ortalama fark ' + pf(ort(ol)) + '.')], tb = E('div', 'sg-lid sg-kr'), sr = (c, h) => { const y = E('div', c); y.append(...h); tb.append(y); };
    sr('bas', ['', 'Hisse', 'Geçen', 'Ort. fark'].map((x) => E('span', '', x)));
    [['5 ve üstü puan', (r) => r.puan >= 5], ['4 puan, tabanlı', (r) => r.puan < 5 && r.taban], ['4 puan, tabansız', (r) => r.puan < 5 && !r.taban]].forEach(([ad, f]) => { const b = ol.filter(f); if (b.length) sr('', [E('span', 'ad', ad), E('b', '', b.length), E('b', '', b.filter((r) => r.fark > 0).length), E('b', renk(ort(b)), pf(ort(b)))]); }); ks.push(tb);
    const S = [...ol].sort((a, b) => b.fark - a.fark), sat = (r) => satir(r.kod, r.ad, [gunAd(r.giris) + ', ' + r.puan + ' puanla girdi. Hisse ' + yf(r.getiri) + ', S&P 500 ' + yf(r.spy), ...(r.bitti ? ['6 ayı doldu, sonuç kesin'] : r.cikti ? ['Listeden çıktı: ' + gunAd(r.cikti)] : []), ...(r.boz ? [['Trend bozuldu: ' + gunAd(r.boz), 'eksi']] : [])], pf(r.fark), renk(r.fark)), kis = !st.kar && S.length > 6;
    if (kis) ks.push(E('h3', 'sg-gb', 'En iyi 3'), ...S.slice(0, 3).map(sat), E('h3', 'sg-gb', 'En kötü 3'), ...S.slice(-3).map(sat)); else ks.push(E('h3', 'sg-gb', 'En iyiden en kötüye'), ...S.map(sat));
    if (kis) { const b = E('button', 'sg-hep', 'Hepsini göster (' + S.length + ')'); b.type = 'button'; b.onclick = () => { st.kar = true; dash.draw('karne'); }; ks.push(b); } el.replaceChildren(...ks);
  });

  dash.draw('dayanan', (el) => {
    const l = al('liderler'), V = dalV(); if (!l || !V || !V.spy) return bekle(el, ['liderler', 'dal_ana']);
    const f = [['a3', 'Son 3 ayda'], ['a1', 'Son 1 ayda'], ['h1', 'Son 1 haftada']].find(([k]) => V.spy[k] <= -1); if (!f) return el.replaceChildren(E('p', 'sg-not', 'S&P 500 son 1 hafta, 1 ay ve 3 ayda düşmüyor. Endeks düşünce burada dayanan hisseler çıkar.'));
    const b = l.filter((r) => r.dal && r.buyuyor && ['a1', 'a3', 'a6', f[0]].every((k) => r[k] > 0)).sort((x, y) => !!x.orta - !!y.orta || (y.guc || 0) - (x.guc || 0)), g = st.tum ? b : b.slice(0, 8), ks = [E('p', 'sg-gg', f[1] + ' S&P 500 ' + yz(V.spy[f[0]]) + '. Aynı sürede yükselen, kârı ve satışı hızlı büyüyen şirketler:')];
    ks.push(...(g.length ? g.map((r) => { const D = V.bul('d:' + r.dal); return satir(r.kod, r.ad, [(D ? D.ad + ', ' : '') + 'güç ' + (r.guc || '—') + (r.orta ? ', orta boy' : '')], yz(r[f[0]]), 'arti'); }) : [E('p', 'sg-not', 'Şu an şartları geçen yok.')]));
    if (!st.tum && b.length > 8) { const q = E('button', 'sg-hep', 'Hepsini göster (' + b.length + ')'); q.type = 'button'; q.onclick = () => { st.tum = true; dash.draw('dayanan'); }; ks.push(q); } el.replaceChildren(...ks);
  });

  dash.draw('sira_degisen', (el) => {
    const V = dalV(); if (!V) return bekle(el, ['dal_ana']); const l = V.A.filter((r) => r.a3 != null && r.h1 != null).map((r) => ({r, a3: r.a3, once: (1 + r.a3 / 100) / (1 + r.h1 / 100)}));
    l.forEach((x) => { x.y = sira(x, l, 'a3'); x.e = sira(x, l, 'once'); x.f = x.e - x.y; }); const c = [...l].sort((a, b) => b.f - a.f || a.y - b.y), k = E('div', 'sg-sd');
    const blok = (ad, d) => { const x = E('div'); x.append(E('h3', '', ad)); if (!d.length) x.append(E('p', 'sg-not', 'Belirgin değişen yok.')); d.forEach((q) => { const s = E('div', 'sg-hs'), a = E('span', 'ad', q.r.ad); a.append(E('em', '', q.r.ust + ', bu hafta ' + yz(q.r.h1))); s.append(a, E('b', q.f > 0 ? 'arti' : 'eksi', q.e + '. → ' + q.y + '.')); x.append(s); }); return x; };
    k.append(blok('En çok yükselenler', c.filter((q) => q.f >= 5).slice(0, 5)), blok('En çok düşenler', c.filter((q) => q.f <= -5).slice(-5).reverse())); el.replaceChildren(k);
  });
})();
