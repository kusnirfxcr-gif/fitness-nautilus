/* Fitness Nautilus – animace v GSAP (úvod, odhalování při scrollu, čísla, rozbalovací menu a vějíře).
   Když se GSAP nenačte, web běží na CSS animacích z style.css. */
(function () {
  if (!window.gsap) { document.documentElement.classList.remove("gs"); return; }
  var g = window.gsap, ST = window.ScrollTrigger;
  if (ST) g.registerPlugin(ST);
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- ÚVOD ---------- */
  var intro = $(".intro"), heroIn = $(".hero-in"), lines = $$(".hero-h1 .ln > span");
  var heroBits = heroIn ? Array.prototype.slice.call(heroIn.children).filter(function (e) { return !e.classList.contains("hero-h1"); }) : [];
  var tiles = $$(".hero-bar .hb"), heroImg = $(".hero-img"), badge = $(".hero-badge");
  g.set(lines, { yPercent: 105, opacity: 0 });
  g.set(heroBits, { y: 26, opacity: 0 });
  g.set(tiles, { y: 30, opacity: 0 });
  if (heroImg) g.set(heroImg, { opacity: 0, scale: 1.08 });
  if (badge) g.set(badge, { opacity: 0, scale: .6, rotation: -30 });

  var tl = g.timeline({ defaults: { ease: "power3.out" } });
  var skip = document.documentElement.classList.contains("nointro");
  if (intro && !reduce && !skip) {
    var yellow = intro.children[0], black = intro.children[1], flash = black.children[0], grp = black.children[1];
    var hs = grp.children[0], line = grp.children[1], naut = grp.children[2], txt = grp.children[3];
    g.set([hs, line, naut, txt, flash], { clearProps: "animation" });
    g.set(hs, { scale: 3, opacity: 0, filter: "blur(12px)" });
    g.set(line, { scaleX: 0, transformOrigin: "left center" });
    g.set([naut, txt], { y: 16, opacity: 0 });
    g.set(flash, { opacity: 0 });
    tl.to(hs, { scale: 1, opacity: 1, filter: "blur(0px)", duration: .6, ease: "power4.in" }, .15)
      .to(flash, { opacity: .5, duration: .06 }, ">-0.02")
      .to(flash, { opacity: 0, duration: .5, ease: "power2.out" })
      .fromTo(grp, { x: -8, y: 4 }, { x: 0, y: 0, duration: .45, ease: "elastic.out(1.2,0.3)" }, "<-0.5")
      .to(hs, { filter: "drop-shadow(0 0 22px rgba(255,212,0,.4))", duration: .3 }, "<")
      .to(line, { scaleX: 1, duration: .5, ease: "power4.inOut" }, "-=0.25")
      .to(naut, { y: 0, opacity: 1, duration: .45 }, "-=0.15")
      .to(txt, { y: 0, opacity: 1, duration: .4 }, "-=0.25")
      .to(black, { yPercent: -100, duration: .75, ease: "power4.inOut" }, "+=0.45")
      .to(yellow, { yPercent: -100, duration: .75, ease: "power4.inOut" }, "-=0.6")
      .set(intro, { display: "none" });
  } else if (intro) { intro.style.display = "none"; }
  var played = intro && !reduce && !skip;
  // okamžik, kdy se začne odkrývat úvod – podle něj se načasují další efekty (např. poukazy na mobilu)
  window.fnHeroAt = played ? Math.max(0, tl.duration() - 0.5) : 0;
  tl.to(heroImg, { opacity: window.innerWidth > 1100 ? .95 : (window.innerWidth > 760 ? .42 : .5), scale: 1, duration: 1.6, ease: "power2.out" }, played ? "-=0.5" : 0)
    .to(lines, { yPercent: 0, opacity: 1, duration: .9, stagger: .12, ease: "power4.out" }, "<0.1")
    .to(heroBits, { y: 0, opacity: 1, duration: .7, stagger: .08 }, "<0.25")
    .to(tiles, { y: 0, opacity: 1, duration: .6, stagger: .07 }, "<0.3")
    .to(badge, { opacity: 1, scale: 1, rotation: -8, duration: .9, ease: "back.out(1.7)" }, "<0.1");
  if (reduce) tl.progress(1);

  /* ---------- ODHALOVÁNÍ PŘI SCROLLU ---------- */
  if (ST && !reduce) {
    var els = [];
    $$("section:not(#top) > div, section:not(#top) > h2, footer > div").forEach(function (e) { var p = getComputedStyle(e).position; if (p !== "absolute" && p !== "fixed" && !e.classList.contains("stars")) els.push(e); });
    $$(".bento > figure, .pcard, .prow, .kc, .k-chips > span, .lift:not(#stroje .lift)").forEach(function (e) { if (els.indexOf(e) < 0) els.push(e); });
    g.set(els, { opacity: 0, y: 40 });
    ST.batch(els, { start: "top 96%", once: true, interval: .1, onEnter: function (b) { g.to(b, { opacity: 1, y: 0, duration: .8, ease: "power3.out", stagger: .08, overwrite: true, clearProps: "transform" }); } });
    // počítadla
    $$(".cnt").forEach(function (el) {
      var m = el.textContent.match(/^(\d+)(.*)$/); if (!m) return;
      var end = +m[1], rest = m[2], o = { v: end > 1000 ? end - 60 : 0 };
      ST.create({ trigger: el, start: "top 90%", once: true, onEnter: function () { g.to(o, { v: end, duration: 1.4, ease: "power2.out", onUpdate: function () { el.textContent = Math.round(o.v) + rest; } }); } });
    });
    // jemná paralaxa neonu v úvodu
    if (heroImg) g.to(heroImg, { yPercent: 8, ease: "none", scrollTrigger: { trigger: "#top", start: "top top", end: "bottom top", scrub: true } });
  }

  /* ---------- ROZBALOVACÍ MENU + VĚJÍŘE ---------- */
  var hdr = $("#siteHeader"); if (!hdr) return;
  var trig = $$("[data-mega]", hdr), cur = null, want = null, timer = null, closeT = null;
  var FAN = { s: 54, s2: 70, rot: 9, rot2: 12 };
  $$(".mega", hdr).forEach(function (p) { g.set(p, { autoAlpha: 0, y: -10 }); });
  function cards(p) { return $$(".fcard", p); }
  function fanPose(p, spread, instant) {
    cards(p).forEach(function (c) {
      var i = parseFloat(c.style.getPropertyValue("--i")) || 0, d = parseFloat(c.style.getPropertyValue("--d")) || 0;
      g.to(c, { x: i * (spread ? FAN.s2 : FAN.s), rotation: i * (spread ? FAN.rot2 : FAN.rot), y: d * (spread ? 22 : 14), scale: 1, opacity: 1, duration: instant ? 0 : .5, ease: "back.out(1.4)", overwrite: "auto" });
    });
  }
  function openP(a) {
    var p = document.getElementById(a.dataset.mega); if (!p || (cur && cur.p === p)) return;
    var prev = cur; cur = { a: a, p: p };
    trig.forEach(function (t) { t.setAttribute("aria-expanded", t === a); });
    if (prev) { g.killTweensOf(cards(prev.p)); g.set(prev.p, { autoAlpha: 0, y: 0, overwrite: true }); }
    g.fromTo(p, { autoAlpha: prev ? 1 : 0, y: prev ? 0 : -10 }, { autoAlpha: 1, y: 0, duration: prev ? 0 : .35, ease: "power3.out", overwrite: true });
    var cs = cards(p);
    if (cs.length) {
      g.set(cs, { x: 0, rotation: 0, y: 40, opacity: 0, scale: .9 });
      cs.forEach(function (c, k) {
        var i = parseFloat(c.style.getPropertyValue("--i")) || 0, d = parseFloat(c.style.getPropertyValue("--d")) || 0;
        g.to(c, { x: i * FAN.s, rotation: i * FAN.rot, y: d * 14, opacity: 1, scale: 1, duration: .6, delay: (prev ? 0 : .05) + Math.abs(i) * .05, ease: "back.out(1.5)", overwrite: true });
      });
    }
    var other = $$(".tcard, .steps > div, .ptiles > a, .kbig > a, .list > a", p);
    if (other.length) g.fromTo(other, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: .4, stagger: .04, delay: prev ? 0 : .05, ease: "power2.out", overwrite: true });
  }
  function closeAll() {
    clearTimeout(timer); want = null; if (!cur) return;
    g.to(cur.p, { autoAlpha: 0, y: -8, duration: .2, ease: "power2.in", overwrite: true });
    cur.a.setAttribute("aria-expanded", "false"); cur = null;
  }
  // záměr: panel se přepne, až se kurzor na položce zastaví (žádné blikání při přejíždění)
  // panel se otevře, až myš na položce zastaví; při projíždění přes jiné položky se nic neotevře
  var since = 0;
  function arm(a, ms) { clearTimeout(timer); timer = setTimeout(function () { if (want === a) openP(a); }, ms); }
  trig.forEach(function (a) {
    a.addEventListener("mouseenter", function () { clearTimeout(closeT); want = a; since = Date.now(); arm(a, cur ? 160 : 120); });
    a.addEventListener("mousemove", function () {
      if (want !== a || (cur && cur.a === a)) return;
      // dokud se myš hýbe, odkládáme; po 450 ms na položce otevřeme i při pomalém pohybu
      if (Date.now() - since < 450) arm(a, cur ? 160 : 120);
    });
    a.addEventListener("mouseleave", function () { if (want === a) { clearTimeout(timer); want = null; } });
    a.addEventListener("click", function () { if (cur && cur.a === a) return; });
    a.addEventListener("focus", function () { openP(a); });
  });
  hdr.addEventListener("mouseleave", function () { clearTimeout(timer); closeT = setTimeout(closeAll, 220); });
  hdr.addEventListener("mouseenter", function () { clearTimeout(closeT); });
  $$(".mega a", hdr).forEach(function (a) { a.addEventListener("click", closeAll); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeAll(); });
  // vějíř: roztažení a vytažení karty
  $$(".fan", hdr).forEach(function (f) {
    var p = f.closest(".mega");
    f.addEventListener("mouseenter", function () { if (cur && cur.p === p) fanPose(p, true); });
    f.addEventListener("mouseleave", function () { if (cur && cur.p === p) fanPose(p, false); });
    // vybraná karta se určuje podle polohy myši nad celým vějířem, ne podle karty pod kurzorem
    // (zvednutá karta by jinak z kurzoru ujela a problikávala)
    var cs = cards(f), act = -1;
    var I = cs.map(function (c) { return parseFloat(c.style.getPropertyValue("--i")) || 0; });
    var D = cs.map(function (c) { return parseFloat(c.style.getPropertyValue("--d")) || 0; });
    function lift(k) {
      if (k === act) return; act = k;
      cs.forEach(function (c, j) {
        c.classList.toggle("on", j === k);
        if (j === k) g.to(c, { x: I[j] * FAN.s2, rotation: 0, y: -40, scale: 1.1, zIndex: 20, duration: .4, ease: "back.out(1.8)", overwrite: "auto" });
        else g.to(c, { x: I[j] * FAN.s2, rotation: I[j] * FAN.rot2, y: D[j] * 22, scale: 1, zIndex: 10 - Math.round(Math.abs(I[j]) * 2), duration: .4, ease: "power3.out", overwrite: "auto" });
      });
    }
    f.addEventListener("mousemove", function (e) {
      if (!(cur && cur.p === p)) return;
      var r = f.getBoundingClientRect(), cx = r.left + r.width / 2, rel = (e.clientX - cx) / FAN.s2;
      var best = 0, bd = 1e9; I.forEach(function (v, j) { var d = Math.abs(v - rel); if (d < bd) { bd = d; best = j; } });
      lift(best);
    });
    f.addEventListener("mouseleave", function () { act = -1; cs.forEach(function (c) { c.classList.remove("on"); }); });
    f.addEventListener("click", function (e) {
      if (act < 0) return; var c = cs[act]; if (e.target.closest(".fcard") === c) return;
      e.preventDefault(); c.click();
    });
  });
  $$("#megaVG [data-vg]").forEach(function (a) { a.addEventListener("click", function () { if (window.vgGo) setTimeout(function () { window.vgGo(+a.dataset.vg); }, 300); }); });
})();
