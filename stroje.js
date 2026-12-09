/* Fitness Nautilus – katalog strojů (filtry, karty, detail, animace v GSAP) */
(function () {
  var S = window.FN_STROJE || [], Z = window.FN_ZNACKY, P = window.FN_PARTIE, T = window.FN_STITKY, BASE = window.FN_IMG_BASE;
  var g = window.gsap, Flip = window.Flip, ST = window.ScrollTrigger;
  if (g) { if (ST) g.registerPlugin(ST); if (Flip) g.registerPlugin(Flip); }
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s) { return document.querySelector(s); };
  var add = window.fnI18nAdd || function () {};
  var slug = function (s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); };
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  var src = function (m) { return /^(assets\/|https?:)/.test(m.img) ? m.img : BASE + m.img; };
  var hot = { top: 1, legenda: 1, rarita: 1, novinka: 1 };

  /* překlady textů této stránky */
  [["Zpět na web", "Back to site"], ["Instruktáž zdarma", "Free induction"], ["Vybavení posilovny", "Gym equipment"],
   ["Každý stroj.", "Every machine."], ["Pod jednou", "Under one"], ["střechou.", "roof."],
   ["72 profi strojů Hammer Strength a Life Fitness. Klikni na kterýkoli a uvidíš, na co je a proč ho budeš mít rád.", "72 pro machines from Hammer Strength and Life Fitness. Tap any of them to see what it's for and why you'll love it."],
   ["Vše", "All"], ["Všechny partie", "All muscles"], ["Pro tuhle kombinaci tu nic není. Zkus jinou partii.", "Nothing matches this combination. Try another muscle group."],
   ["A k tomu", "And on top"], ["Všechno, co", "Everything else"], ["potřebuješ navíc.", "you need."],
   ["Kladková věž", "Cable tower"], ["Spodní a horní kladka, protisměrné kladky, zakopávání ve stoje, shyby a kliky s dopomocí.", "Low and high pulleys, crossover cables, standing leg curls, assisted pull-ups and dips."],
   ["Bradla a břicho", "Dips and abs"], ["Bradla s přednožováním, lavice na břicho a výpony vsedě na lýtka.", "Dip station with leg raises, an ab bench and seated calf raises."],
   ["Grünsport a Trofit", "Grünsport and Trofit"], ["Další posilovací stroje, lavice a jednoručky.", "More strength machines, benches and dumbbells."],
   ["Kardio zóna", "Cardio zone"], ["Cybex SPARC, spinningová kola Johnny G Spirit JB950, Matrix a Star Trac na zahřátí i spalování.", "Cybex SPARC, Johnny G Spirit JB950 indoor cycles, Matrix and Star Trac for warm-ups and fat burning."],
   ["LIFE FITNESS ZÓNA", "LIFE FITNESS ZONE"], ["KARDIO ZÓNA", "CARDIO ZONE"],
   ["Nevíš, jak na to?", "Not sure how to start?"], ["Štěpán ti všechny stroje ukáže zdarma a nastaví je přesně na tebe.", "Štěpán will show you every machine for free and set it up just for you."],
   ["Chci instruktáž", "Book an induction"], ["Fitness Nautilus · Na Bělidle 900, Vrchlabí · Otevřeno 7 dní v týdnu", "Fitness Nautilus · Na Bělidle 900, Vrchlabí · Open 7 days a week"],
   ["Hlavní stránka", "Home"], ["Ceník", "Prices"], ["Partie", "Muscles"], ["Typ stroje", "Machine type"],
   ["Ukaž mi ho na instruktáži", "Show me at an induction"], ["strojů Hammer Strength", "Hammer Strength machines"],
   ["strojů Life Fitness", "Life Fitness machines"], ["strojů Nautilus Nitro", "Nautilus Nitro machines"], ["Detail", "Detail"]
  ].forEach(function (a) { add(a[0], a[1]); });
  S.forEach(function (m) { add(m.cs, m.en); });
  Object.keys(P).forEach(function (k) { add(P[k][0], P[k][1]); });
  Object.keys(T).forEach(function (k) { add(T[k][0], T[k][1]); });
  for (var i = 0; i <= S.length; i++) add(i + (i === 1 ? " stroj" : i > 1 && i < 5 ? " stroje" : " strojů"), i + (i === 1 ? " machine" : " machines"));

  S.forEach(function (m, i) { m.i = i; m.id = slug(m.n); });
  var cnt = function (b) { return S.filter(function (m) { return m.b === b; }).length; };

  /* čísla v úvodu */
  var stats = $("#stats");
  [["hs", "strojů Hammer Strength"], ["lf", "strojů Life Fitness"], ["nt", "strojů Nautilus Nitro"]].forEach(function (a) {
    if (!cnt(a[0])) return;
    var b = document.createElement("button"); b.type = "button"; b.className = "stat"; b.style.setProperty("--sc", Z[a[0]].c);
    b.innerHTML = "<b>" + cnt(a[0]) + "</b><span>" + a[1] + "</span>";
    b.addEventListener("click", function () { setBrand(a[0]); $("#filtr").scrollIntoView({ behavior: "smooth" }); });
    stats.appendChild(b);
  });

  /* filtr značek */
  var brand = "all", part = "all", seg = $("#seg"), pill = seg.querySelector(".pill");
  [["all", "Vše", S.length]].concat(Object.keys(Z).filter(cnt).map(function (k) { return [k, Z[k].n, cnt(k)]; })).forEach(function (a) {
    var b = document.createElement("button"); b.type = "button"; b.dataset.b = a[0]; b.setAttribute("aria-pressed", a[0] === "all");
    b.innerHTML = "<span>" + a[1] + "</span><i>" + a[2] + "</i>";
    b.addEventListener("click", function () { setBrand(a[0]); });
    seg.appendChild(b);
  });
  function movePill() {
    var on = seg.querySelector('button[aria-pressed="true"]'); if (!on) return;
    pill.style.width = on.offsetWidth + "px"; pill.style.transform = "translateX(" + (on.offsetLeft - 4) + "px)";
  }
  function setBrand(b, noAnim) {
    brand = b; seg.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x.dataset.b === b); }); movePill(); filter(noAnim);
  }

  /* filtr partií */
  var chips = $("#chips");
  [["all", "Všechny partie"]].concat(Object.keys(P).map(function (k) { return [k, P[k][0]]; })).forEach(function (a) {
    var b = document.createElement("button"); b.type = "button"; b.dataset.p = a[0]; b.textContent = a[1]; b.setAttribute("aria-pressed", a[0] === "all");
    b.addEventListener("click", function () { part = a[0]; chips.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x.dataset.p === part); }); filter(); });
    chips.appendChild(b);
  });

  /* karty */
  var grid = $("#grid"), arrow = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var tagHtml = function (list, map) { return list.map(function (k) { return '<span class="tag">' + map[k][0] + "</span>"; }).join(""); };
  S.forEach(function (m) {
    var a = document.createElement("article"); a.className = "mc"; a.tabIndex = 0; a.setAttribute("role", "button");
    a.setAttribute("aria-label", Z[m.b].n + " " + m.n); a.dataset.id = m.id; a.style.setProperty("--bc", Z[m.b].c);
    a.innerHTML = '<div class="mc-img"><span class="mc-no">' + pad(m.i + 1) + "</span>" + (m.t.indexOf("top") > -1 ? '<span class="mc-top">TOP 10</span>' : "") +
      '<img loading="lazy" decoding="async" src="' + src(m) + '" alt="' + Z[m.b].n + " " + m.n + '"></div>' +
      '<div class="mc-body"><span class="mc-brand"><i></i>' + Z[m.b].n + "</span><h3>" + m.n + "</h3><p>" + m.cs + "</p>" +
      '<div class="mc-foot"><div class="tags">' + tagHtml(m.p, P) + '</div><span class="mc-go">' + arrow + "</span></div></div>";
    a.addEventListener("click", function () { openMd(m.i); });
    a.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openMd(m.i); } });
    m.el = a; grid.appendChild(a);
  });

  var vis = S.slice(), revealST = null;
  function filter(noAnim) {
    vis = S.filter(function (m) { return (brand === "all" || m.b === brand) && (part === "all" || m.p.indexOf(part) > -1); });
    var anim = g && !reduce && !noAnim;
    if (anim) {
      // zrušit odhalování při scrollu, aby nepřerušilo přeskládání
      if (revealST) { revealST.forEach(function (t) { t.kill(); }); revealST = null; }
      g.killTweensOf(".mc");
    }
    S.forEach(function (m) { m.el.style.display = vis.indexOf(m) > -1 ? "" : "none"; });
    var n = vis.length; $("#count").innerHTML = "<b>" + n + (n === 1 ? " stroj" : n > 1 && n < 5 ? " stroje" : " strojů") + "</b>";
    $("#empty").style.display = n ? "none" : "block";
    if (anim) {
      var els = vis.map(function (m) { return m.el; });
      g.fromTo(els, { opacity: 0, y: 26, scale: .96 }, { opacity: 1, y: 0, scale: 1, duration: .5, stagger: .045, ease: "power3.out", clearProps: "transform" });
    }
    if (ST) setTimeout(function () { ST.refresh(); }, 50);
  }

  /* detail stroje */
  var md = $("#md"), box = md.querySelector(".md-box"), cur = -1, lastFocus = null;
  function fill(m) {
    $("#mdNo").textContent = pad(m.i + 1);
    $("#mdTop").style.display = m.t.indexOf("top") > -1 ? "" : "none";
    var img = $("#mdImg"); img.src = src(m); img.alt = Z[m.b].n + " " + m.n;
    var br = $("#mdBrand"); br.style.setProperty("--bc", Z[m.b].c); br.innerHTML = "<i></i>" + Z[m.b].n;
    $("#mdName").textContent = m.n; $("#mdDesc").textContent = m.cs;
    $("#mdP").innerHTML = tagHtml(m.p, P);
    $("#mdT").innerHTML = m.t.map(function (k) { return '<span class="tag' + (hot[k] ? " y" : "") + '">' + T[k][0] + "</span>"; }).join("");
    var list = vis.length ? vis : S, k = list.indexOf(m);
    $("#mdPos").textContent = pad((k > -1 ? k : m.i) + 1) + " / " + pad(list.length);
    try { history.replaceState(null, "", "#" + m.id); } catch (e) {}
  }
  function openMd(i) {
    lastFocus = document.activeElement; cur = i; fill(S[i]);
    md.hidden = false; md.classList.add("open"); document.body.classList.add("md-on");
    if (g && !reduce) {
      g.fromTo(md.querySelector(".md-bg"), { opacity: 0 }, { opacity: 1, duration: .3 });
      g.fromTo(box, { opacity: 0, y: 60, scale: .96 }, { opacity: 1, y: 0, scale: 1, duration: .55, ease: "power4.out" });
      g.fromTo(box.querySelectorAll(".md-txt > *"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .45, stagger: .05, delay: .12, ease: "power3.out" });
      g.fromTo("#mdImg", { scale: .85, opacity: 0 }, { scale: 1, opacity: 1, duration: .7, delay: .08, ease: "power3.out" });
    }
    md.querySelector(".md-x").focus({ preventScroll: true });
  }
  function closeMd() {
    if (cur < 0) return; cur = -1;
    var done = function () { md.classList.remove("open"); md.hidden = true; document.body.classList.remove("md-on"); if (lastFocus) lastFocus.focus({ preventScroll: true }); };
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
    if (g && !reduce) { g.to(md.querySelector(".md-bg"), { opacity: 0, duration: .25 }); g.to(box, { opacity: 0, y: 40, scale: .97, duration: .28, ease: "power2.in", onComplete: done }); }
    else done();
  }
  function step(d) {
    if (cur < 0) return;
    var list = vis.length ? vis : S, k = list.indexOf(S[cur]); k = (k + d + list.length) % list.length; cur = list[k].i;
    if (g && !reduce) {
      var parts = box.querySelectorAll("#mdImg, .md-txt > *:not(.md-nav)");
      g.to(parts, { opacity: 0, x: -24 * d, duration: .16, ease: "power2.in", onComplete: function () {
        fill(S[cur]); g.fromTo(parts, { opacity: 0, x: 30 * d }, { opacity: 1, x: 0, duration: .38, stagger: .03, ease: "power3.out" }); } });
    } else fill(S[cur]);
  }
  md.querySelectorAll("[data-close]").forEach(function (b) { b.addEventListener("click", closeMd); });
  $("#mdPrev").addEventListener("click", function () { step(-1); });
  $("#mdNext").addEventListener("click", function () { step(1); });
  document.addEventListener("keydown", function (e) {
    if (cur < 0) return;
    if (e.key === "Escape") closeMd(); else if (e.key === "ArrowRight") step(1); else if (e.key === "ArrowLeft") step(-1);
  });
  var tx = null; box.addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", function (e) { if (tx === null) return; var dx = e.changedTouches[0].clientX - tx; tx = null; if (Math.abs(dx) > 60) step(dx < 0 ? 1 : -1); });

  /* odkazy z hlavní stránky: stroje.html#hammer, #life, #nautilus nebo #high-row */
  function fromHash() {
    var h = location.hash.slice(1); if (!h) return;
    var map = { hammer: "hs", life: "lf", nautilus: "nt" };
    if (map[h]) { setBrand(map[h], true); setTimeout(function () { $("#filtr").scrollIntoView(); }, 50); return; }
    var m = S.filter(function (x) { return x.id === h; })[0]; if (m) setTimeout(function () { openMd(m.i); }, 400);
  }

  filter(true); requestAnimationFrame(movePill); window.addEventListener("resize", movePill);
  document.querySelectorAll(".langsw button").forEach(function (b) { b.addEventListener("click", function () { setTimeout(movePill, 30); }); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(movePill);
  fromHash();

  /* animace */
  if (!g || reduce) return;
  g.from(".s-hero h1 .ln > span", { yPercent: 110, opacity: 0, duration: .9, stagger: .1, ease: "power4.out", delay: .1 });
  g.from(".s-hero .kick, .s-hero .lead", { y: 24, opacity: 0, duration: .7, stagger: .1, ease: "power3.out", delay: .35 });
  g.from(".stat", { y: 30, opacity: 0, duration: .6, stagger: .08, ease: "back.out(1.6)", delay: .55 });
  g.from(".stat b", { textContent: 0, duration: 1.2, delay: .6, ease: "power2.out", snap: { textContent: 1 } });
  g.from(".s-hero .bg", { scale: 1.12, opacity: 0, duration: 1.6, ease: "power2.out" });
  g.from(".s-filter .wrap > *", { y: 16, opacity: 0, duration: .5, stagger: .08, delay: .7, ease: "power3.out", onComplete: movePill });
  if (!ST) return;
  g.set(".mc", { opacity: 0, y: 40 });
  revealST = ST.batch(".mc", { start: "top 96%", once: true, onEnter: function (els) { g.to(els, { opacity: 1, y: 0, duration: .65, stagger: .06, ease: "power3.out", clearProps: "transform" }); } });
  g.utils.toArray(".s-extra .xl li, .s-extra h2, .ph2 figure, .s-cta .box").forEach(function (el) {
    g.from(el, { y: 40, opacity: 0, duration: .8, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 92%", once: true } });
  });
  g.to(".s-hero .bg", { yPercent: 12, ease: "none", scrollTrigger: { trigger: ".s-hero", start: "top top", end: "bottom top", scrub: true } });
})();
