/* Fitness Nautilus – efekty navíc: plynulý scroll, neonová baterka v úvodu,
   naklápěcí karty, odhalování nadpisů a kvíz „Jaká permanentka je pro tebe?“ */
(function () {
  var g = window.gsap, ST = window.ScrollTrigger;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var add = window.fnI18nAdd || function () {};
  var hero = $("#top");

  /* ---------- PLYNULÝ SCROLL (jen počítač, jen hlavní stránka) ---------- */
  if (hero && fine && !reduce && window.Lenis && g) {
    var lenis = new window.Lenis({ lerp: .11, wheelMultiplier: 1, anchors: { offset: -96 } });
    window.fnLenis = lenis;
    if (ST) lenis.on("scroll", ST.update);
    g.ticker.add(function (t) { lenis.raf(t * 1000); });
    g.ticker.lagSmoothing(0);
    $$(".mega, .mmenu, iframe, [data-lenis-prevent]").forEach(function (e) { e.setAttribute("data-lenis-prevent", ""); });
  }

  /* ---------- NEONOVÁ BATERKA V ÚVODU ---------- */
  var wrap = $(".hs-wrap");
  if (hero && wrap && g && !reduce) {
    var spot = document.createElement("div"); spot.className = "spot"; wrap.appendChild(spot);
    var pos = { x: 72, y: 58 };
    var apply = function () { spot.style.setProperty("--sx", pos.x + "%"); spot.style.setProperty("--sy", pos.y + "%"); };
    apply();
    if (fine) {
      var qx = g.quickTo(pos, "x", { duration: .9, ease: "power3.out", onUpdate: apply });
      var qy = g.quickTo(pos, "y", { duration: .9, ease: "power3.out", onUpdate: apply });
      hero.addEventListener("pointermove", function (e) {
        var r = wrap.getBoundingClientRect();
        qx((e.clientX - r.left) / r.width * 100); qy((e.clientY - r.top) / r.height * 100);
      });
      hero.addEventListener("pointerleave", function () { qx(72); qy(58); });
    } else {
      // na mobilu světlo samo pomalu přejíždí po neonu
      g.to(pos, { keyframes: [{ x: 40, y: 45 }, { x: 80, y: 62 }, { x: 60, y: 40 }, { x: 72, y: 58 }], duration: 14, ease: "sine.inOut", repeat: -1, onUpdate: apply });
    }
  }

  /* ---------- NAKLÁPĚCÍ KARTY ---------- */
  if (fine && g && !reduce) {
    $$(".kc, .bento > figure, .cenik .pcard:not(.hot), .mc").forEach(function (el) {
      el.classList.add("tilt");
      var lift = el.classList.contains("kc") || el.classList.contains("mc") ? -6 : 0;
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        el.style.setProperty("--gx", px * 100 + "%"); el.style.setProperty("--gy", py * 100 + "%");
        g.to(el, { rotationY: (px - .5) * 9, rotationX: (.5 - py) * 9, y: lift, transformPerspective: 900, duration: .45, ease: "power2.out", overwrite: "auto" });
      });
      el.addEventListener("pointerleave", function () {
        g.to(el, { rotationY: 0, rotationX: 0, y: 0, duration: .7, ease: "elastic.out(1,0.6)", overwrite: "auto" });
      });
    });
  }

  /* ---------- ODHALOVÁNÍ NADPISŮ ---------- */
  if (hero && g && ST && !reduce) {
    $$("section:not(#top) h2").forEach(function (h) {
      g.from(h, { clipPath: "inset(0 0 100% 0)", yPercent: 18, duration: 1, ease: "power4.out", clearProps: "clipPath,transform",
        scrollTrigger: { trigger: h, start: "top 90%", once: true } });
    });
  }

  /* ---------- KVÍZ: JAKÁ PERMANENTKA JE PRO TEBE ---------- */
  var openBtn = $(".qz-open");
  if (!openBtn) return;
  var P = {
    vstup: ["Jednorázový vstup", 195, 160, "za jeden trénink", "Přijď si to zkusit. Instruktáž strojů máš zdarma.", "instruktaz"],
    v10: ["10 vstupů", 1600, 1300, "platnost 3 měsíce", "Chodíš občas, tak platíš jen za tréninky, které opravdu odcvičíš.", "jine"],
    v30: ["30 vstupů", 4500, 3600, "platnost 1 rok", "Na celý rok s volnějším tempem je to nejlevnější vstup.", "jine"],
    m1: ["Měsíční permanentka", 1600, 1300, "neomezeně na 30 dní", "Při třech trénincích týdně tě jeden trénink vyjde nejlevněji.", "mesicni"],
    m3: ["Permanentka 3 měsíce", 4500, 3600, "vychází na 1 500 Kč / měs.", "Proti měsíční ušetříš 300 Kč.", "jine"],
    m6: ["Permanentka 6 měsíců", 8400, 6600, "vychází na 1 400 Kč / měs.", "Proti měsíční ušetříš 1 200 Kč.", "jine"],
    m12: ["Permanentka 12 měsíců", 15600, 12000, "vychází na 1 300 Kč / měs.", "Nejlevnější měsíc z celé nabídky. Proti měsíční ušetříš 3 600 Kč.", "jine"]
  };
  var Q = [
    { k: "f", t: "Jak často chceš chodit?", o: [["zkusit", "Chci to jen zkusit"], ["1-2", "1–2× týdně"], ["3+", "3× týdně a víc"]] },
    { k: "d", t: "Na jak dlouho?", o: [["1", "Na měsíc"], ["3", "Na 3 měsíce"], ["6", "Na půl roku"], ["12", "Na celý rok"]] },
    { k: "z", t: "Jsi ZTP nebo ti je 65+?", o: [["ne", "Ne"], ["ano", "Ano, mám nárok na slevu"]] }
  ];
  var T = {
    "Jaká permanentka je pro tebe?": "Which pass suits you?", "Nevíš, kterou?": "Not sure which?", "Test na 3 kliky": "3-click quiz",
    "Jak často chceš chodit?": "How often do you want to train?", "Chci to jen zkusit": "I just want to try it", "1–2× týdně": "1–2× a week", "3× týdně a víc": "3× a week or more",
    "Na jak dlouho?": "For how long?", "Na měsíc": "For a month", "Na 3 měsíce": "For 3 months", "Na půl roku": "For half a year", "Na celý rok": "For a whole year",
    "Jsi ZTP nebo ti je 65+?": "Are you disabled (ZTP) or 65+?", "Ne": "No", "Ano, mám nárok na slevu": "Yes, I get the discount",
    "Pro tebe je nejlepší": "Your best pick", "Chci ji": "I want it", "Projít znovu": "Start again", "Zpět": "Back", "Zavřít": "Close",
    "Tip: když si nejsi jistý celým rokem, vezmi FLEX. Nevyužité měsíce ti vrátíme.": "Tip: not sure about a whole year? Take FLEX – we refund unused months.",
    "Jednorázový vstup": "Single entry", "10 vstupů": "10 entries", "30 vstupů": "30 entries", "Měsíční permanentka": "Monthly pass",
    "Permanentka 3 měsíce": "3-month pass", "Permanentka 6 měsíců": "6-month pass", "Permanentka 12 měsíců": "12-month pass",
    "za jeden trénink": "per workout", "platnost 3 měsíce": "valid 3 months", "platnost 1 rok": "valid 1 year", "neomezeně na 30 dní": "unlimited for 30 days",
    "vychází na 1 500 Kč / měs.": "works out at 1,500 CZK / month", "vychází na 1 400 Kč / měs.": "works out at 1,400 CZK / month", "vychází na 1 300 Kč / měs.": "works out at 1,300 CZK / month",
    "Přijď si to zkusit. Instruktáž strojů máš zdarma.": "Come and try it. The machine intro is free.",
    "Chodíš občas, tak platíš jen za tréninky, které opravdu odcvičíš.": "You train now and then, so you only pay for workouts you actually do.",
    "Na celý rok s volnějším tempem je to nejlevnější vstup.": "For a relaxed pace over a year, it's the cheapest entry.",
    "Při třech trénincích týdně tě jeden trénink vyjde nejlevněji.": "At three workouts a week, each one costs you the least.",
    "Proti měsíční ušetříš 300 Kč.": "You save 300 CZK compared to monthly.", "Proti měsíční ušetříš 1 200 Kč.": "You save 1,200 CZK compared to monthly.",
    "Nejlevnější měsíc z celé nabídky. Proti měsíční ušetříš 3 600 Kč.": "The cheapest month we offer. You save 3,600 CZK compared to monthly.",
    "Otázka": "Question", "cena ZTP · 65+": "ZTP · 65+ price"
  };
  Object.keys(T).forEach(function (k) { add(k, T[k]); });

  var md = document.createElement("div"); md.className = "qz"; md.hidden = true;
  md.setAttribute("role", "dialog"); md.setAttribute("aria-modal", "true"); md.setAttribute("aria-label", "Jaká permanentka je pro tebe?");
  md.setAttribute("data-lenis-prevent", "");
  md.innerHTML = '<div class="qz-bg" data-x></div><div class="qz-box"><button type="button" class="qz-x" data-x aria-label="Zavřít">×</button>' +
    '<span class="c-kick">Jaká permanentka je pro tebe?</span><div class="qz-prog"><i></i><i></i><i></i></div><div class="qz-body"></div></div>';
  document.body.appendChild(md);
  var body = $(".qz-body", md), box = $(".qz-box", md), A = {}, step = 0;
  var fmt = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " Kč"; };

  function pick() {
    if (A.f === "zkusit") return "vstup";
    if (A.f === "1-2") return A.d === "12" ? "v30" : (A.d === "1" ? "v10" : (A.d === "3" ? "v10" : "v30"));
    return { "1": "m1", "3": "m3", "6": "m6", "12": "m12" }[A.d];
  }
  function render() {
    $$(".qz-prog i", md).forEach(function (d, k) { d.className = k < step || (step >= Q.length && k < 3) ? "on" : (k === step ? "cur" : ""); });
    var h = "";
    if (step < Q.length) {
      var q = Q[step];
      h = '<small class="qz-n"><span>Otázka</span> ' + (step + 1) + " / 3</small><h3>" + q.t + '</h3><div class="qz-opts">' +
        q.o.map(function (o) { return '<button type="button" data-v="' + o[0] + '"><span>' + o[1] + '</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>'; }).join("") +
        "</div>" + (step ? '<button type="button" class="qz-back">Zpět</button>' : "");
    } else {
      var key = pick(), p = P[key], disc = A.z === "ano";
      h = '<small class="qz-n">Pro tebe je nejlepší</small><h3 class="qz-res">' + p[0] + '</h3><div class="qz-price"><b>' + fmt(disc ? p[2] : p[1]) + "</b><span>" + p[3] + "</span>" +
        (disc ? '<em>cena ZTP · 65+</em>' : "") + "</div><p>" + p[4] + "</p>" +
        (key === "m12" || key === "m6" ? '<p class="qz-tip">Tip: když si nejsi jistý celým rokem, vezmi FLEX. Nevyužité měsíce ti vrátíme.</p>' : "") +
        '<div class="qz-cta"><button type="button" class="qz-go" data-k="' + key + '">Chci ji</button><button type="button" class="qz-again">Projít znovu</button></div>';
    }
    body.innerHTML = h;
    if (g && !reduce) g.fromTo(body.children, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .4, stagger: .05, ease: "power3.out" });
    $$(".qz-opts button", body).forEach(function (b) { b.addEventListener("click", function () { A[Q[step].k] = b.dataset.v; step = (Q[step].k === "f" && b.dataset.v === "zkusit") ? 2 : step + 1; render(); }); });
    var back = $(".qz-back", body); if (back) back.addEventListener("click", function () { step = (step === 2 && A.f === "zkusit") ? 0 : step - 1; render(); });
    var again = $(".qz-again", body); if (again) again.addEventListener("click", function () { A = {}; step = 0; render(); });
    var go = $(".qz-go", body); if (go) go.addEventListener("click", function () { order(go.dataset.k); });
  }
  function order(key) {
    var p = P[key], val = { mesicni: "Měsíční permanentka", instruktaz: "Instruktáž strojů zdarma", jine: "Něco jiného" }[p[5]];
    var r = document.querySelector('input[name="zajem"][value="' + val + '"]'); if (r) r.checked = true;
    var ta = document.querySelector('textarea[name="zprava"]'); if (ta && p[5] === "jine") ta.value = "Mám zájem o: " + p[0] + (A.z === "ano" ? " (ZTP / 65+)" : "");
    close();
    var z = document.getElementById("zacni");
    setTimeout(function () { if (window.fnLenis) window.fnLenis.scrollTo(z, { offset: -96 }); else z.scrollIntoView({ behavior: "smooth" }); }, 250);
  }
  var last = null;
  function open() {
    last = document.activeElement; A = {}; step = 0; md.hidden = false; document.body.classList.add("qz-on");
    if (window.fnLenis) window.fnLenis.stop();
    render();
    if (g && !reduce) { g.fromTo($(".qz-bg", md), { opacity: 0 }, { opacity: 1, duration: .3 }); g.fromTo(box, { opacity: 0, y: 50, scale: .96 }, { opacity: 1, y: 0, scale: 1, duration: .5, ease: "power4.out" }); }
    $(".qz-x", md).focus({ preventScroll: true });
  }
  function close() {
    if (md.hidden) return;
    var done = function () { md.hidden = true; document.body.classList.remove("qz-on"); if (window.fnLenis) window.fnLenis.start(); if (last) last.focus({ preventScroll: true }); };
    if (g && !reduce) { g.to($(".qz-bg", md), { opacity: 0, duration: .2 }); g.to(box, { opacity: 0, y: 30, duration: .22, ease: "power2.in", onComplete: done }); } else done();
  }
  $$(".qz-open").forEach(function (b) { b.addEventListener("click", open); });
  $$("[data-x]", md).forEach(function (b) { b.addEventListener("click", close); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
})();

