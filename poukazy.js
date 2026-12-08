/* Fitness Nautilus – stránka Dárkové poukazy: překlady, odpočet do Vánoc, animace poukazů (GSAP) */
(function () {
  var g = window.gsap, ST = window.ScrollTrigger, root = document.documentElement;
  if (g && ST) g.registerPlugin(ST);
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var add = window.fnI18nAdd || function () {};

  /* ---------- překlady ---------- */
  [["Zpět na web", "Back to site"], ["Kde koupit", "Where to buy"], ["Dárkové poukazy", "Gift vouchers"],
   ["Dárek,", "A gift"], ["co má sílu.", "with real strength."],
   ["Dárkové poukazy Fitness Nautilus. Prolistovat poukazy", "Fitness Nautilus gift vouchers. Flip through the vouchers"],
   ["Dárkový poukaz na permanentku ve Fitness Nautilus", "Gift voucher for a Fitness Nautilus membership pass"],
   ["Ťukni a prolistuj", "Tap to flip through"], ["Klikni a prolistuj", "Click to flip through"],
   ["Dárkový poukaz na permanentku ve Fitness Nautilus. Koupíš ho na recepci na počkání a odneseš si ho rovnou ve žluté obálce.", "A gift voucher for a membership pass at Fitness Nautilus. Buy it at the reception while you wait and take it home in a yellow envelope."],
   ["Kde ho koupím", "Where to buy it"], ["Ceník permanentek", "Pass prices"], ["To hlavní", "The essentials"],
   ["Na recepci", "At the reception"], ["Koupíš ho osobně u nás ve fitku, 7 dní v týdnu.", "Buy it in person at the gym, 7 days a week."],
   ["Na počkání", "While you wait"], ["Vystavíme ti ho hned na místě.", "We issue it on the spot."],
   ["Ve žluté obálce", "In a yellow envelope"], ["Dárek má styl a je rovnou zabalený.", "A gift with style, already wrapped."],
   ["Pro koho je", "Who it's for"], ["Komu udělá", "Who will"], ["radost", "love it"],
   ["Kdo už maká", "Already training"], ["Chodí cvičit pravidelně? Permanentku využije do posledního dne.", "They train regularly? They'll use the pass to the very last day."],
   ["Kdo chce začít", "Wants to start"], ["Poukaz je dobrý důvod nenechat to na pondělí. Stroje mu ukážeme zdarma.", "A voucher is a good reason not to wait until Monday. We'll show them the machines for free."],
   ["Kdokoli z rodiny", "Anyone in the family"], ["Chodí k nám muži i ženy, junioři i senioři.", "Men and women, juniors and seniors all train with us."],
   ["Kdy se hodí", "When it fits"], ["Pod stromeček", "Under the tree"], ["i jen tak", "or just because"],
   ["Přemýšlíš, co nadělit někomu blízkému? Poukaz do fitka se neokouká a nezabere místo ve skříni.", "Wondering what to give someone close? A gym voucher never gets old and takes no space in the wardrobe."],
   ["Vánoce", "Christmas"], ["Narozeniny", "Birthday"], ["Novoroční předsevzetí", "New Year's resolution"], ["Valentýn", "Valentine's Day"], ["Výročí", "Anniversary"], ["Jen tak pro radost", "Just because"],
   ["Na co je", "What it's for"], ["Na permanentku", "For a pass"], ["do fitka", "to the gym"],
   ["Poukaz je na permanentku ve Fitness Nautilus. Kterou zvolíš, je na tobě. Ceny permanentek:", "The voucher is for a membership pass at Fitness Nautilus. Which one is up to you. Pass prices:"],
   ["1 měsíc", "1 month"], ["3 měsíce", "3 months"], ["6 měsíců", "6 months"], ["12 měsíců", "12 months"],
   ["Ceny jsou z aktuálního ceníku. Platnost se vyplní přímo na poukaz. Přesnou nabídku ti řeknou na recepci.", "Prices are from the current price list. The validity date is written on the voucher. Ask at the reception for the exact offer."],
   ["Celý ceník", "Full price list"], ["RECEPCE A BAR", "RECEPTION AND BAR"], ["Recepce a bar ve Fitness Nautilus", "Reception and bar at Fitness Nautilus"],
   ["Kde ho koupíš", "Where to buy it"], ["Na recepci.", "At the reception."], ["Na počkání.", "While you wait."],
   ["Na Bělidle 900, Vrchlabí", "Na Bělidle 900, Vrchlabí"], ["Parkování přímo u dveří.", "Parking right at the door."],
   ["Po–Pá 6:30–21:00", "Mon–Fri 6:30–21:00"], ["So–Ne 7:30–21:00", "Sat–Sun 7:30–21:00"], ["Nejčastější volba", "Most popular"], ["Otevřeno 7 dní v týdnu.", "Open 7 days a week."],
   ["Zavolej, když si nejsi jistý.", "Call us if you're not sure."], ["Navigovat", "Directions"], ["Zavolat", "Call"],
   ["Stav se pro poukaz.", "Drop by for a voucher."], ["Vánoce se blíží. Stav se pro poukaz.", "Christmas is coming. Drop by for a voucher."],
   ["Recepce Fitness Nautilus, Na Bělidle 900, Vrchlabí. Vystavíme ti ho na počkání.", "Fitness Nautilus reception, Na Bělidle 900, Vrchlabí. We issue it while you wait."],
   ["Fitness Nautilus · Na Bělidle 900, Vrchlabí · Otevřeno 7 dní v týdnu", "Fitness Nautilus · Na Bělidle 900, Vrchlabí · Open 7 days a week"],
   ["Hlavní stránka", "Home"], ["Ceník", "Prices"], ["Stroje", "Machines"]
  ].forEach(function (a) { add(a[0], a[1]); });

  /* ---------- odpočet do Štědrého dne (ukáže se jen před Vánoci) ---------- */
  (function () {
    var now = new Date(), y = now.getFullYear();
    var days = Math.round((new Date(y, 11, 24) - new Date(y, now.getMonth(), now.getDate())) / 864e5);
    if (days < 1 || days > 45) return;
    var cs = days === 1 ? "Do Štědrého dne zbývá 1 den" : (days < 5 ? "Do Štědrého dne zbývají " + days + " dny" : "Do Štědrého dne zbývá " + days + " dní");
    var en = days === 1 ? "1 day until Christmas Eve" : days + " days until Christmas Eve";
    add(cs, en);
    var box = $("#pkXmas"), t = $("#pkXmasT"); if (box && t) { t.textContent = cs; box.hidden = false; }
    var h = $("#pkCtaH"); if (h) h.textContent = "Vánoce se blíží. Stav se pro poukaz.";
    var x = $(".pk-occ .xm"); if (x) x.classList.add("on");
    root.classList.add("xmas");
  })();

  /* ---------- poukazy ---------- */
  var stage = $("#pkStage"), cards = $$(".pk-card", stage), env = $(".pk-env", stage), hint = $("#pkHintT"), ov = $(".pk-ov");
  if (hint && fine) hint.textContent = "Klikni a prolistuj";
  window.pkReady = true;
  if (!g || !stage || cards.length < 3) { root.classList.remove("gs"); root.classList.remove("from-gv"); return; }

  // tři místa ve vějíři: 0 = vzadu nahoře, 2 = vpředu dole
  var SLOT = [{ xPercent: -5, yPercent: -52, rotation: -10 }, { xPercent: 0, yPercent: -14, rotation: -2 }, { xPercent: 4, yPercent: 26, rotation: 7 }];
  var order = [0, 1, 2], busy = true, idle = [], visible = true;
  function slotOf(i) { return order.indexOf(i); }
  function setSlot(c, s) { g.set(c, Object.assign({ x: 0, y: 0, scale: 1, zIndex: s + 2 }, SLOT[s])); }
  cards.forEach(function (c, i) { setSlot(c, i); });
  var shines = $$(".pk-card i", stage); g.set(shines, { xPercent: -170, skewX: -18 });

  function startIdle() {
    stopIdle();
    if (reduce) return;
    cards.forEach(function (c, i) { idle.push(g.to(c, { y: i % 2 ? 7 : -7, duration: 2.8 + i * .5, ease: "sine.inOut", yoyo: true, repeat: -1 })); });
    idle.push(g.fromTo(shines, { xPercent: -170 }, { xPercent: 520, duration: 1.2, ease: "power2.inOut", stagger: .14, repeat: -1, repeatDelay: 4.5, delay: 1 }));
    if (!visible) idle.forEach(function (t) { t.pause(); });
  }
  function stopIdle() { idle.forEach(function (t) { t.kill(); }); idle = []; }

  // prolistování: přední poukaz odletí stranou a zařadí se dozadu
  function shuffle() {
    if (busy) return; busy = true; stopIdle();
    var front = cards[order[2]], mid = cards[order[1]], back = cards[order[0]];
    if (reduce) { order = [order[2], order[0], order[1]]; cards.forEach(function (c, i) { setSlot(c, slotOf(i)); }); busy = false; return; }
    g.timeline({ onComplete: function () { busy = false; startIdle(); } })
      .to(front, { xPercent: 66, yPercent: 14, rotation: 20, y: 0, duration: .34, ease: "power2.in" }, 0)
      .set(front, { zIndex: 1 })
      .to(front, Object.assign({ duration: .62, ease: "power3.out" }, SLOT[0]))
      .set(front, { zIndex: 2 })
      .to(mid, Object.assign({ y: 0, duration: .6, ease: "back.out(1.5)" }, SLOT[2]), .12)
      .set(mid, { zIndex: 4 }, .12)
      .to(back, Object.assign({ y: 0, duration: .6, ease: "back.out(1.5)" }, SLOT[1]), .2)
      .set(back, { zIndex: 3 }, .2);
    order = [order[2], order[0], order[1]];
  }
  stage.addEventListener("click", shuffle);
  stage.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); shuffle(); } });

  // myš: poukazy se lehce pohnou za kurzorem (jen počítač)
  if (fine && !reduce) {
    var qx = g.quickTo(stage, "x", { duration: .8, ease: "power3.out" }), qy = g.quickTo(stage, "y", { duration: .8, ease: "power3.out" }), qr = g.quickTo(stage, "rotation", { duration: .9, ease: "power3.out" });
    stage.addEventListener("pointermove", function (e) {
      var r = stage.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      qx(px * 16); qy(py * 12); qr(px * 2.4);
    });
    stage.addEventListener("pointerleave", function () { qx(0); qy(0); qr(0); });
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; idle.forEach(function (t) { visible ? t.resume() : t.pause(); }); }).observe(stage);
  }

  /* ---------- příchod ---------- */
  var headBits = $$(".pk-head .kick, .pk-body > *"), lines = $$(".pk-hero h1 .ln > span");
  function revealText(delay) {
    if (reduce) return;
    g.from(lines, { yPercent: 110, opacity: 0, duration: .9, stagger: .1, ease: "power4.out", delay: delay });
    g.from(headBits, { y: 22, opacity: 0, duration: .7, stagger: .08, ease: "power3.out", delay: delay + .2 });
    g.fromTo(".pk-hint", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .5, delay: delay + 1.1 });
  }
  function done() { busy = false; startIdle(); }

  if (root.classList.contains("from-gv") && ov) {
    // přišli jsme ťuknutím na poukazy na hlavní stránce: karty navážou tam, kde animace skončila
    var vw = window.innerWidth, vh = window.innerHeight, W = Math.min(vw * .78, 340), hh = W * 990 / 2100;
    ov.style.display = "block"; stage.style.zIndex = 301;
    root.classList.remove("from-gv");            // zpět do běžného rozložení; karty hned níže vrátíme na stejné místo, takže nic neproblikne
    cards.forEach(function (c, i) {
      g.set(c, { xPercent: 0, yPercent: 0, rotation: 0, x: 0, y: 0, scale: 1 });
      var r = c.getBoundingClientRect();
      g.set(c, { x: vw / 2 - (r.left + r.width / 2), y: vh / 2 - (r.top + r.height / 2) + (i - 1) * hh * .62, rotation: (1 - i) * 7, scale: W / r.width });
    });
    g.set(env, { opacity: 0, scale: .9 });
    g.set([".pk-glow", ".pk-hint"], { opacity: 0 });
    var tl = g.timeline({ onComplete: function () { stage.style.zIndex = ""; ov.style.display = "none"; done(); } });
    tl.to(ov, { yPercent: -100, duration: .8, ease: "power4.inOut" }, .12);
    cards.forEach(function (c, i) { tl.to(c, Object.assign({ x: 0, y: 0, scale: 1, duration: .95, ease: "power3.inOut" }, SLOT[i]), .16 + i * .06); });
    tl.to(env, { opacity: 1, scale: 1, duration: .7, ease: "power3.out" }, .5)
      .to(".pk-glow", { opacity: 1, duration: .9 }, .5)
      .to(shines, { xPercent: 520, duration: 1, ease: "power2.inOut", stagger: .1 }, .95);
    revealText(.45);
  } else if (!reduce) {
    // běžný příchod: poukazy přiletí zprava a rozloží se do vějíře
    g.set(cards, { x: function () { return window.innerWidth * .75; }, rotation: 26 });
    g.set(env, { opacity: 0, y: 30, scale: .92 });
    var t2 = g.timeline({ onComplete: done, delay: .15 });
    t2.to(env, { opacity: 1, y: 0, scale: 1, duration: .8, ease: "power3.out" }, 0);
    cards.forEach(function (c, i) { t2.to(c, { x: 0, rotation: SLOT[i].rotation, duration: 1.05, ease: "back.out(1.25)" }, .12 + i * .12); });
    t2.to(shines, { xPercent: 520, duration: 1, ease: "power2.inOut", stagger: .1 }, 1);
    revealText(.1);
  } else { done(); }

  /* ---------- odhalování při scrollu ---------- */
  if (ST && !reduce) {
    var els = $$(".pk-facts li, .pk-sec .kick, .pk-sec h2, .pk-p, .pk-who article, .pk-occ li, .pk-tiles > div, .pk-note, .pk-kde figure, .pk-list li, #kde .pk-btns, .s-cta .box");
    g.set(els, { opacity: 0, y: 34 });
    ST.batch(els, { start: "top 94%", once: true, onEnter: function (b) { g.to(b, { opacity: 1, y: 0, duration: .75, ease: "power3.out", stagger: .07, overwrite: true, clearProps: "transform" }); } });
  }
  // návrat tlačítkem Zpět z jiné stránky: nic nesmí zůstat schované
  window.addEventListener("pageshow", function (e) { if (e.persisted && ov) { ov.style.display = "none"; root.classList.remove("from-gv"); stage.style.zIndex = ""; } });
})();
