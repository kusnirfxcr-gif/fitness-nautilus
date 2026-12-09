# Fitness Nautilus Vrchlabí – web

Nový web posilovny Fitness Nautilus (Na Bělidle 900, Vrchlabí) v barvách žlutá a černá.

## Obsah

- `index.html` – celá stránka (úvodní animace s logem Hammer Strength, otevírací doba 7 dní v týdnu, FLEX kalkulačka, ceník, stroje, galerie, 3D karusel nakopávačů Veiny Galaxy, trenér, kontakt)
- `style.css` – animace a responzivní pravidla
- `script.js` – karusel Veiny Galaxy (automatické přepínání, šipky, záložky), stav „právě otevřeno“, zvýraznění dnešního dne, FLEX kalkulačka, přepínač cen Klasické / ZTP · 65+
- `assets/` – fotky posilovny, logo Fitness Nautilus, loga značek strojů

Žádný build ani závislosti. Stačí otevřít `index.html` v prohlížeči.

- `compare.html` – srovnání současného a nového webu vedle sebe (mobil / počítač), na prezentaci
- `stroje.html`, `stroje.css`, `stroje.js`, `stroje-data.js` – stránka se 72 stroji (texty se upravují ve `stroje-data.js`, fotky nových strojů jsou v `assets/stroje/`)
- `poukazy.html`, `poukazy.css`, `poukazy.js` – stránka Dárkové poukazy. Na telefonu na ni vede animace tří poukazů v úvodu hlavní stránky (kód ve `fx.js`, část „DÁRKOVÉ POUKAZY“), na počítači pruh pod ceníkem a tlačítko v menu Ceník
- `assets/poukaz.webp|jpg` (velký) a `assets/poukaz-s.webp|jpg` (malý) – obrázek poukazu překreslený podle skutečného poukazu
- Formulář „Ozvi se“ zatím otevře předvyplněný e-mail na stepan.domorad@seznam.cz. Pro odesílání bez e-mailového klienta stačí napojit např. Formspree.

## Zveřejnění přes GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → branch `main`, složka `/ (root)` → Save.

## Zbývá doplnit

- fotka Štěpána Domoráda (sekce Trenér)
- mapa Google Maps (sekce Kontakt)
- označení „oficiální Hammer Strength gym“ používat jen se souhlasem značky / distributora

## Dárkové poukazy – co si ohlídat

- Ceny permanentek na stránce poukazů jsou opsané z ceníku. Když se ceník změní, uprav je i v `poukazy.html` (část „Na co je“).
- Odpočet do Štědrého dne se ukazuje sám jen od 9. 11. do 23. 12., jindy je schovaný.
- Text vychází z článku „Dárkové poukazy – skvělý dárek“ na původním webu a ze storky na Instagramu („skvělý dárek“, „na počkání na baru“).

## Jak upravit pruh s aktualitami (bez programování)

Na GitHubu otevři soubor `aktuality.json`, klikni na tužku (Edit) a uprav:

- `"zobrazit": true` / `false` – zapne nebo vypne žlutý pruh nahoře
- `"nadpis"` a `"text"` – co se zobrazí (česky), `"nadpis_en"` a `"text_en"` – anglicky
- `"odkaz"` – kam pruh vede (např. `#cenik`, `#flex` nebo celá adresa)

Ulož přes „Commit changes“. Za minutu se změna objeví na webu.

## Angličtina

Přepínač CZ / EN je v hlavičce. Překlady jsou v souboru `i18n.js` (řádky `"česky": "anglicky"`). Odkaz rovnou v angličtině: `?lang=en`.
