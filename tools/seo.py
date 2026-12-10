#!/usr/bin/env python3
"""SEO a AI vyhledávače: hlavičky, strukturovaná data, sitemap, robots, llms.txt.
Spuštění z kořene webu: python3 tools/seo.py
Při přesunu na jinou adresu stačí změnit BASE a spustit znovu. Vzhled webu skript nemění."""
import re, json, subprocess, datetime, html
BASE = "https://www.fitness-nautilus.cz/"
TODAY = datetime.date.today().isoformat()
NAME = "Fitness Nautilus Vrchlabí"
PHONE = "+420777822881"; EMAIL = "stepan.domorad@seznam.cz"
IG = "https://www.instagram.com/fitnessnautilusvrchlabi/"; FB = "https://www.facebook.com/pages/Fitness-Nautilus/194213307277706"
MAP = "https://www.google.com/maps/search/?api=1&query=Fitness+Nautilus%2C+Na+B%C4%9Blidle+900%2C+543+01+Vrchlab%C3%AD"

S = json.loads(subprocess.check_output(["node", "-e", "global.window={};require('./stroje-data.js');console.log(JSON.stringify({S:window.FN_STROJE,P:window.FN_PARTIE,T:window.FN_STITKY,Z:window.FN_ZNACKY,B:window.FN_IMG_BASE}))"]))
M, P, T, Z, IMGB = S["S"], S["P"], S["T"], S["Z"], S["B"]
slug = lambda s: re.sub(r"^-|-$", "", re.sub(r"[^a-z0-9]+", "-", s.lower()))
img = lambda m: (BASE + m["img"]) if m["img"].startswith("assets/") else (m["img"] if m["img"].startswith("http") else IMGB + m["img"])
NHS = sum(1 for m in M if m["b"] == "hs")

PAGES = {
 "index.html": dict(url="", og="assets/foto-neon.jpg",
  title="Fitness Nautilus Vrchlabí – posilovna a fitness centrum | Hammer Strength",
  desc=f"Posilovna a fitness ve Vrchlabí v Krkonoších. Oficiální Hammer Strength Training Center s {NHS} stroji Hammer Strength. Otevřeno 7 dní v týdnu, vstup 195 Kč, měsíční permanentka 1 600 Kč, vratná roční FLEX, osobní trenér, MultiSport.",
  kw="fitness Vrchlabí, posilovna Vrchlabí, fitko Vrchlabí, fitness centrum Vrchlabí, posilovna Krkonoše, Hammer Strength, permanentka do posilovny, osobní trenér Vrchlabí, MultiSport Vrchlabí, Fitness Nautilus"),
 "stroje.html": dict(url="stroje.html", og="assets/foto-platform.jpg",
  title=f"Stroje Hammer Strength – {len(M)} strojů s popisem | Fitness Nautilus Vrchlabí",
  desc=f"Přehled {len(M)} strojů v posilovně Fitness Nautilus Vrchlabí: Hammer Strength Plate-Loaded, Select, MTS a Ground Base. U každého fotka, popis a procvičované partie: hrudník, záda, ramena, nohy, zadek, ruce, břicho.",
  kw="stroje Hammer Strength, posilovací stroje, Hammer Strength Plate-Loaded, Hammer Strength Select, H-Squat, Pendulum-X Squat, Glute Drive, stroje na nohy, stroje na záda, posilovna Vrchlabí"),
 "poukazy.html": dict(url="poukazy.html", og="assets/poukaz.jpg",
  title="Dárkový poukaz do posilovny – Fitness Nautilus Vrchlabí | Dárek k Vánocům",
  desc="Dárkový poukaz na permanentku do posilovny Fitness Nautilus Vrchlabí. Měsíc za 1 600 Kč, 3 měsíce za 4 500 Kč, půl roku za 8 400 Kč nebo rok za 15 600 Kč. Koupíš ho na recepci na počkání ve žluté obálce.",
  kw="dárkový poukaz posilovna, poukaz do fitka Vrchlabí, dárkový poukaz fitness, dárek pro sportovce, vánoční dárek Vrchlabí, poukaz na permanentku"),
}

