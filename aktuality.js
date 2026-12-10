/* Aktuality na hlavní stránce. Data: aktuality/data.json (spravuje se přes sprava.html). */
(function () {
  var sec = document.getElementById('aktuality');
  if (!sec || !window.fetch) return;
  var grid = sec.querySelector('.ak-grid'), more = sec.querySelector('.ak-more');
  var NA_START = 7, KROK = 6, shown = 0, list = [];
  var MES = ['ledna', 'února', 'března', 'dubna', 'května', 'června', 'července', 'srpna', 'září', 'října', 'listopadu', 'prosince'];

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function datum(d) { var p = String(d || '').split('-'); if (p.length < 3) return d || ''; return (+p[2]) + '. ' + MES[+p[1] - 1] + ' ' + p[0]; }
  function kratce(d) { var p = String(d || '').split('-'); return p.length < 3 ? '' : (+p[2]) + '. ' + (+p[1]) + '.'; }
  function perex(t) { t = String(t || '').replace(/\s+/g, ' ').trim(); return t.length > 170 ? t.slice(0, 165).replace(/\s+\S*$/, '') + '…' : t; }

  // text: prázdný řádek = nový odstavec, odkazy se samy proklikají (vše přes DOM, žádné vkládání HTML)
  function text(box, t) {
    String(t || '').split(/\n\s*\n/).forEach(function (odst) {
      odst = odst.trim(); if (!odst) return;
      var p = el('p');
      odst.split('\n').forEach(function (radek, i) {
        if (i) p.appendChild(document.createElement('br'));
        radek.split(/(https?:\/\/[^\s<]+[^\s<.,;:!?)\]])/).forEach(function (kus, j) {
          if (j % 2) { var a = el('a', null, kus.replace(/^https?:\/\/(www\.)?/, '')); a.href = kus; a.target = '_blank'; a.rel = 'noopener'; p.appendChild(a); }
          else if (kus) p.appendChild(document.createTextNode(kus));
        });
      });
      box.appendChild(p);
    });
  }

  function karta(c, i) {
    var a = el('a', 'ak-card' + (i === 0 ? ' ak-first' : '') + (c.fotky && c.fotky.length ? '' : ' ak-nofoto'));
    a.href = '#aktualita-' + c.id;
    a.addEventListener('click', function (e) { e.preventDefault(); otevri(c, true); });
    var fig = el('div', 'ak-img');
    if (c.fotky && c.fotky.length) {
      var im = el('img'); im.src = c.fotky[0]; im.alt = c.nadpis || ''; im.loading = 'lazy'; im.decoding = 'async'; fig.appendChild(im);
      if (c.fotky.length > 1) fig.appendChild(el('span', 'ak-cnt', '+' + (c.fotky.length - 1) + ' foto'));
    } else {
      var d = String(c.datum || '').split('-');
      fig.appendChild(el('span', 'ak-big', kratce(c.datum)));
      fig.appendChild(el('span', 'ak-yr', d[0] || ''));
    }
    a.appendChild(fig);
    var b = el('div', 'ak-body');
    var t = el('time', 'ak-date', datum(c.datum)); t.dateTime = c.datum; b.appendChild(t);
    b.appendChild(el('h3', 'ak-title', c.nadpis || ''));
    var pr = perex(c.text); if (pr) b.appendChild(el('p', 'ak-ex', pr));
    b.appendChild(el('span', 'ak-go', 'Číst dál'));
    a.appendChild(b);
    return a;
  }

  function dalsi(n) {
    var f = document.createDocumentFragment();
    list.slice(shown, shown + n).forEach(function (c, k) { f.appendChild(karta(c, shown + k)); });
    shown = Math.min(list.length, shown + n); grid.appendChild(f);
    more.hidden = shown >= list.length;
  }
  more.addEventListener('click', function () { dalsi(KROK); });

  /* ---------- detail ---------- */
  var dlg = document.getElementById('akDlg'), dIn = dlg.querySelector('.akd-in'), last = null, fi = 0, cur = null;
  dlg.setAttribute('data-lenis-prevent', '');
  function zavri(zpet) {
    if (!dlg.classList.contains('on')) return;
    dlg.classList.remove('on'); dlg.setAttribute('aria-hidden', 'true'); document.documentElement.classList.remove('ak-lock');
    if (window.fnLenis && window.fnLenis.start) window.fnLenis.start();
    if (zpet !== false && /^#aktualita-/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search + '#aktuality');
    if (last) try { last.focus({ preventScroll: true }); } catch (e) {}
  }
  function foto(i) {
    if (!cur || !cur.fotky.length) return;
    fi = (i + cur.fotky.length) % cur.fotky.length;
    var big = dIn.querySelector('.akd-big img'); big.src = cur.fotky[fi];
    dIn.querySelectorAll('.akd-th button').forEach(function (b, k) { b.classList.toggle('on', k === fi); b.setAttribute('aria-current', k === fi ? 'true' : 'false'); });
    var n = dIn.querySelector('.akd-n'); if (n) n.textContent = (fi + 1) + ' / ' + cur.fotky.length;
  }
  function otevri(c, push) {
    cur = c; fi = 0; last = document.activeElement; dIn.textContent = '';
    var x = el('button', 'akd-x'); x.type = 'button'; x.setAttribute('aria-label', 'Zavřít'); x.innerHTML = '<span></span><span></span>'; x.addEventListener('click', function () { zavri(); });
    dIn.appendChild(x);
    if (c.fotky && c.fotky.length) {
      var big = el('div', 'akd-big'), im = el('img'); im.alt = c.nadpis || ''; big.appendChild(im);
      if (c.fotky.length > 1) {
        ['prev', 'next'].forEach(function (s) {
          var b = el('button', 'akd-' + s); b.type = 'button'; b.setAttribute('aria-label', s === 'prev' ? 'Předchozí fotka' : 'Další fotka');
          b.addEventListener('click', function () { foto(fi + (s === 'prev' ? -1 : 1)); }); big.appendChild(b);
        });
        big.appendChild(el('span', 'akd-n'));
        var sx = 0; big.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
        big.addEventListener('touchend', function (e) { var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) foto(fi + (dx < 0 ? 1 : -1)); });
      }
      dIn.appendChild(big);
      if (c.fotky.length > 1) {
        var th = el('div', 'akd-th');
        c.fotky.forEach(function (f, k) { var b = el('button'); b.type = 'button'; b.setAttribute('aria-label', 'Fotka ' + (k + 1)); var i2 = el('img'); i2.src = f; i2.alt = ''; i2.loading = 'lazy'; b.appendChild(i2); b.addEventListener('click', function () { foto(k); }); th.appendChild(b); });
        dIn.appendChild(th);
      }
    }
    var tx = el('div', 'akd-txt');
    var t = el('time', 'ak-date', datum(c.datum)); t.dateTime = c.datum; tx.appendChild(t);
    var h = el('h2', 'akd-h', c.nadpis || ''); h.id = 'akDlgT'; tx.appendChild(h);
    text(tx, c.text); dIn.appendChild(tx);
    foto(0);
    dlg.classList.add('on'); dlg.setAttribute('aria-hidden', 'false'); document.documentElement.classList.add('ak-lock'); dlg.scrollTop = 0;
    if (window.fnLenis && window.fnLenis.stop) window.fnLenis.stop();
    if (push) history.replaceState(null, '', location.pathname + location.search + '#aktualita-' + c.id);
    setTimeout(function () { x.focus({ preventScroll: true }); }, 30);
  }
  dlg.addEventListener('click', function (e) { if (e.target === dlg) zavri(); });
  document.addEventListener('keydown', function (e) {
    if (!dlg.classList.contains('on')) return;
    if (e.key === 'Escape') zavri();
    else if (e.key === 'ArrowLeft') foto(fi - 1);
    else if (e.key === 'ArrowRight') foto(fi + 1);
    else if (e.key === 'Tab') { // fokus zůstává v detailu
      var f = dlg.querySelectorAll('button, a[href]'); if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  function zHashe() {
    var m = location.hash.match(/^#aktualita-(.+)$/); if (!m) return zavri(false);
    var id = decodeURIComponent(m[1]); for (var i = 0; i < list.length; i++) if (list[i].id === id) return otevri(list[i], false);
  }
  window.addEventListener('hashchange', zHashe);

  fetch('aktuality/data.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (d) {
    list = ((d && d.clanky) || []).filter(function (c) { return c && c.nadpis; }).map(function (c) { c.fotky = c.fotky || []; return c; })
      .sort(function (a, b) { return a.datum < b.datum ? 1 : a.datum > b.datum ? -1 : 0; });
    if (!list.length) return;
    sec.hidden = false; dalsi(NA_START); zHashe();
    if (window.ScrollTrigger && window.ScrollTrigger.refresh) setTimeout(function () { window.ScrollTrigger.refresh(); }, 50);
  }).catch(function () {});
})();
