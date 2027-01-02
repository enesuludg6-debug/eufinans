(() => {
  const sakin = matchMedia('(prefers-reduced-motion: reduce)').matches, eu = document.querySelector('.eu'), kok = document.querySelector('.sg'), YAVAS = 'cubic-bezier(.16,.8,.2,1)';
  let url = null, cal = false, gizli = 0, no = 0;
  const bitir = () => { cal = false; eu.classList.remove('ac', 'oynar'); const f = eu.querySelector('.film'); if (f) { const a = f.animate([{opacity: 1}, {opacity: 0}], {duration: 700, fill: 'forwards'}); a.onfinish = () => f.remove(); setTimeout(() => f.remove(), 1200); } };
  const ac = async () => {
    if (cal && !acik) return; const sira = ++no; cal = true; const ad = 'acilis_' + (matchMedia('(min-width:1000px)').matches ? 'yatay' : 'dik'), son = setTimeout(() => sira === no && bitir(), 9000), kapat = () => { clearTimeout(son); if (sira === no) bitir(); };
    eu.querySelectorAll('.film').forEach((x) => x.remove()); eu.classList.remove('oynar'); eu.classList.add('ac'); void eu.offsetWidth;
    const al = (u) => Promise.race([fetch(u).then((r) => { if (!r.ok) throw 0; return r.blob(); }), new Promise((_, x) => setTimeout(x, 4000))]);
    try {
      url = url || URL.createObjectURL(new Blob([await al(ad + '.mp4')], {type: 'video/mp4'})); const v = document.createElement('video'); v.className = 'film'; v.muted = true; v.defaultMuted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.setAttribute('aria-hidden', 'true'); v.disableRemotePlayback = true; v.src = url; v.onended = kapat; eu.prepend(v);
      try { await v.play(); eu.classList.add('oynar'); }
      catch (e) { // Düşük güç modunda telefon videoyu başlatmaz: aynı film hareketli görsel olarak.
        v.remove(); const g = new Image(); g.className = 'film'; g.alt = ''; g.src = URL.createObjectURL(await al(ad + '.webp')); await g.decode().catch(() => {}); eu.prepend(g); eu.classList.add('oynar'); setTimeout(kapat, 3050);
      }
    } catch (e) { kapat(); }
  };
  let imza = null, dok = 0, bk = 0; const imzala = async () => (await Promise.all(['portfoy', 'karar', 'sektor'].map(async (a) => { const r = await fetch(a + '.json', {cache: 'no-cache'}); if (!r.ok) throw 0; return r.text(); }))).join('|');
  const tazele = async (don) => { if (document.hidden || bk) return; bk = 1; try { const y = await imzala(); if (!imza) imza = y; else if (y !== imza && !/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement.tagName) && (don || Date.now() - dok > 2e4)) location.reload(); } catch (e) {} bk = 0; };
  ['touchstart', 'scroll', 'keydown', 'pointerdown'].forEach((o) => addEventListener(o, () => { dok = Date.now(); }, {passive: true})); tazele(); setInterval(tazele, 18e4); document.addEventListener('visibilitychange', () => { if (!document.hidden) tazele(true); }); addEventListener('pageshow', (e) => { if (e.persisted) tazele(true); });
  let ara = 0; document.addEventListener('visibilitychange', () => { if (document.hidden) ara = Date.now(); else if (ara && Date.now() - ara > 18e5 && !/^(INPUT|SELECT)$/.test(document.activeElement.tagName)) location.reload(); });
  const H = document.documentElement, m = new Image(); m.alt = ''; let acik = false;
  const kapiAc = async () => {
    if (acik || !eu) return; acik = true; scrollTo(0, 0); eu.classList.remove('oynar'); eu.classList.add('ac');
    const o = document.createElement('div'), sil = () => { o.remove(); acik = false; }; o.id = 'acilir'; o.setAttribute('aria-hidden', 'true'); document.body.append(o); o.onclick = sil; const emniyet = setTimeout(sil, 6000);
    try { m.src = m.src || 'muhur3b.webp'; await Promise.race([m.decode(), new Promise((_, x) => setTimeout(x, 1500))]); } catch (e) { clearTimeout(emniyet); sil(); return ac(); }
    const i = document.createElement('i'), mk = document.createElement('div'), on = m.cloneNode(), ark = m.cloneNode(), V = Math.max(innerWidth, innerHeight), sure = {duration: 2000, easing: 'cubic-bezier(.3,.1,.2,1)', fill: 'both'}; ark.style.transform = 'rotateY(180deg)'; mk.append(on, ark); o.append(mk, i); setTimeout(ac, 1000);
    mk.animate([{transform: 'rotateY(-360deg) scale(.72)'}, {transform: 'rotateY(360deg) scale(1)', offset: .78}, {transform: 'rotateY(360deg) scale(1.9)'}], sure);
    [on, ark].forEach((x) => x.animate([{opacity: 0}, {opacity: 1, offset: .16}, {opacity: 1, offset: .78}, {opacity: 0}], sure));
    i.animate([{opacity: 0, transform: 'scale(.1)'}, {opacity: 1, transform: 'scale(1.5)', offset: .42}, {opacity: 0, transform: 'scale(5)'}], {duration: 1250, delay: 1120, easing: 'ease-out', fill: 'both'});
    o.animate([{'--ac': -.15 * V + 'px'}, {'--ac': .9 * V + 'px'}], {duration: 1150, delay: 1550, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'both'}); o.animate([{opacity: 1}, {opacity: 1, offset: .8}, {opacity: 0}], {duration: 2750, fill: 'both'}).onfinish = () => { clearTimeout(emniyet); sil(); };
  };
  if (eu && eu.classList.contains('ac')) {
    if (sakin || !Element.prototype.animate) eu.classList.remove('ac');
    else {
      m.src = 'muhur3b.webp'; try { CSS.registerProperty({name: '--ac', syntax: '<length-percentage>', inherits: true, initialValue: '-200px'}); } catch (e) { /* yoksa solarak açılır */ }
      if (!H.classList.contains('kilitli')) kapiAc();
      else { let film = false; const bak = () => { if (!H.classList.contains('kilitli')) { kg.disconnect(); kapiAc(); } else if (!film && document.getElementById('kapi')) { film = true; ac(); } }, kg = new MutationObserver(bak); kg.observe(H, {attributes: true, attributeFilter: ['class']}); kg.observe(document.querySelector('main'), {childList: true}); bak(); }
    }
  }
  if (sakin || !('IntersectionObserver' in window) || !Element.prototype.animate) return;
  const O = new Map(), G = new IntersectionObserver((l) => l.forEach((e) => { if (!e.isIntersecting) return; const f = O.get(e.target); G.unobserve(e.target); O.delete(e.target); if (f) f(); }), {threshold: .3, rootMargin: '0px 0px -7% 0px'});
  const kur = (el, an, izle) => { const A = an.map(([x, k, s]) => { const a = x.animate(k, {fill: 'backwards', easing: YAVAS, ...s}); a.pause(); return a; }); O.set(izle || el, () => A.forEach((a) => a.play())); G.observe(izle || el); };
  const ekle = (el, f) => { const o = O.get(el); O.set(el, () => { if (o) o(); f(); }); G.observe(el); };
  const say = (el, ms = 1300) => { const n = el.firstChild; if (!n || n.nodeType !== 3) return; const t = n.data, m = /^(\D*)(\d[\d.]*)(?:,(\d+))?(.*)$/s.exec(t); if (!m) return; const o = (m[3] || '').length, h = +(m[2].replace(/\./g, '') + '.' + (m[3] || 0)), t0 = performance.now(); const b = (z) => { const u = Math.min(1, (z - t0) / ms), e = 1 - Math.pow(1 - u, 4); if (u >= 1) { n.data = t; return; } n.data = m[1] + (h * e).toFixed(o).replace('.', ',') + m[4]; requestAnimationFrame(b); }; requestAnimationFrame(b); };
  try { CSS.registerProperty({name: '--d', syntax: '<number>', inherits: true, initialValue: '0'}); } catch (e) { /* eski tarayıcı: halka dolu gelir */ }
  const ciz = (l, s) => { l.setAttribute('pathLength', 1); return [l, [{strokeDasharray: '1 1', strokeDashoffset: 1}, {strokeDasharray: '1 1', strokeDashoffset: 0}], s]; }, gel = (x, s) => [x, [{opacity: 0}, {}], {duration: 600, ...s}], buyu = (x, s) => { x.style.transformBox = 'fill-box'; x.style.transformOrigin = 'center'; return [x, [{opacity: 0, transform: 'scale(0)'}, {opacity: 1, transform: 'scale(1.35)', offset: .7}, {transform: 'scale(1)'}], {duration: 650, ...s}]; };
  const KUR = [
    ['.sg-str', (r) => { const i = r.querySelector('.yol i'), b = r.querySelector(':scope>b'); if (!i) return; const eksi = i.classList.contains('eksi'); i.style.transformOrigin = eksi ? '100% 50%' : '0 50%'; kur(r, [[i, [{transform: 'scaleX(0)'}, {transform: 'scaleX(1)'}], {duration: 1100}], ...(b ? [[b, [{opacity: 0, transform: 'translateX(' + (eksi ? 14 : -14) + 'px)'}, {}], {duration: 800, delay: 150}]] : [])]); }],
    ['.sg-hs>b[data-dolu]', (b) => { const u = b.querySelector('u'), d = +b.style.getPropertyValue('--d'); kur(b, [[b, [{'--d': 0}, {'--d': d}], {duration: 1400}], [b, [{transform: 'scale(.8)', opacity: .2}, {}], {duration: 700}]]); if (u) ekle(b, () => say(u, 1200)); }],
    ['.sg-kt b,.sg-ag .bas b,.sg-pg b,.sg-ag .alt b', (b) => { kur(b, [[b, [{opacity: 0, transform: 'translateY(16px)'}, {}], {duration: 700}]]); ekle(b, () => say(b, 1600)); }],
    ['.sg-ag .cub i,.sg-km .cub i,.sg-nt .cub i', (i) => { i.style.transformOrigin = '0 50%'; kur(i, [[i, [{transform: 'scaleX(0)'}, {transform: 'scaleX(1)'}], {duration: 1400}]], i.parentElement); }],
    ['.sg-kb', (k) => { const i = k.querySelector('i'); if (i) kur(k, [[i, [{left: '0%'}, {left: i.style.left}], {duration: 1700}]]); }],
    ['.sg-ag .hv img', (g) => kur(g, [[g, [{opacity: 0, transform: 'perspective(1100px) translateY(50px) rotateY(-900deg) scale(.45)'}, {opacity: 1, offset: .25}, {opacity: 1, transform: 'perspective(1100px) translateY(0) rotateY(0) scale(1)'}], {duration: 2300, easing: 'cubic-bezier(.12,.7,.15,1)'}]])],
    ['.sg-gt svg', (s) => { const L = [...s.querySelectorAll('line')].filter((l) => l.style.strokeLinecap === 'round'), n = L.length, an = []; L.forEach((l, i) => { const biz = i === n - 1, t = biz ? 500 : i * 130, su = biz ? 1900 : 1000; an.push(ciz(l, {duration: su, delay: t, easing: biz ? 'cubic-bezier(.5,0,.15,1)' : YAVAS})); let e = l.nextElementSibling; while (e && e.tagName !== 'line') { an.push(e.tagName === 'circle' ? buyu(e, {delay: t + su - 150}) : gel(e, {delay: t + su - 50})); e = e.nextElementSibling; } }); kur(s, an); }],
    ['#harita svg', (s) => { const N = [...s.querySelectorAll('g circle,g rect')], K = N.map((x) => x.getBBox()), W = s.getBBox(), ox = W.x + W.width / 2, oy = W.y + W.height / 2, en = Math.hypot(W.width, W.height) / 2; kur(s, [...N.map((x, i) => { const t = 1100 * Math.hypot(K[i].x - ox, K[i].y - oy) / en; return x.tagName === 'circle' ? buyu(x, {delay: t}) : gel(x, {delay: t}); }), ...[...s.querySelectorAll('text.g')].map((x) => gel(x, {delay: 1100}))]); }, .12],
    ['#yon_gecmis .sg-cz svg,.sg-tb svg', (s) => kur(s, [[s, [{clipPath: 'inset(0 100% 0 0)'}, {clipPath: 'inset(0 0 0 0)'}], {duration: s.closest('.sg-tb') ? 1200 : 2000, easing: 'cubic-bezier(.4,0,.2,1)'}]])],
    ['.sg-yonad', (h) => kur(h, [[h, [{opacity: 0, transform: 'translateY(44px)', filter: 'blur(9px)'}, {opacity: 1, transform: 'none', filter: 'blur(0)'}], {duration: 1200}]])]
  ];
  const uzun = new IntersectionObserver((l) => l.forEach((e) => { if (e.isIntersecting) { const f = O.get(e.target); uzun.unobserve(e.target); O.delete(e.target); if (f) f(); } }), {threshold: 0, rootMargin: '0px 0px -30% 0px'});
  const tara = () => KUR.forEach(([s, f, u]) => kok.querySelectorAll(s).forEach((x) => { if (x.dataset.hr) return; if (x.tagName === 'IMG' && !x.complete) return; x.dataset.hr = 1; f(x); if (u && O.has(x)) { G.unobserve(x); uzun.observe(x); } }));
  let bek = 0; new MutationObserver(() => { bek = bek || requestAnimationFrame(() => { bek = 0; tara(); }); }).observe(kok, {childList: true, subtree: true}); tara();
  document.addEventListener('visibilitychange', () => { if (document.hidden) gizli = Date.now(); else if (gizli && Date.now() - gizli > 3e5 && scrollY < 300 && !H.classList.contains('kilitli')) kapiAc(); });
  addEventListener('pageshow', (e) => { if (e.persisted && scrollY < 300 && !H.classList.contains('kilitli')) kapiAc(); });
})();
