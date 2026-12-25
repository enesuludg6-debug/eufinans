window.SG_UYE = true;
window.dash = (() => {
  const C = {}, V = {}, D = {sektor: 'loading', yon: 'loading', gundem: 'loading', liderler: 'loading', taban: 'loading', karne: 'loading'}, YER = {gundem: 'gundem', liderler: 'liderler', taban: 'taban', karne: 'karne', dallar: 'sektor', dal_ana: 'sektor', dal_harita: 'sektor', yon_ozet_av: 'yon', yon_gun_av: 'yon'};
  const ciz = (n) => document.querySelectorAll('[data-draw="' + n + '"]').forEach((e) => { try { C[n] && C[n](e); } catch (h) { console.error(n, h); } });
  const hepsi = () => Object.keys(C).forEach(ciz);
  const al = async (ad) => {
    try { const j = await window.SG_OKU(ad); Object.assign(V, j.rows ? {[ad]: j.rows} : j); D[ad] = 'ok'; } catch (e) { D[ad] = 'error'; }
    if (ad === 'sektor') document.getElementById('zaman').textContent = V.dallar ? V.dallar[0].zaman + ' (Türkiye saati)' : 'okunamadı, sayfayı yenile';
    hepsi();
  };
  document.fonts.ready.then(hepsi); al('sektor'); al('yon'); al('gundem'); al('liderler'); al('taban'); al('karne');
  let en = innerWidth; addEventListener('resize', () => { if (innerWidth !== en) { en = innerWidth; hepsi(); } });
  return {colors: ['var(--mavi)'], draw: (n, f) => { if (f) C[n] = f; ciz(n); }, onData: (f) => f(),
    data: (i) => { const s = YER[i] ? D[YER[i]] : 'missing'; return {status: s, data: s === 'ok' ? V[i] : null}; }};
})();
