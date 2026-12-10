/* Správa aktualit. Ukládá přímo do GitHub repozitáře webu přes GitHub API.
   Klíč (fine-grained token jen pro tento repozitář, Contents: read & write) je v aktuality/klic.json
   zašifrovaný heslem (PBKDF2-SHA256 600 000× + AES-GCM). Bez hesla je k ničemu. */
(function () {
  'use strict';
  var OWNER = 'kusnirfxcr-gif', REPO = 'fitness-nautilus', BRANCH = 'main';
  var DATA = 'aktuality/data.json', LISTA = 'aktuality.json', KLIC = 'aktuality/klic.json';
  var API = 'https://api.github.com/repos/' + OWNER + '/' + REPO;
  var RAW = 'https://raw.githubusercontent.com/' + OWNER + '/' + REPO + '/' + BRANCH + '/';
  var ITER = 600000, MAXPX = 1600;

  var $ = function (id) { return document.getElementById(id); };
  var token = null, klic = null, clanky = [], lista = {}, ed = null, pollT = null;

  /* ---------- pomocné ---------- */
  function show(v) { ['vLogin', 'vSetup', 'vApp'].forEach(function (x) { $(x).hidden = x !== v; }); $('odhlasit').hidden = v !== 'vApp'; }
  function msg(id, t, cls) { var m = $(id); m.textContent = t || ''; m.className = 'msg' + (cls ? ' ' + cls : ''); }
  function toast(t, err, link) {
    var e = $('toast'); e.textContent = t; e.className = 'toast' + (err ? ' err' : ''); e.hidden = !t;
    if (link) { e.appendChild(document.createTextNode(' ')); var a = document.createElement('a'); a.href = link; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Zobrazit na webu →'; e.appendChild(a); }
  }
  function busy(btn, on, txt) { if (!btn) return; if (on) { btn.dataset.t = btn.textContent; btn.textContent = txt || 'Ukládám…'; btn.disabled = true; } else { btn.textContent = btn.dataset.t || btn.textContent; btn.disabled = false; } }
  function b64(buf) { var s = '', u = new Uint8Array(buf), i; for (i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); }
  function unb64(s) { var b = atob(s.replace(/\s/g, '')), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function slug(t) { return String(t || '').normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48).replace(/-+$/, '') || 'aktualita'; }
  function dnes() { var d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); }
  function hezkeDatum(d) { var p = String(d).split('-'); return p.length === 3 ? (+p[2]) + '. ' + (+p[1]) + '. ' + p[0] : d; }
  function rnd() { return Math.random().toString(36).slice(2, 7); }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }

  /* ---------- šifrování klíče ---------- */
  function odvod(heslo, salt, iter) {
    return crypto.subtle.importKey('raw', new TextEncoder().encode(heslo), 'PBKDF2', false, ['deriveKey']).then(function (k) {
      return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: salt, iterations: iter, hash: 'SHA-256' }, k, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    });
  }
  function zamkni(tok, heslo) {
    var salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
    return odvod(heslo, salt, ITER).then(function (k) { return crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, k, new TextEncoder().encode(tok)); })
      .then(function (ct) { return { v: 1, kdf: 'PBKDF2-SHA256', iter: ITER, salt: b64(salt), iv: b64(iv), ct: b64(ct) }; });
  }
  function odemkni(k, heslo) {
    return odvod(heslo, unb64(k.salt), k.iter || ITER).then(function (key) { return crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(k.iv) }, key, unb64(k.ct)); })
      .then(function (pt) { return new TextDecoder().decode(pt); });
  }

  /* ---------- GitHub API ---------- */
  function gh(path, opt, tok) {
    opt = opt || {};
    var h = { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', Authorization: 'Bearer ' + (tok || token) };
    if (opt.body) h['Content-Type'] = 'application/json';
    return fetch(API + path, { method: opt.method || 'GET', headers: h, body: opt.body ? JSON.stringify(opt.body) : undefined, cache: 'no-store' })
      .catch(function () { throw new Error('Nejde se spojit s GitHubem. Zkontroluj internet a zkus to znovu.'); })
      .then(function (r) {
        if (r.status === 404 && opt.ok404) return null;
        if (r.ok) return r.status === 204 ? null : r.json();
        return r.json().catch(function () { return {}; }).then(function (j) {
          var e = new Error(r.status === 401 ? 'Klíč z GitHubu neplatí nebo vypršel. V Nastavení vlož nový.'
            : (r.status === 403 || r.status === 404) ? 'Klíč nemá oprávnění zapisovat do repozitáře ' + REPO + '. Zkontroluj, že má Contents: Read and write.'
            : 'GitHub vrátil chybu ' + r.status + (j.message ? ': ' + j.message : ''));
          e.status = r.status; throw e;
        });
      });
  }
  function nactiSoubor(path, ref) {
    return gh('/contents/' + path + '?ref=' + encodeURIComponent(ref || BRANCH), { ok404: true }).then(function (j) {
      if (!j) return null;
      if (j.content) return new TextDecoder().decode(unb64(j.content));
      return gh('/git/blobs/' + j.sha).then(function (b) { return new TextDecoder().decode(unb64(b.content)); });
    });
  }
  /* jeden commit: přečte aktuální JSON, upraví ho, přidá fotky a smaže staré; při souběhu to zkusí znovu */
  function uloz(o) {
    var blobs = {};
    function pokus(n) {
      var base, data, res;
      return gh('/git/ref/heads/' + BRANCH).then(function (r) { base = r.object.sha; return gh('/git/commits/' + base); })
        .then(function (c) { data = c.tree.sha; return nactiSoubor(o.path, base); })
        .then(function (txt) {
          var cur = null; try { cur = txt ? JSON.parse(txt) : null; } catch (e) { cur = null; }
          res = o.mutate(cur) || {};
          var add = o.add || [];
          return add.reduce(function (p, f) {
            return p.then(function () {
              if (blobs[f.path]) return;
              return gh('/git/blobs', { method: 'POST', body: { content: f.b64, encoding: 'base64' } }).then(function (b) { blobs[f.path] = b.sha; });
            });
          }, Promise.resolve());
        })
        .then(function () { return gh('/git/blobs', { method: 'POST', body: { content: JSON.stringify(res.json, null, 1) + '\n', encoding: 'utf-8' } }); })
        .then(function (jb) {
          var tree = [{ path: o.path, mode: '100644', type: 'blob', sha: jb.sha }];
          (o.add || []).forEach(function (f) { tree.push({ path: f.path, mode: '100644', type: 'blob', sha: blobs[f.path] }); });
          (res.del || []).forEach(function (p) { if (/^aktuality\/foto\/[^/]+$/.test(p)) tree.push({ path: p, mode: '100644', type: 'blob', sha: null }); });
          return gh('/git/trees', { method: 'POST', body: { base_tree: data, tree: tree } });
        })
        .then(function (t) { return gh('/git/commits', { method: 'POST', body: { message: o.message, tree: t.sha, parents: [base] } }); })
        .then(function (c) { return gh('/git/refs/heads/' + BRANCH, { method: 'PATCH', body: { sha: c.sha, force: false } }); })
        .then(function () { return res.json; })
        .catch(function (e) {
          if (n < 2 && (e.status === 422 || e.status === 409)) return new Promise(function (ok) { setTimeout(ok, 800); }).then(function () { return pokus(n + 1); });
          if (e.status === 422 && res && res.del && res.del.length) { e.message = 'Nepovedlo se uložit, zkus to prosím znovu.'; }
          throw e;
        });
    }
    return pokus(0);
  }
  /* po uložení hlídá, kdy se změna objeví na veřejném webu */
  function hlidej(path, test, link) {
    clearInterval(pollT); var t0 = Date.now();
    pollT = setInterval(function () {
      if (Date.now() - t0 > 5 * 60000) { clearInterval(pollT); return; }
      fetch(path + '?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
        if (j && test(j)) { clearInterval(pollT); toast('Hotovo, už je to na webu.', false, link); }
      }).catch(function () {});
    }, 8000);
  }

  /* ---------- start ---------- */
  /* klíč se čte z GitHubu i z webu (jedno z nich může být chvíli po změně hesla ještě staré) */
  var klice = [];
  function stahni(u) { return fetch(u + '?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); }
  Promise.all([stahni(RAW + KLIC), stahni(KLIC)]).then(function (r) {
    klice = r.filter(function (k) { return k && k.ct; });
    if (klice.length > 1 && klice[0].ct === klice[1].ct) klice.length = 1;
    klic = klice[0] || null;
    if (klic) { show('vLogin'); setTimeout(function () { $('lHeslo').focus(); }, 50); } else show('vSetup');
  });
  function zkusKlice(heslo, i) {
    i = i || 0;
    return odemkni(klice[i], heslo).then(function (t) { klic = klice[i]; return t; }, function (e) { if (i + 1 < klice.length) return zkusKlice(heslo, i + 1); throw e; });
  }

  $('fLogin').addEventListener('submit', function (e) {
    e.preventDefault(); var b = e.submitter || this.querySelector('button');
    busy(b, true, 'Odemykám…'); msg('lMsg', '');
    zkusKlice($('lHeslo').value).then(function (t) { token = t; $('lHeslo').value = ''; return start(); })
      .catch(function (er) { msg('lMsg', er && er.message && token ? er.message : 'Špatné heslo.', 'err'); token = null; })
      .then(function () { busy(b, false); });
  });

  function overToken(t) {
    return gh('', {}, t).then(function (r) {
      if (!r || !r.permissions || !r.permissions.push) throw new Error('Klíč funguje, ale nemá právo zapisovat. Nastav Contents na Read and write.');
    });
  }
  $('fSetup').addEventListener('submit', function (e) {
    e.preventDefault(); var b = this.querySelector('button'), t = $('sToken').value.trim(), h = $('sHeslo').value;
    if (h.length < 12) return msg('sMsg', 'Heslo musí mít aspoň 12 znaků.', 'err');
    if (h !== $('sHeslo2').value) return msg('sMsg', 'Hesla se neshodují.', 'err');
    busy(b, true, 'Ověřuji klíč…'); msg('sMsg', '');
    overToken(t).then(function () { return zamkni(t, h); }).then(function (k) {
      token = t; klic = k; klice = [k];
      return uloz({ path: KLIC, message: 'Správa aktualit: nastavení klíče', mutate: function () { return { json: k }; } });
    }).then(function () { $('sToken').value = $('sHeslo').value = $('sHeslo2').value = ''; return start(); })
      .catch(function (er) { token = null; msg('sMsg', er.message, 'err'); })
      .then(function () { busy(b, false); });
  });

  $('odhlasit').addEventListener('click', function () { token = null; clanky = []; ed = null; clearInterval(pollT); $('fEd').hidden = true; toast(''); show(klic ? 'vLogin' : 'vSetup'); });

  function start() {
    return Promise.all([nactiSoubor(DATA), nactiSoubor(LISTA)]).then(function (r) {
      try { clanky = (JSON.parse(r[0] || '{}').clanky) || []; } catch (e) { clanky = []; }
      try { lista = JSON.parse(r[1] || '{}') || {}; } catch (e) { lista = {}; }
      show('vApp'); tab('tList'); vykresli(); naplnListu();
    });
  }

  /* ---------- záložky ---------- */
  function tab(id) {
    document.querySelectorAll('.tabs button').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.tab === id ? 'true' : 'false'); });
    document.querySelectorAll('.tab').forEach(function (t) { t.hidden = t.id !== id; });
  }
  document.querySelectorAll('.tabs button').forEach(function (b) { b.addEventListener('click', function () { tab(b.dataset.tab); }); });

  /* ---------- seznam ---------- */
  function serad() { clanky.sort(function (a, b) { return a.datum < b.datum ? 1 : a.datum > b.datum ? -1 : 0; }); }
  function vykresli() {
    serad(); var ul = $('list'); ul.textContent = '';
    if (!clanky.length) { ul.appendChild(el('li', 'muted', 'Zatím tu nic není. Přidej první aktualitu.')); return; }
    clanky.forEach(function (c) {
      var li = el('li', 'it'), th = el('div', 'th');
      if (c.fotky && c.fotky.length) { var im = el('img'); im.src = RAW + c.fotky[0]; im.alt = ''; im.loading = 'lazy'; th.appendChild(im); }
      else th.textContent = hezkeDatum(c.datum).split(' ').slice(0, 2).join(' ');
      var tx = el('div', 'tx'); tx.appendChild(el('b', null, c.nadpis)); tx.appendChild(el('span', null, hezkeDatum(c.datum) + (c.fotky && c.fotky.length ? ' · ' + c.fotky.length + ' foto' : '')));
      var bt = el('div', 'bt'), up = el('button', 'btn ghost sm', 'Upravit'), del = el('button', 'btn del sm', 'Smazat');
      up.type = del.type = 'button';
      up.addEventListener('click', function () { otevri(c); });
      var t = null;
      del.addEventListener('click', function () {
        if (!del.classList.contains('ask')) { del.classList.add('ask'); del.textContent = 'Opravdu smazat?'; t = setTimeout(function () { del.classList.remove('ask'); del.textContent = 'Smazat'; }, 4000); return; }
        clearTimeout(t); smaz(c, del);
      });
      bt.appendChild(up); bt.appendChild(del);
      li.appendChild(th); li.appendChild(tx); li.appendChild(bt); ul.appendChild(li);
    });
  }
  function smaz(c, btn) {
    busy(btn, true, 'Mažu…');
    uloz({ path: DATA, message: 'Aktualita smazána: ' + c.nadpis, mutate: function (d) {
      d = d && d.clanky ? d : { clanky: [] }; var del = [];
      d.clanky = d.clanky.filter(function (x) { if (x.id === c.id) { del = del.concat(x.fotky || []); return false; } return true; });
      return { json: d, del: del };
    } }).then(function (d) {
      clanky = d.clanky; vykresli(); if (ed && ed.id === c.id) zavri();
      toast('Smazáno. Z webu zmizí do 1–2 minut.');
      hlidej(DATA, function (j) { return !(j.clanky || []).some(function (x) { return x.id === c.id; }); });
    }).catch(function (e) { busy(btn, false); toast(e.message, true); });
  }

  /* ---------- editor ---------- */
  $('novy').addEventListener('click', function () { otevri(null); });
  $('eZrusit').addEventListener('click', zavri);
  function zavri() { ed = null; $('fEd').hidden = true; msg('eMsg', ''); }
  function otevri(c) {
    ed = { id: c ? c.id : null, fotky: (c && c.fotky || []).map(function (p) { return { path: p, url: RAW + p }; }) };
    $('edH').textContent = c ? 'Upravit aktualitu' : 'Nová aktualita';
    $('eUlozit').textContent = c ? 'Uložit změny' : 'Zveřejnit';
    $('eNadpis').value = c ? c.nadpis : ''; $('eDatum').value = c ? c.datum : dnes(); $('eText').value = c ? (c.text || '') : '';
    msg('eMsg', ''); fotky(); $('fEd').hidden = false; toast('');
    $('fEd').scrollIntoView({ behavior: 'smooth', block: 'start' }); setTimeout(function () { $('eNadpis').focus({ preventScroll: true }); }, 300);
  }
  function fotky() {
    var ul = $('fl'); ul.textContent = '';
    ed.fotky.forEach(function (f, i) {
      var li = el('li'), im = el('img'); im.src = f.url; im.alt = ''; li.appendChild(im);
      if (f.wait) li.appendChild(el('div', 'busy', 'Zpracovávám…'));
      var fb = el('div', 'fb');
      [['←', 'Posunout dopředu', function () { if (i > 0) { var x = ed.fotky.splice(i, 1)[0]; ed.fotky.splice(i - 1, 0, x); fotky(); } }],
       ['→', 'Posunout dozadu', function () { if (i < ed.fotky.length - 1) { var x = ed.fotky.splice(i, 1)[0]; ed.fotky.splice(i + 1, 0, x); fotky(); } }],
       ['✕', 'Odebrat fotku', function () { ed.fotky.splice(i, 1); fotky(); }]].forEach(function (a, k) {
        var b = el('button', k === 2 ? 'x' : null, a[0]); b.type = 'button'; b.title = a[1]; b.setAttribute('aria-label', a[1]); b.addEventListener('click', a[2]); fb.appendChild(b);
      });
      li.appendChild(fb); ul.appendChild(li);
    });
  }
  function zmensi(file) {
    var nacti = window.createImageBitmap ? createImageBitmap(file, { imageOrientation: 'from-image' }).catch(function () { return createImageBitmap(file); })
      : Promise.reject();
    return nacti.catch(function () {
      return new Promise(function (ok, ko) { var u = URL.createObjectURL(file), i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { ko(); }; i.src = u; });
    }).then(function (img) {
      var w = img.width, h = img.height, s = Math.min(1, MAXPX / Math.max(w, h));
      var c = document.createElement('canvas'); c.width = Math.round(w * s); c.height = Math.round(h * s);
      var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.imageSmoothingQuality = 'high'; x.drawImage(img, 0, 0, c.width, c.height);
      var url = c.toDataURL('image/jpeg', 0.84);
      return { url: url, b64: url.split(',')[1] };
    }, function () { throw new Error('Fotku „' + file.name + '“ neumím otevřít. Ulož ji jako JPG a zkus to znovu.'); });
  }
  function pridej(files) {
    files = Array.prototype.filter.call(files || [], function (f) { return /^image\//.test(f.type) || /\.(jpe?g|png|webp|gif|heic|heif)$/i.test(f.name); });
    if (!files.length) return;
    if (ed.fotky.length + files.length > 20) { msg('eMsg', 'Najednou jde přidat nejvýš 20 fotek.', 'err'); files = files.slice(0, Math.max(0, 20 - ed.fotky.length)); }
    files.reduce(function (p, f) {
      return p.then(function () {
        if (f.size > 40 * 1024 * 1024) { msg('eMsg', 'Fotka ' + f.name + ' je moc velká.', 'err'); return; }
        var o = { url: '', wait: true }; ed.fotky.push(o); fotky();
        return zmensi(f).then(function (r) { o.url = r.url; o.b64 = r.b64; o.wait = false; fotky(); })
          .catch(function (e) { ed.fotky.splice(ed.fotky.indexOf(o), 1); fotky(); msg('eMsg', e.message, 'err'); });
      });
    }, Promise.resolve());
  }
  var drop = $('drop'), inp = $('eFoto');
  drop.addEventListener('click', function () { inp.click(); });
  drop.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); inp.click(); } });
  inp.addEventListener('change', function () { pridej(inp.files); inp.value = ''; });
  ['dragenter', 'dragover'].forEach(function (t) { drop.addEventListener(t, function (e) { e.preventDefault(); drop.classList.add('over'); }); });
  ['dragleave', 'drop'].forEach(function (t) { drop.addEventListener(t, function (e) { e.preventDefault(); drop.classList.remove('over'); }); });
  drop.addEventListener('drop', function (e) { pridej(e.dataTransfer && e.dataTransfer.files); });

  $('fEd').addEventListener('submit', function (e) {
    e.preventDefault(); if (!ed) return;
    var b = $('eUlozit'), nadpis = $('eNadpis').value.trim(), datum = $('eDatum').value, text = $('eText').value.replace(/\r/g, '').trim();
    if (!nadpis) return msg('eMsg', 'Doplň nadpis.', 'err');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(datum)) return msg('eMsg', 'Doplň datum.', 'err');
    if (ed.fotky.some(function (f) { return f.wait; })) return msg('eMsg', 'Počkej, až se fotky zpracují.', 'err');
    var nova = !ed.id, id = ed.id;
    if (nova) { id = datum + '-' + slug(nadpis); var base = id, n = 2; while (clanky.some(function (c) { return c.id === id; })) id = base + '-' + (n++); }
    var add = [], cesty = ed.fotky.map(function (f, i) {
      if (f.path) return f.path;
      var p = 'aktuality/foto/' + id + '-' + rnd() + '-' + (i + 1) + '.jpg'; add.push({ path: p, b64: f.b64 }); return p;
    });
    var zaznam = { id: id, datum: datum, nadpis: nadpis, text: text, fotky: cesty };
    busy(b, true, add.length ? 'Nahrávám fotky…' : 'Ukládám…'); msg('eMsg', '');
    uloz({ path: DATA, add: add, message: (nova ? 'Nová aktualita: ' : 'Úprava aktuality: ') + nadpis, mutate: function (d) {
      d = d && d.clanky ? d : { clanky: [] }; var del = [], hit = false;
      d.clanky = d.clanky.map(function (x) {
        if (x.id !== id) return x; hit = true;
        del = (x.fotky || []).filter(function (p) { return cesty.indexOf(p) < 0; }); return zaznam;
      });
      if (!hit) d.clanky.unshift(zaznam);
      d.clanky.sort(function (a, c) { return a.datum < c.datum ? 1 : a.datum > c.datum ? -1 : 0; });
      return { json: d, del: del };
    } }).then(function (d) {
      busy(b, false); clanky = d.clanky; zavri(); vykresli(); naplnListu();
      toast((nova ? 'Zveřejněno.' : 'Uloženo.') + ' Na webu se ukáže do 1–2 minut.');
      var cil = JSON.stringify(zaznam);
      hlidej(DATA, function (j) { return (j.clanky || []).some(function (x) { return JSON.stringify(x) === cil; }); }, 'index.html#aktualita-' + encodeURIComponent(id));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }).catch(function (er) { busy(b, false); msg('eMsg', er.message, 'err'); });
  });

  /* ---------- lišta nahoře ---------- */
  function naplnListu() {
    $('bZobr').checked = !!lista.zobrazit; $('bNadpis').value = lista.nadpis || ''; $('bText').value = lista.text || '';
    $('bNadpisEn').value = lista.nadpis_en || ''; $('bTextEn').value = lista.text_en || '';
    var s = $('bOdkaz'); s.textContent = '';
    var opts = [['#flex', 'Permanentka FLEX'], ['#cenik', 'Ceník'], ['#aktuality', 'Aktuality'], ['poukazy.html', 'Dárkové poukazy'], ['stroje.html', 'Stroje'], ['#bar', 'Bar'], ['#trener', 'Trenér'], ['#kontakt', 'Kontakt']];
    serad(); clanky.slice(0, 8).forEach(function (c) { opts.push(['#aktualita-' + c.id, 'Aktualita: ' + c.nadpis]); });
    if (lista.odkaz && !opts.some(function (o) { return o[0] === lista.odkaz; })) opts.push([lista.odkaz, lista.odkaz]);
    opts.forEach(function (o) { var op = el('option', null, o[1]); op.value = o[0]; s.appendChild(op); });
    s.value = lista.odkaz || '#flex';
  }
  $('fLista').addEventListener('submit', function (e) {
    e.preventDefault(); var b = this.querySelector('button[type=submit]');
    var nove = { zobrazit: $('bZobr').checked, nadpis: $('bNadpis').value.trim(), text: $('bText').value.trim(), odkaz: $('bOdkaz').value, nadpis_en: $('bNadpisEn').value.trim(), text_en: $('bTextEn').value.trim() };
    if (nove.zobrazit && !nove.text) return msg('bMsg', 'Doplň text lišty.', 'err');
    busy(b, true); msg('bMsg', '');
    uloz({ path: LISTA, message: 'Lišta nahoře: ' + (nove.zobrazit ? nove.text : 'skrytá'), mutate: function () { return { json: nove }; } })
      .then(function (j) { lista = j; busy(b, false); msg('bMsg', 'Uloženo. Na webu se změní do 1–2 minut.', 'ok'); })
      .catch(function (er) { busy(b, false); msg('bMsg', er.message, 'err'); });
  });

  /* ---------- nastavení ---------- */
  $('fHeslo').addEventListener('submit', function (e) {
    e.preventDefault(); var b = this.querySelector('button'), h = $('nHeslo').value, nt = $('nToken').value.trim();
    if (h.length < 12) return msg('nMsg', 'Heslo musí mít aspoň 12 znaků.', 'err');
    if (h !== $('nHeslo2').value) return msg('nMsg', 'Hesla se neshodují.', 'err');
    busy(b, true, 'Ukládám…'); msg('nMsg', '');
    (nt ? overToken(nt) : Promise.resolve()).then(function () { if (nt) token = nt; return zamkni(token, h); })
      .then(function (k) { klic = k; klice = [k]; return uloz({ path: KLIC, message: 'Správa aktualit: změna hesla', mutate: function () { return { json: k }; } }); })
      .then(function () { busy(b, false); $('nHeslo').value = $('nHeslo2').value = $('nToken').value = ''; msg('nMsg', 'Uloženo. Příště se přihlas novým heslem.', 'ok'); })
      .catch(function (er) { busy(b, false); msg('nMsg', er.message, 'err'); });
  });
})();