/* ---------- DÁRKOVÉ POUKAZY: tři karty vyjedou z pravého okraje (jen telefon) ---------- */
(function () {
  var peek = document.getElementById("gvPeek"); if (!peek) return;
  var g = window.gsap;
  if (!g || !window.matchMedia("(max-width: 760px)").matches) return;      // počítač: skryté v CSS
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) { g.set(peek, { autoAlpha: 1 }); return; }                   // bez pohybu: jen ukázat, odkaz funguje normálně
  var cards = Array.prototype.slice.call(peek.querySelectorAll(".gvp-c"));
  var shines = peek.querySelectorAll(".gvp-c i"), tag = peek.querySelector(".gvp-tag"), stack = peek.querySelector(".gvp-stack");
  var ROT = [15, 4.5, -6], idle = [], busy = false, shown = false, visible = true;

  function startIdle() {
    stopIdle();
    cards.forEach(function (c, i) {            // lehké vznášení, každá karta jinak
      idle.push(g.to(c, { y: i === 1 ? 4 : -4, rotation: ROT[i] + (1 - i) * 1.8 - .8, duration: 2.5 + i * .55, ease: "sine.inOut", yoyo: true, repeat: -1 }));
    });
    idle.push(g.fromTo(shines, { xPercent: -160, skewX: -18 }, { xPercent: 440, duration: 1.05, ease: "power2.inOut", stagger: .13, repeat: -1, repeatDelay: 4.4, delay: 1.2 }));   // odlesk
    idle.push(g.timeline({ repeat: -1, repeatDelay: 6.2, delay: 4.6 })           // občas „zamávají“
      .to(stack, { x: -13, rotation: -2.5, duration: .26, ease: "power2.out" })
      .to(stack, { x: 0, rotation: 0, duration: 1, ease: "elastic.out(1,0.42)" }));
    if (!visible) idle.forEach(function (t) { t.pause(); });
  }
  function stopIdle() { idle.forEach(function (t) { t.kill(); }); idle = []; g.set(stack, { x: 0, rotation: 0 }); }

  function enter() {
    shown = true;
    g.set(peek, { autoAlpha: 1 });
    g.set(cards, { x: 290, rotation: -24 });
    g.set(shines, { xPercent: -160, skewX: -18 });
    g.set(tag, { scale: .4, opacity: 0, transformOrigin: "100% 50%" });
    g.timeline({ onComplete: startIdle })
      .to(cards, { x: 0, rotation: function (i) { return ROT[i]; }, duration: 1, ease: "back.out(1.45)", stagger: .12 })
      .to(tag, { scale: 1, opacity: 1, duration: .5, ease: "back.out(2.4)" }, "-=0.42")
      .to(shines, { xPercent: 440, duration: .9, ease: "power2.inOut", stagger: .1 }, "-=0.35");
  }
  g.delayedCall((window.fnHeroAt || 0) + 1.2, enter);
  // stránku poukazů a velký obrázek si telefon načte dopředu, aby přechod po ťuknutí nezadrhl
  g.delayedCall((window.fnHeroAt || 0) + 2.6, function () {
    try {
      new Image().src = "assets/poukaz.webp?v=1";
      var l = document.createElement("link"); l.rel = "prefetch"; l.href = peek.getAttribute("href"); document.head.appendChild(l);
    } catch (err) {}
  });

  if ("IntersectionObserver" in window) {      // mimo obrazovku animace stojí
    new IntersectionObserver(function (en) {
      visible = en[0].isIntersecting;
      idle.forEach(function (t) { visible ? t.resume() : t.pause(); });
    }).observe(peek);
  }

  var ov, layer;
  function cleanup() { if (ov) ov.remove(); if (layer) layer.remove(); ov = layer = null; busy = false; if (shown) { g.set(peek, { autoAlpha: 1 }); startIdle(); } }
  peek.addEventListener("click", function (e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault(); if (busy) return; busy = true;
    var href = peek.href, vw = window.innerWidth, vh = window.innerHeight;
    try { sessionStorage.setItem("fnGv", "1"); } catch (err) {}
    idle.forEach(function (t) { t.kill(); }); idle = [];
    ov = document.createElement("div"); ov.className = "gv-ov";
    layer = document.createElement("div"); layer.className = "gv-fly";
    var w = cards[0].offsetWidth, h = cards[0].offsetHeight, W = Math.min(vw * .78, 340), sc = W / w, mid = cards[1].getBoundingClientRect();
    var ox = mid.left + mid.width / 2, oy = mid.top + mid.height / 2, R = Math.hypot(vw, vh);
    var clones = cards.map(function (c) {
      var r = c.getBoundingClientRect(), k = c.cloneNode(true); k.className = "gv-fc"; k.removeAttribute("style");
      k.style.width = w + "px"; k.style.height = h + "px"; k.style.left = (r.left + r.width / 2 - w / 2) + "px"; k.style.top = (r.top + r.height / 2 - h / 2) + "px";
      layer.appendChild(k); g.set(k, { rotation: g.getProperty(c, "rotation") }); return k;
    });
    document.body.appendChild(ov); document.body.appendChild(layer);
    g.set(peek, { autoAlpha: 0 });
    g.set(ov, { clipPath: "circle(0px at " + ox + "px " + oy + "px)" });
    var tl = g.timeline({ onComplete: function () { window.location.href = href; } });
    tl.to(ov, { clipPath: "circle(" + R + "px at " + ox + "px " + oy + "px)", duration: .62, ease: "power2.inOut" }, 0);
    clones.forEach(function (k, i) {
      var r = k.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      tl.to(k, { x: vw / 2 - cx, y: vh / 2 - cy + (i - 1) * h * sc * .62, rotation: (1 - i) * 7, scale: sc, duration: .66, ease: "power3.inOut" }, i * .045);
    });
  });
  window.addEventListener("pageshow", function (e) { if (e.persisted) cleanup(); });   // návrat tlačítkem Zpět
})();