ADDRESS = {"@type": "PostalAddress", "streetAddress": "Na Bělidle 900", "postalCode": "543 01", "addressLocality": "Vrchlabí", "addressRegion": "Královéhradecký kraj", "addressCountry": "CZ"}
HOURS = [{"@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], "opens": "06:30", "closes": "21:00"},
         {"@type": "OpeningHoursSpecification", "dayOfWeek": ["Saturday", "Sunday"], "opens": "07:30", "closes": "21:00"}]
PRICES = [("Jednorázový vstup", 195, "Jeden trénink bez závazků, instruktáž strojů zdarma."), ("Měsíční permanentka", 1600, "Neomezeně na 30 dní, 7 dní v týdnu."),
          ("Permanentka 3 měsíce", 4500, "Vychází na 1 500 Kč měsíčně."), ("Permanentka 6 měsíců", 8400, "Vychází na 1 400 Kč měsíčně."),
          ("Permanentka 12 měsíců", 15600, "Vychází na 1 300 Kč měsíčně."), ("Roční permanentka FLEX (vratná)", 16800, "Vychází na 1 400 Kč měsíčně. Když přestaneš chodit, využité měsíce se přepočtou po 1 600 Kč a zbytek se vrací. Nejkratší účtovaná doba jsou 3 měsíce."),
          ("10 vstupů", 1600, "Platnost 3 měsíce."), ("30 vstupů", 4500, "Platnost 1 rok.")]
offer = lambda n, p, d: {"@type": "Offer", "name": n, "description": d, "price": str(p), "priceCurrency": "CZK", "availability": "https://schema.org/InStock", "url": BASE + "#cenik"}
GYM = {"@type": ["ExerciseGym", "LocalBusiness"], "@id": BASE + "#gym", "name": NAME, "alternateName": ["Fitness Nautilus", "Posilovna Nautilus Vrchlabí", "Fitko Nautilus"],
 "description": f"Posilovna a fitness centrum ve Vrchlabí v Krkonoších, oficiální Hammer Strength Training Center. {NHS} strojů Hammer Strength (Plate-Loaded, Select, MTS, Ground Base), kardio zóna, osobní trenér, bar s proteiny, doplňky stravy a hotovými jídly. Otevřeno 7 dní v týdnu.",
 "slogan": "Posilovna, kde se maká.", "url": BASE, "telephone": PHONE, "email": EMAIL, "image": [BASE + "assets/foto-neon.jpg", BASE + "assets/foto-platform.jpg"],
 "logo": BASE + "assets/logo_yellow.png", "priceRange": "195–16 800 Kč", "currenciesAccepted": "CZK", "paymentAccepted": "Hotovost, platební karta, MultiSport", "foundingDate": "2011",
 "address": ADDRESS, "hasMap": MAP, "areaServed": ["Vrchlabí", "Krkonoše", "Špindlerův Mlýn", "Hostinné", "Jilemnice", "Trutnov"], "openingHoursSpecification": HOURS, "sameAs": [IG, FB],
 "founder": {"@type": "Person", "@id": BASE + "#stepan-domorad", "name": "Štěpán Domorád", "jobTitle": "Majitel, osobní trenér a instruktor", "description": "Majitel Fitness Nautilus Vrchlabí, osobní trenér a ambasador Hammer Strength pro Českou republiku. Přes 15 let v silovém tréninku.", "worksFor": {"@id": BASE + "#gym"}},
 "knowsAbout": ["silový trénink", "kulturistika", "Hammer Strength", "osobní trénink", "sportovní výživa"],
 "amenityFeature": [{"@type": "LocationFeatureSpecification", "name": n, "value": True} for n in ["Parkování u vchodu", "Kardio zóna", "Bar s proteiny a doplňky stravy", "Instruktáž strojů zdarma", "Osobní trenér", "Karty MultiSport", "Dárkové poukazy"]],
 "hasOfferCatalog": {"@type": "OfferCatalog", "name": "Ceník vstupů a permanentek", "itemListElement": [offer(*p) for p in PRICES]},
 "makesOffer": [{"@type": "Offer", "itemOffered": {"@type": "Service", "name": n, "description": d}} for n, d in [("Osobní trénink", "Trénink pod dohledem trenéra, plán na míru a konzultace stravy."), ("Instruktáž strojů zdarma", "Majitel ti ukáže stroje a správnou techniku."), ("Dárkové poukazy", "Poukaz na permanentku ve žluté obálce, na recepci na počkání.")]]}
SITE = {"@type": "WebSite", "@id": BASE + "#web", "url": BASE, "name": NAME, "inLanguage": "cs", "publisher": {"@id": BASE + "#gym"}}
crumb = lambda name, url: {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": NAME, "item": BASE}, {"@type": "ListItem", "position": 2, "name": name, "item": BASE + url}]}
def graph(page):
    p = PAGES[page]; wp = {"@type": "WebPage", "@id": BASE + p["url"] + "#stranka", "url": BASE + p["url"], "name": p["title"], "description": p["desc"], "inLanguage": "cs", "isPartOf": {"@id": BASE + "#web"}, "about": {"@id": BASE + "#gym"}, "dateModified": TODAY}
    g = [GYM, SITE, wp] if page == "index.html" else [{"@type": "ExerciseGym", "@id": BASE + "#gym", "name": NAME, "url": BASE, "telephone": PHONE, "address": ADDRESS}, SITE, wp]
    if page == "stroje.html":
        wp["@type"] = "CollectionPage"; g.append(crumb("Stroje", p["url"]))
        g.append({"@type": "ItemList", "name": f"Stroje ve {NAME}", "numberOfItems": len(M), "itemListElement": [{"@type": "ListItem", "position": i + 1, "url": BASE + "stroje.html#" + slug(m["n"]),
            "item": {"@type": "Product", "name": Z[m["b"]]["n"] + " " + m["n"], "brand": {"@type": "Brand", "name": Z[m["b"]]["n"]}, "category": "Posilovací stroj – " + ", ".join(P[k][0] for k in m["p"]), "description": m["cs"], "image": img(m)}} for i, m in enumerate(M)]})
    if page == "poukazy.html":
        g.append(crumb("Dárkové poukazy", p["url"]))
        g.append({"@type": "Product", "name": f"Dárkový poukaz na permanentku – {NAME}", "description": p["desc"], "image": BASE + "assets/poukaz.jpg", "brand": {"@type": "Brand", "name": NAME},
                  "offers": {"@type": "AggregateOffer", "priceCurrency": "CZK", "lowPrice": "1600", "highPrice": "15600", "offerCount": "4", "availability": "https://schema.org/InStoreOnly"}})
    return {"@context": "https://schema.org", "@graph": g}

e = lambda s: html.escape(s, quote=True)
def head(page):
    p = PAGES[page]; u = BASE + p["url"]; t = e(p["title"]); d = e(p["desc"])
    return "\n".join(["<!-- SEO:start (generuje tools/seo.py) -->", f"<title>{t}</title>", f'<meta name="description" content="{d}">', f'<meta name="keywords" content="{e(p["kw"])}">',
      '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">', f'<link rel="canonical" href="{u}">',
      f'<link rel="alternate" hreflang="cs" href="{u}">', f'<link rel="alternate" hreflang="x-default" href="{u}">', '<meta name="author" content="Fitness Nautilus Vrchlabí">',
      '<meta name="geo.region" content="CZ-52">', '<meta name="geo.placename" content="Vrchlabí">',
      '<meta property="og:type" content="website">', '<meta property="og:site_name" content="Fitness Nautilus Vrchlabí">', '<meta property="og:locale" content="cs_CZ">', f'<meta property="og:url" content="{u}">',
      f'<meta property="og:title" content="{t}">', f'<meta property="og:description" content="{d}">', f'<meta property="og:image" content="{BASE + p["og"]}">',
      '<meta name="twitter:card" content="summary_large_image">', f'<meta name="twitter:title" content="{t}">', f'<meta name="twitter:description" content="{d}">', f'<meta name="twitter:image" content="{BASE + p["og"]}">',
      '<link rel="alternate" type="text/plain" href="' + BASE + 'llms.txt" title="Shrnutí webu pro AI asistenty">',
      '<script type="application/ld+json">' + json.dumps(graph(page), ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/") + "</script>", "<!-- SEO:end -->"])

OLD = [r"<!-- SEO:start.*?<!-- SEO:end -->\n?", r"<title>.*?</title>\n?", r'<meta name="(description|keywords|robots|author|twitter:[a-z]+|geo\.[a-z]+)"[^>]*>\n?', r'<meta property="og:[a-z_]+"[^>]*>\n?',
       r'<link rel="canonical"[^>]*>\n?', r'<link rel="alternate"[^>]*>\n?', r'<script type="application/ld\+json">.*?</script>\n?']
ALT = [(r"foto-|hero", "Posilovna Fitness Nautilus Vrchlabí – stroje Hammer Strength"), (r"kase/", "Rýžová kaše Veiny Galaxy Cream of Rice na baru Fitness Nautilus"), (r"/ig/", "Příspěvek Fitness Nautilus Vrchlabí na Instagramu"),
       (r"vg-whey", "Veiny Galaxy Whey Protein"), (r"vg-kase", "Veiny Galaxy rýžová kaše"), (r"vg-", "Předtréninkovka Veiny Galaxy"), (r"hs-badge|hs_logo", "Official Hammer Strength Training Center"),
       (r"poukaz", "Dárkový poukaz na permanentku Fitness Nautilus Vrchlabí"), (r"logo_", "Fitness Nautilus Vrchlabí"), (r"brand-([a-z]+)", None), (r"trener|stepan", "Štěpán Domorád, majitel a osobní trenér Fitness Nautilus Vrchlabí")]
def alts(h):
    def fix(m):
        tag = m.group(0); src = re.search(r'src="([^"]*)"', tag)
        if 'aria-hidden="true"' in tag or not src: return tag
        for pat, txt in ALT:
            mm = re.search(pat, src.group(1))
            if mm:
                if txt is None: txt = "Logo " + mm.group(1).replace("lifefitness", "Life Fitness").replace("hammer", "Hammer Strength").title()
                return tag.replace('alt=""', 'alt="' + e(txt) + '"', 1)
        return tag
    return re.sub(r'<img\b[^>]*\balt=""[^>]*>', fix, h)

for page in PAGES:
    h = open(page, encoding="utf-8").read()
    for pat in OLD: h = re.sub(pat, "", h, flags=re.S)
    h = h.replace('<meta name="viewport" content="width=device-width, initial-scale=1">', '<meta name="viewport" content="width=device-width, initial-scale=1">\n' + head(page), 1)
    h = alts(h)
    if page == "stroje.html":  # statický seznam pro roboty bez JavaScriptu (lidé s JS ho nevidí)
        h = re.sub(r"\n?<noscript id=\"seo-stroje\">.*?</noscript>", "", h, flags=re.S)
        ns = '<noscript id="seo-stroje"><section style="max-width:900px;margin:0 auto;padding:24px;color:#F5F5F0"><h2>Seznam strojů ve Fitness Nautilus Vrchlabí</h2><ul>' + "".join(
            f'<li><strong>{e(Z[m["b"]]["n"])} {e(m["n"])}</strong> ({e(", ".join(P[k][0] for k in m["p"]))}): {e(m["cs"])}</li>' for m in M) + "</ul></section></noscript>"
        h = h.replace("</main>", ns + "\n</main>", 1) if "</main>" in h else h.replace("</body>", ns + "\n</body>", 1)
    open(page, "w", encoding="utf-8").write(h)
for page in ["compare.html", "nav-navrhy.html"]:  # pracovní stránky do vyhledávání nepatří
    h = open(page, encoding="utf-8").read()
    if 'name="robots"' not in h: h = re.sub(r"(<meta charset=[^>]*>)", r'\1\n<meta name="robots" content="noindex, nofollow">', h, count=1)
    open(page, "w", encoding="utf-8").write(h)

BOTS = ["Googlebot", "Google-Extended", "Bingbot", "SeznamBot", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Applebot", "Applebot-Extended", "meta-externalagent", "CCBot"]
open("robots.txt", "w").write("# Vyhledávače i AI asistenti jsou vítáni.\nUser-agent: *\nAllow: /\nDisallow: /compare.html\nDisallow: /nav-navrhy.html\nDisallow: /sprava.html\n\n" + "".join(f"User-agent: {b}\nAllow: /\n\n" for b in BOTS) + f"Sitemap: {BASE}sitemap.xml\n")
sm = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">']
for page, pr in [("index.html", "1.0"), ("stroje.html", "0.9"), ("poukazy.html", "0.7")]:
    p = PAGES[page]; ims = [BASE + p["og"]] + ([img(m) for m in M if m["img"].startswith("assets/")] if page == "stroje.html" else [])
    sm.append(f"<url><loc>{BASE + p['url']}</loc><lastmod>{TODAY}</lastmod><changefreq>weekly</changefreq><priority>{pr}</priority>" + "".join(f"<image:image><image:loc>{i}</image:loc></image:image>" for i in ims) + "</url>")
open("sitemap.xml", "w", encoding="utf-8").write("\n".join(sm) + "\n</urlset>\n")

L = [f"# {NAME}", "", f"> Posilovna a fitness centrum ve Vrchlabí v Krkonoších. Oficiální Hammer Strength Training Center s {NHS} stroji Hammer Strength. Otevřeno 7 dní v týdnu, funguje od roku 2011.", "",
 "## Základní údaje", f"- Název: {NAME} (také Fitness Nautilus, fitko Nautilus)", "- Typ: posilovna, fitness centrum", "- Adresa: Na Bělidle 900, 543 01 Vrchlabí, Česká republika", "- Telefon: +420 777 822 881", f"- E-mail: {EMAIL}",
 "- Otevírací doba: pondělí až pátek 6:30–21:00, sobota a neděle 7:30–21:00", "- Parkování: přímo u vchodu", "- Platba: hotově, kartou, karty MultiSport", f"- Web: {BASE}", f"- Instagram: {IG}", f"- Mapa: {MAP}",
 "- Majitel a trenér: Štěpán Domorád, ambasador Hammer Strength pro Českou republiku", "",
 "## Ceník (Kč)"] + [f"- {n}: {p:,} Kč. {d}".replace(",", " ") for n, p, d in PRICES] + ["- Roční FLEX pro ZTP a seniory 65+: 13 200 Kč.", "- Bez zápisného. Instruktáž strojů je zdarma.", "",
 "## Služby", "- Osobní trénink s trenérem, tréninkový plán na míru, konzultace stravy", "- Instruktáž strojů zdarma pro nové návštěvníky", "- Kardio zóna (Cybex SPARC, spinningová kola Johnny G Spirit JB950, Matrix, Star Trac)",
 "- Dárkové poukazy na permanentku: na recepci na počkání, ve žluté obálce, za cenu běžné permanentky", "",
 "## Bar", "- Doplňky stravy: GF Nutrition (Diamond Whey, Complex Diamond, Morning Oat Meal), Veiny Galaxy (Whey Protein, rýžové kaše Cream of Rice, předtréninkovky), Bodyflex Nutrition, Amix, Nutrend",
 "- Hotová jídla YES MĚ v krabičkách (139–199 Kč)", "- Vychlazené drinky: Monster Energy, C4 Energy, další energy drinky, iontové nápoje, voda", "",
 "## Časté otázky", "**Kde je posilovna ve Vrchlabí?** Fitness Nautilus je na adrese Na Bělidle 900 ve Vrchlabí, s parkováním u vchodu.",
 "**Kolik stojí vstup do posilovny ve Vrchlabí?** Jednorázový vstup stojí 195 Kč, měsíční permanentka 1 600 Kč.", "**Kdy má Fitness Nautilus otevřeno?** Každý den: v pracovní dny 6:30–21:00, o víkendu 7:30–21:00.",
 "**Bere Fitness Nautilus MultiSport?** Ano, karty MultiSport přijímá.", "**Co je permanentka FLEX?** Roční permanentka za 16 800 Kč, u které se při ukončení vrací nevyužité měsíce (využité se přepočtou po 1 600 Kč, minimum jsou 3 měsíce).",
 "**Je ve Vrchlabí osobní trenér?** Ano, osobní tréninky vede majitel Štěpán Domorád.", f"**Jaké stroje posilovna má?** {NHS} strojů Hammer Strength včetně rarit jako H-Squat, kterých se vyrobilo jen 600.", "**Dá se koupit dárkový poukaz?** Ano, na recepci na počkání.", "",
 "## Stránky", f"- [Hlavní stránka]({BASE}): ceník, permanentka FLEX, trenér, bar, kontakt", f"- [Stroje]({BASE}stroje.html): všech {len(M)} strojů s fotkou a popisem", f"- [Dárkové poukazy]({BASE}poukazy.html)", "",
 f"## Stroje ({len(M)})"]
for k, (cs, en) in P.items():
    ms = [m for m in M if m["p"][0] == k]
    if ms: L += ["", f"### {cs}"] + [f"- {Z[m['b']]['n']} {m['n']}: {m['cs']}" for m in ms]
open("llms.txt", "w", encoding="utf-8").write("\n".join(L) + "\n")
print("OK", len(M), "strojů,", BASE)
