(async () => {
  const el = document.getElementById('portfoy_ic'), E = (t, c, m) => { const x = document.createElement(t); if (c) x.className = c; if (m != null) x.textContent = m; return x; };
  const nf = new Intl.NumberFormat('tr-TR', {minimumFractionDigits: 1, maximumFractionDigits: 1}), n2 = new Intl.NumberFormat('tr-TR', {minimumFractionDigits: 1, maximumFractionDigits: 2}), AD = {};
  Object.values(window.SG_HISSE || {}).forEach((l) => l.forEach(([t, a]) => { AD[t] = a; }));
  let d; try { d = await window.SG_OKU('portfoy'); } catch (e) { return el.replaceChildren(E('p', 'sg-not', 'Portföy şu an okunamıyor.')); }
  if (!d.satirlar.length) return el.replaceChildren(E('p', 'sg-not', 'Portföy bir sonraki güncellemede burada olacak.'));
  window.SG_PZ = d.islem || d.zaman; dash.draw('hosgeldin');
  let en2 = []; try { en2 = (await window.SG_OKU('sektor')).dallar; } catch (e) { en2 = []; }
  const Y = (k) => (en2.find((r) => r.ing === k) || {}).ytd;
  const ks = [E('p', 'sg-not', 'Son güncelleme: ' + (d.islem || d.zaman) + '. ' + (d.islem ? 'Satış işlendi, öteki ağırlıklar ve getiri ' + d.zaman.replace(/ [\d.]+$/, '') + ' kapanışındaki gibidir.' : 'Ağırlıklar toplam portföye göredir.'))], py = +(([...(d.gecmis || [])].filter((r) => r.ytd != null).pop() || {}).gun || '0').slice(0, 4), bu = window.SG_YIL(), sy = en2[0] && +(window.SG_SEANS(en2[0].zaman) || '0').slice(0, 4), yeniYil = py && py < bu, G = [...(yeniYil ? [] : [['Günlük getiri', d.gun]]), ...(yeniYil ? (sy < bu ? [[bu + ', portföyümüz', 0]] : []) : [[bu + ' başından beri, portföyümüz', d.ytd]]), ...(d.ytd != null && !yeniYil && sy === bu ? [['S&P 500', Y('SPY')], ['Nasdaq 100', Y('QQQ')]] : [])].filter((x) => x[1] != null);
  const nkt = d.satirlar.find((r) => r.kod === 'NAKIT'), ag = nkt && window.SG_AGRESIF && window.SG_AGRESIF(nkt.agirlik); if (ag) ks.push(ag);
  if (G.length) { const k = E('div', 'sg-olcu sg-pg'); G.forEach(([a, v]) => { const x = E('div'); x.append(E('span', '', a), E('b', v > 0 ? 'sg-iyi' : v < 0 ? 'sg-kotu' : '', (v > 0 ? '+' : v < 0 ? '−' : '') + '%' + n2.format(Math.abs(v)))); k.append(x); }); ks.push(k); if (d.ytd != null && sy === bu && Y('SPY') != null) { const n = E('p', 'sg-not', 'Endeksler ' + en2[0].zaman + ' verisiyle, temettü hariç. S&P 500 için SPY, Nasdaq 100 için QQQ fonu.'); ks.push(n); } }
  if (yeniYil) ks.push(E('p', 'sg-not', bu + ' getirisi %0’dan başlar, yılın ilk portföy güncellemesiyle yazılır. ' + py + ' getirimiz aşağıda, Geçmiş yıllar bölümünde.'));
  const en = Math.max(...d.satirlar.map((r) => r.agirlik)) || 1, l = E('div', 'sg-pl');
  d.satirlar.forEach((r) => { const nk = r.kod === 'NAKIT', x = E('div', 'sg-str'), a = E('span', 'ad', nk ? 'Nakit' : r.kod), y = E('span', 'yol'), c = E('i'); if (AD[r.kod]) a.append(E('em', '', AD[r.kod])); a.append(window.SG_MALIYET ? window.SG_MALIYET(r) : ''); c.style.left = 0; c.style.width = (100 * r.agirlik) / en + '%'; if (!nk) c.style.background = 'var(--mavi)'; y.append(c); x.append(a, y, E('b', '', '%' + nf.format(r.agirlik))); l.append(x); });
  const gt = E('div'); ks.push(l, gt); el.replaceChildren(...ks);
  gt.dataset.draw = 'getiri'; dash.draw('getiri', (x) => window.SG_PORTFOY_ALT && window.SG_PORTFOY_ALT(x, d.gecmis, d.aylar, d.satislar, d.yillar));
})();
