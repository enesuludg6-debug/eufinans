(() => {
  const ANAHTAR = 'eupano_kapi', K = document.documentElement, E = (t, c, m) => { const x = document.createElement(t); if (c) x.className = c; if (m != null) x.textContent = m; return x; }, coz64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)), yap64 = (b) => btoa(String.fromCharCode(...new Uint8Array(b)));
  const duz = (s) => s.toLocaleUpperCase('tr').replace(/[ÇĞİÖŞÜÂÎÛ]/g, (c) => ({Ç: 'C', Ğ: 'G', İ: 'I', Ö: 'O', Ş: 'S', Ü: 'U', Â: 'A', Î: 'I', Û: 'U'}[c])).replace(/[^A-Z0-9]/g, '');
  const ac = async (z, h) => JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name: 'AES-GCM', iv: coz64(z.iv)}, h, coz64(z.d)))), al = (ham) => crypto.subtle.importKey('raw', ham, 'AES-GCM', false, ['decrypt']);
  const turet = async (s, b) => crypto.subtle.deriveBits({name: 'PBKDF2', hash: 'SHA-256', salt: coz64(b.tuz), iterations: b.tur}, await crypto.subtle.importKey('raw', new TextEncoder().encode(duz(s)), 'PBKDF2', false, ['deriveBits']), 256);
  let coz, red; const anahtar = new Promise((a, b) => { coz = a; red = b; }); anahtar.catch(() => {});
  window.SG_OKU = async (ad) => { const r = await fetch(ad + '.json', {cache: 'no-cache'}); if (!r.ok) throw new Error(r.status); const j = await r.json(); return j && j.kilit ? ac(j, await anahtar) : j; };
  const gir = (h) => { K.classList.remove('kilitli'); const k = document.getElementById('kapi'); if (k) k.remove(); coz(h); };
  const kapi = (b, eski) => {
    const k = E('form'), g = E('input', 'sg-ara'), d = E('button', '', 'Gir'), n = E('p', 'sg-not'), hv = E('div', 'hv'); k.id = 'kapi'; g.type = 'text'; g.id = 'kapi_g'; g.placeholder = 'Haftanın şifresi'; g.autocomplete = 'off'; g.spellcheck = false; g.setAttribute('autocapitalize', 'characters'); d.type = 'submit'; n.setAttribute('role', 'status');
    if (window.SG_HAYVAN) hv.innerHTML = window.SG_HAYVAN[3].svg; const et = E('label', '', eski ? 'Yeni hafta, yeni şifre' : 'Bu pano üyelere özel'); et.htmlFor = 'kapi_g';
    k.append(hv, E('h1', '', 'EU Finans üye panosu'), et, E('p', 'sg-not', b.hafta + ' haftasının şifresi WhatsApp grubunda. Bir kez yaz, hafta boyunca bu cihazda hatırlanır.'), g, d, n);
    k.onsubmit = async (e) => { e.preventDefault(); if (!duz(g.value)) return g.focus(); d.disabled = true; n.textContent = 'Kontrol ediliyor'; try { const ham = await turet(g.value, b), h = await al(ham); await ac(b.kontrol, h); try { localStorage.setItem(ANAHTAR, JSON.stringify({surum: b.surum, a: yap64(ham)})); } catch (x) {} gir(h); } catch (x) { d.disabled = false; n.textContent = window.crypto && crypto.subtle ? 'Şifre tutmadı. Gruptaki son şifreyi, harfiyle rakamıyla aynen yaz.' : 'Bu tarayıcı şifreyi açamıyor. Panoyu Safari ya da Chrome ile aç.'; g.focus(); } };
    document.querySelector('main').prepend(k);
  };
  (async () => {
    let b = null; try { const r = await fetch('kilit.json', {cache: 'no-cache'}); if (r.ok) b = await r.json(); } catch (e) {}
    if (!b || !b.surum) { K.classList.remove('kilitli'); return red(new Error('kilit yok')); }
    let s = null; try { s = JSON.parse(localStorage.getItem(ANAHTAR)); } catch (e) {}
    if (s && s.surum === b.surum) try { const h = await al(coz64(s.a)); await ac(b.kontrol, h); return gir(h); } catch (e) {}
    kapi(b, !!s);
  })();
})();
