/* Fitness Nautilus – přepínač CZ / EN.
   Překládá texty na stránce podle slovníku níže. Nový text = přidat řádek "česky": "anglicky". */
(function () {
  var D = {
    "Aktuality": "News",
    "nového.": "new.",
    "Otevírací doba o svátcích, nové stroje a všechno, co se děje na Bělidle.": "Holiday opening hours, new machines and everything happening at Na Bělidle.",
    "Starší aktuality": "Older news",
    "Číst dál": "Read more",
    "Novinky z fitka": "News from the gym",
    "Správa": "Admin",
    "DOPLŇKY NA BARU": "SUPPLEMENTS AT THE BAR",
    "Protein, nakopávač, kaše": "Protein, pre-workout, cream of rice",
    "Všechno koupíš přímo na baru ve fitku. Ukaž na kartu a vytáhni si ji.": "Buy it all right at the gym bar. Point at a card to pull it out.",
    "Předtréninkovky": "Pre-workouts",
    "Proteiny GF a Veiny": "GF and Veiny proteins",
    "Předtréninkovky Veiny Galaxy": "Veiny Galaxy pre-workouts",
    "Drinky z lednice": "Drinks from the fridge",
    "Proteiny, nakopávače, kaše": "Protein, pre-workouts, cream of rice",
    "Drinky a YES MĚ krabičky": "Drinks and YES MĚ meal boxes",
    "Whey Protein": "Whey Protein",
    "Iontové nápoje a voda": "Isotonic drinks and water",
    "Bar ve fitku": "Gym bar",
    "Na baru.": "At the bar.",
    "Jídlo, drinky, doplňky.": "Food, drinks, supplements.",
    "Nemusíš nic nosit s sebou. U baru najdeš hotová jídla YES MĚ, vychlazené drinky a doplňky stravy od značek, kterým věříme.": "No need to bring anything. At the bar you'll find ready meals from YES MĚ, cold drinks and supplements from brands we trust.",
    "Novinka": "New",
    "YES MĚ krabičky": "YES MĚ meal boxes",
    "Žádné vaření, vážení ani počítání. Hotová jídla se spočítanými hodnotami čekají v lednici u baru.": "No cooking, weighing or counting. Ready meals with calculated macros wait in the fridge by the bar.",
    "Trhané hovězí s rýží a pečenou zeleninou": "Pulled beef with rice and roasted vegetables",
    "YES Chicken – kuřecí prso s rajčatovým pestem a kurkumovou rýží": "YES Chicken – chicken breast with tomato pesto and turmeric rice",
    "Proteinové lívance s vanilkovým krémem a jahodovým džemem": "Protein pancakes with vanilla cream and strawberry jam",
    "Proteinová mléčná rýže s kakaovým krémem a granolou": "Protein rice pudding with cocoa cream and granola",
    "Menu platné od 26. 7. 2026. Nabídka se může měnit, aktuální kousky uvidíš v lednici.": "Menu valid from 26 July 2026. The selection may change; see the fridge for what's in stock.",
    "Lednice u baru": "Fridge by the bar",
    "Vychlazené drinky": "Cold drinks",
    "Energie před tréninkem nebo osvěžení po něm. Vezmi z lednice a zaplať na baru.": "Energy before training or a refresher after. Grab one from the fridge and pay at the bar.",
    "vlastní lednice plná Monsterů": "a whole fridge full of Monster",
    "předtréninkový energy drink": "pre-workout energy drink",
    "Další energy drinky": "More energy drinks",
    "různé značky a příchutě": "various brands and flavours",
    "Iontové a funkční nápoje": "Isotonic and functional drinks",
    "na doplnění tekutin": "to rehydrate",
    "Voda": "Water",
    "když chceš jen pít": "when you just need a drink",
    "Doplňky stravy": "Supplements",
    "Značky na baru": "Brands at the bar",
    "Proteiny, sacharidy, nakopávače i tyčinky. Poradíme, co se ti hodí.": "Protein, carbs, pre-workouts and bars. We'll help you choose.",
    "Diamond Whey 1 kg a 2 kg (náš bestseller), náhrada stravy Complex Diamond, Morning Oat Meal. Štěpán Domorád je ambasadorem GF Nutrition.": "Diamond Whey 1 kg and 2 kg (our bestseller), Complex Diamond meal replacement, Morning Oat Meal. Štěpán Domorád is a GF Nutrition ambassador.",
    "Nově": "New",
    "Nově proteiny Whey Protein v mnoha příchutích, rýžové kaše Cream of Rice a nakopávače.": "New: Whey Protein in lots of flavours, plus Cream of Rice and pre-workouts.",
    "Skvělý poměr cena a kvalita, včetně produktů na spánek a enzymů.": "Great value for money, including sleep and digestive-enzyme products.",
    "Kreatinové bonbóny s německým Creapure.": "Creatine chews with German Creapure.",
    "Proteinové tyčinky.": "Protein bars.",
    "Nabídka na baru se průběžně mění. Novinky sleduj na": "The bar selection changes regularly. Follow what's new on",
    "Bar": "Bar",
    "Jídlo, drinky, doplňky": "Food, drinks, supplements",
    "Co je na baru": "What's at the bar",
    "© 2011–2026 Fitness Nautilus Vrchlabí. Všechna práva vyhrazena. Texty, fotografie a grafika webu jsou chráněny autorským právem; jejich kopírování a další šíření bez souhlasu provozovatele není dovoleno. Hammer Strength, Life Fitness, Nautilus, Veiny Galaxy, GF Nutrition, YES MĚ, Monster Energy a další uvedené značky jsou ochranné známky svých vlastníků. Fotografie trenéra: @adyvecera_photography.": "© 2011–2026 Fitness Nautilus Vrchlabí. All rights reserved. Texts, photos and graphics on this site are protected by copyright; copying or redistributing them without the operator's consent is not permitted. Hammer Strength, Life Fitness, Nautilus, Veiny Galaxy, GF Nutrition, YES MĚ, Monster Energy and other brands mentioned are trademarks of their respective owners. Trainer photo: @adyvecera_photography.",
    "Dárkové poukazy": "Gift vouchers", "Dárkové poukazy – skvělý dárek. Zobrazit": "Gift vouchers – a great gift. View", "Tip na dárek": "Gift tip", "Dárkový poukaz na permanentku": "Gift voucher for a pass", "K dostání na recepci na počkání, ve žluté obálce.": "Available at the reception while you wait, in a yellow envelope.", "Více o poukazech": "More about vouchers", "Poukazy": "Vouchers", "Dárek na počkání": "A gift while you wait", "Dárkový poukaz Fitness Nautilus": "Fitness Nautilus gift voucher", 
    "Předchozí příspěvek": "Previous post", "Další příspěvek": "Next post",
    "PŘÍSPĚVEK · INSTAGRAM": "POST · INSTAGRAM",
    "185 hodnocení na Googlu": "185 reviews on Google", "Další recenze": "Next review", "Předchozí recenze": "Previous review", "Zobrazit na Googlu": "See on Google", 
    "Novinka na baru · Veiny Galaxy": "New at the bar · Veiny Galaxy", "Rýžové kaše.": "Cream of Rice.", "Sacharidy, co chutnají.": "Carbs that taste great.", "Cream of Rice od Veiny Galaxy. Rychlý zdroj sacharidů před tréninkem i po něm. Zalij teplou nebo studenou tekutinou, zamíchej a máš hotovo.": "Cream of Rice by Veiny Galaxy. Fast carbs before or after training. Add hot or cold liquid, stir and you're done.", "příchutí": "flavours", "17 porcí": "17 servings", "sacharidů v porci": "carbs per serving", "Teplá": "Hot", "i studená": "or cold", "sacharidy": "carbs", "bílkoviny": "protein", "Černá sušenka": "Black Biscuit", "Oříškový krém": "Nutty Cream", "Vanilka": "Vanilla", "Skořice": "Cinnamon", "Čokoláda": "Chocolate", "Čoko-banán": "Choco-Banana", "Hodnoty jsou na jednu porci 60 g.": "Values per 60 g serving.", "Rýžové kaše": "Cream of Rice", 
    "Ceník · bez zápisného": "Prices · no joining fee", "Vyber si, jak": "Choose how", "budeš chodit.": "you'll train.", "na jeden trénink": "for one workout", "Bez závazků, přijď si to vyzkoušet": "No commitment, just try it", "Bereme i MultiSport": "MultiSport accepted", "celý rok · vychází na": "full year · works out at", "Nevyužité měsíce ti vrátíme": "We refund unused months", "Výhody ročky, ale bez rizika": "Annual-pass value, zero risk", "Platí 7 dní v týdnu": "Valid 7 days a week", "Delší permanentky": "Longer passes", "Vstupy na kartu": "Multi-visit cards", "ušetříš 300 Kč": "save 300 CZK", "ušetříš 1 200 Kč": "save 1,200 CZK", "ušetříš 3 600 Kč": "save 3,600 CZK", 
    "strojů s fotkou a popisem": "machines with photos and descriptions", "Prohlédnout stroje": "Browse machines", "Všech 72 strojů →": "All 72 machines →", "Všech 72 strojů s popisem": "All 72 machines explained",
    "Přijď si to vyzkoušet. Instruktáž strojů zdarma.": "Come and try it. Free machine intro.",
    "Jak k nám": "How to get here",
    "Nejčastější volba": "Most popular",
    "neomezeně na 30 dní": "unlimited for 30 days",
    "Chodíš kdykoli, 7 dní v týdnu": "Train any time, 7 days a week",
    "Všechny stroje i kardio zóna": "All machines and the cardio zone",
    "Chci měsíční": "I want monthly",
    "FLEX na rok · vratná": "FLEX for a year · refundable",
    "· nevyužité měsíce vrátíme": "· unused months refunded",
    "Další možnosti": "More options",
    "10 vstupů · platnost 3 měsíce": "10 entries · valid 3 months",
    "30 vstupů · platnost 1 rok": "30 entries · valid 1 year",
    "OFICIÁLNÍ HAMMER STRENGTH TRAINING CENTER · VRCHLABÍ": "OFFICIAL HAMMER STRENGTH TRAINING CENTER · VRCHLABÍ",
    "Flex": "Flex", "NEW": "NEW", "Ceník": "Prices", "Stroje": "Machines", "Galerie": "Gallery", "Nakopávače": "Pre-workouts", "Trenér": "Coach", "Kontakt": "Contact",
    "PERMANENTKA FLEX · NOVINKA": "FLEX MEMBERSHIP · NEW", "Rok, který můžeš vrátit": "A year you can take back",
    "Skončíš dřív? Nevyužité měsíce vrátíme.": "Quit early? We refund the unused months.",
    "Zaplatíš rok": "Pay for a year", "16 800 Kč najednou": "16 800 Kč upfront", "Chodíš kdykoli": "Train any time", "7 dní v týdnu": "7 days a week",
    "Skončíš dřív?": "Quit early?", "zbytek vrátíme": "we refund the rest", "měsíčně při celém roce": "per month for a full year", "Spočítat vrácení": "Calculate refund",
    "CENÍK": "PRICES", "Bez závazků i na rok": "No commitment, or a full year", "ZTP a 65+ levněji.": "Disabled & 65+ pay less.",
    "Jednorázový vstup": "Single entry", "10 vstupů": "10 entries", "Měsíční permanentka": "Monthly pass", "FLEX na rok": "FLEX for a year",
    "Bereme MultiSport, hotovost i kartu.": "We accept MultiSport, cash and cards.", "Celý ceník": "Full price list",
    "VYBAVENÍ · 7 ZNAČEK": "EQUIPMENT · 7 BRANDS", "Stroje, na kterých trénují profíci": "Machines the pros train on", "7 profi značek pod jednou střechou.": "7 pro brands under one roof.",
    "Platforma HS": "HS platform", "Kardio": "Cardio", "GALERIE": "GALLERY", "Takhle to u nás vypadá": "This is what it looks like",
    "Další fotky a videa na Instagramu.": "More photos and videos on Instagram.", "Lavice": "Benches", "Bar s doplňky": "Supplement bar", "Celé fitko": "The whole gym", "Klec": "Rack",
    "Otevřít galerii": "Open gallery", "MAJITEL · TRENÉR": "OWNER · COACH", "15 let praxe, závodník Men's Classic.": "15 years of experience, Men's Classic competitor.",
    "Instruktáž strojů zdarma": "Free machine intro", "Osobní trénink a plán": "Personal training & plan", "Domluvit trénink": "Book a session",
    "KONTAKT": "CONTACT", "Parking u dveří · otevřeno 7 dní v týdnu.": "Parking at the door · open 7 days a week.", "Zavolej": "Call", "Napiš": "Email",
    "Navigovat": "Directions", "Mapa a formulář": "Map & form", "Vyber si svou galaxii": "Pick your galaxy", "Ukaž na kartu a vytáhni si ji.": "Point at a card to pull it out.",
    "Vratná permanentka": "Refundable membership", "Vstupy a permanentky": "Entries & memberships", "7 profi značek": "7 pro brands", "Jak to u nás vypadá": "What it looks like",
    "Veiny Galaxy na baru": "Veiny Galaxy at the bar", "Mapa a otevírací doba": "Map & opening hours", "Zavolat 777 822 881": "Call +420 777 822 881", "První trénink": "First session",
    "OFICIÁLNÍ HAMMER STRENGTH TRAINING CENTER": "OFFICIAL HAMMER STRENGTH TRAINING CENTER", "FITNESS NAUTILUS · VRCHLABÍ · OD ROKU 2011": "FITNESS NAUTILUS · VRCHLABÍ · SINCE 2011",
    "Posilovna,": "A gym", "kde se": "where we", "maká.": "grind.",
    "Fitness Nautilus na Bělidle ve Vrchlabí. Profi stroje Hammer Strength, Life Fitness a Nautilus, bar s doplňky a trenér, který ti všechno ukáže zdarma.": "Fitness Nautilus in Vrchlabí, the gateway to the Krkonoše mountains. Pro machines by Hammer Strength, Life Fitness and Nautilus, a supplement bar and a coach who shows you everything for free. Drop-in visitors welcome.",
    "Profi stroje Hammer Strength, bar s doplňky a trenér, který ti vše ukáže zdarma.": "Pro Hammer Strength machines, a supplement bar and a free machine intro. Drop-ins welcome.",
    "Ceník a FLEX": "Prices & FLEX", "PRÁVĚ OTEVŘENO": "OPEN NOW", "OTEVŘENO KAŽDÝ DEN": "OPEN EVERY DAY", "o víkendu 7:30–21:00": "weekends 7:30–21:00", "JEDNORÁZOVÝ VSTUP": "DAY PASS",
    "ZTP a 65+ 160 Kč": "disabled & 65+ 160 Kč", "PERMANENTKA FLEX": "FLEX MEMBERSHIP", "Vratná": "Refundable", "nevyužité měsíce vrátíme": "unused months refunded",
    "NA BĚLIDLE 900": "NA BĚLIDLE 900", "přímo u dveří": "right at the door",
    "PO–PÁ 6:30–21:00 — SO–NE 7:30–21:00 — PARKOVÁNÍ U DVEŘÍ — MULTISPORT — BAR S DOPLŇKY — INSTRUKTÁŽ ZDARMA —": "MON–FRI 6:30–21:00 — SAT–SUN 7:30–21:00 — FREE PARKING — MULTISPORT — SUPPLEMENT BAR — FREE MACHINE INTRO —",
    "Otevřeno každý den": "Open every day", "Rok založení": "Founded", "Značek strojů": "Machine brands", "Let praxe trenéra": "Years of coaching", "Instruktáž strojů": "Machine intro",
    "Tady se trénuje na originálech.": "Train on the originals.",
    "Fitness Nautilus je oficiální Hammer Strength Training Center. Celá zóna plate-loaded strojů od Garyho Jonese, zakladatele značky, pod neonem, který znáš z Instagramu.": "Fitness Nautilus is an official Hammer Strength Training Center. A whole zone of plate-loaded machines by Gary Jones, the founder of the brand, under the neon you know from Instagram.",
    "Celá zóna plate-loaded strojů od zakladatele značky Garyho Jonese.": "A whole zone of plate-loaded machines by founder Gary Jones.",
    "Prohlédni si stroje": "See the machines", "HAMMER STRENGTH PLATFORMA": "HAMMER STRENGTH PLATFORM", "Z našeho Instagramu": "From our Instagram", "Sledovat": "Follow",
    "To se mi líbí": "likes", "více": "more", "Zobrazit všechny komentáře (3)": "View all 3 comments", "Přidej komentář…": "Add a comment…",
    "Co je": "What's", "tvůj cíl?": "your goal?", "Najeď na kartu. Ke každému cíli ti Štěpán sestaví plán.": "Pick a card. Štěpán builds a plan for every goal.",
    "Zhubnout": "Lose weight", "Spálit přebytečný tuk": "Burn the extra fat", "Nabrat svaly": "Build muscle", "Síla a objem": "Strength and size", "Kondice": "Fitness",
    "Cítit se fit každý den": "Feel fit every day", "Zdravá záda": "Healthy back", "Konec bolesti zad": "No more back pain", "Doplňky": "Supplements", "Bar přímo v posilovně": "A bar right in the gym",
    "NOVINKA": "NEW", "Permanentka FLEX.": "FLEX membership.", "Vratná.": "Refundable.",
    "Rok cvičení za 16 800 Kč. Přestaneš chodit? Využité měsíce přepočteme po 1 600 Kč a zbytek ti vrátíme. Minimálně účtujeme 3 měsíce.": "A year of training for 16 800 Kč. Stop coming? We count the months you used at 1 600 Kč and refund the rest. Minimum charge is 3 months.",
    "Rok za 16 800 Kč. Skončíš dřív? Zbytek vrátíme.": "A year for 16 800 Kč. Quit early? We refund the rest.",
    "ZTP a senioři 65+: 13 200 Kč. Vrácení peněz domluv předem s majitelem.": "Disabled & seniors 65+: 13 200 Kč. Arrange refunds with the owner in advance.",
    "Kdy bys přestal chodit?": "When would you stop?", "Po 3 měsících": "After 3 months", "Po 6 měsících": "After 6 months", "Po 9 měsících": "After 9 months", "Celý rok": "Full year",
    "využité měsíce": "months used", "vrátíme ti": "refunded", "Zaplatíš jen": "You pay only", "Vrátíme ti": "We refund", "ze zaplacených 16 800 Kč": "of the 16 800 Kč paid",
    "Ušetříš oproti měsíční": "You save vs. monthly", "Nejkratší účtovaná doba jsou 3 měsíce. Výpočet pro klasickou cenu.": "Minimum charge is 3 months. Standard price.",
    "KLASICKÉ": "STANDARD", "ZTP · 65+": "DISABLED · 65+", "10 vstupů · 3 měsíce": "10 entries · 3 months", "30 vstupů · 1 rok": "30 entries · 1 year",
    "Permanentka 1 měsíc": "1-month pass", "Permanentka 3 měsíce": "3-month pass", "Permanentka 6 měsíců": "6-month pass", "Permanentka 12 měsíců": "12-month pass",
    "FLEX 12 měsíců · vratná": "FLEX 12 months · refundable", "Bereme karty MultiSport. Platit můžeš i hotově nebo kartou.": "We accept MultiSport cards. You can also pay in cash or by card.",
    "7 značek.": "7 brands.", "Nula kompromisů.": "Zero compromises.",
    "Posilovací stroje Hammer Strength, Life Fitness, Nautilus, Grünsport a Trofit. Kardio zóna Nautilus, Matrix a Star Trac. Bar s doplňky výživy.": "Strength machines by Hammer Strength, Life Fitness, Nautilus, Grünsport and Trofit. Cardio by Nautilus, Matrix and Star Trac. A supplement bar.",
    "PLATFORMA HAMMER STRENGTH": "HAMMER STRENGTH PLATFORM", "LIFE FITNESS ZÓNA": "LIFE FITNESS ZONE", "KARDIO STAR TRAC · MATRIX": "CARDIO STAR TRAC · MATRIX",
    "Takhle to u nás": "This is what it", "vypadá": "looks like", "Žluté železo, gumová podlaha, bar s doplňky a výhled ven. Přijď se podívat osobně.": "Yellow iron, rubber floors, a supplement bar and a view outside. Come and see it in person.",
    "LAVICE A JEDNORUČKY": "BENCHES & DUMBBELLS", "BAR S DOPLŇKY": "SUPPLEMENT BAR", "KLEC A PLATFORMA": "RACK & PLATFORM",
    "NAKOPÁVAČE NA BARU · K DOSTÁNÍ VE FITKU": "PRE-WORKOUTS AT THE BAR · AVAILABLE IN THE GYM",
    "Předtréninkovky, po kterých vylítneš z orbity. Vyber si svou galaxii a kup ji rovnou na baru.": "Pre-workouts that launch you out of orbit. Pick your galaxy and buy it right at the bar.",
    "545 g · 30 dávek · 300 mg kofeinu": "545 g · 30 servings · 300 mg caffeine", "Pre-workout · 480 g · cca 30 dávek": "Pre-workout · 480 g · approx. 30 servings", "Kup na baru ve fitku": "Buy it at the gym bar",
    "ZAČNI JEŠTĚ TENHLE TÝDEN": "START THIS WEEK", "Ozvi se.": "Get in touch.", "Zbytek vyřešíme.": "We'll handle the rest.",
    "Nech nám jméno a telefon. Štěpán se ti ozve, ukáže ti stroje zdarma a poradí, jakou permanentku zvolit.": "Leave your name and phone. Štěpán will call you back, show you the machines for free and help you pick a membership.",
    "Nech číslo, Štěpán se ti ozve.": "Leave your number, Štěpán will call back.",
    "JMÉNO": "NAME", "TELEFON": "PHONE", "CO TĚ ZAJÍMÁ": "INTERESTED IN", "Permanentka FLEX": "FLEX membership", "Osobní trénink": "Personal training", "Instruktáž zdarma": "Free intro",
    "Něco jiného": "Something else", "ZPRÁVA (NEPOVINNÉ)": "MESSAGE (OPTIONAL)", "Odeslat Štěpánovi": "Send to Štěpán",
    "MAJITEL · TRENÉR · INSTRUKTOR": "OWNER · COACH · INSTRUCTOR",
    "Absolvent trenérské školy Petra Stacha s vyznamenáním, přes 15 let v silovém tréninku. Stroje ti ukáže zdarma. Na osobním tréninku tě pohlídá celou dobu, sestaví plán a poradí se stravou.": "Graduated with honours from Petr Stach's coaching school, 15+ years in strength training. He'll show you the machines for free. In personal training he coaches you the whole session, builds your plan and advises on nutrition.",
    "15 let v silovém tréninku. Stroje ti ukáže zdarma, sestaví plán a poradí se stravou.": "15 years in strength training. Free machine intro, training plans and nutrition advice.",
    "Plán na míru": "Custom plan", "Konzultace stravy": "Nutrition advice", "Uvidíme se": "See you", "na Bělidle.": "at Bělidlo.",
    "Po–Pá 6:30–21:00 · So–Ne 7:30–21:00": "Mon–Fri 6:30–21:00 · Sat–Sun 7:30–21:00", "Navigovat – Google Mapy": "Directions – Google Maps",
    "© Fitness Nautilus Vrchlabí · od 2011": "© Fitness Nautilus Vrchlabí · since 2011", "Zavolat": "Call",
    "Otevřít menu": "Open menu", "Zavřít menu": "Close menu", "Hlavní menu": "Main menu", "Mobilní menu": "Mobile menu", "Rychlé akce": "Quick actions",
    "Jan Novák": "John Smith", "Např. chci zhubnout, mám čas ráno…": "E.g. I want to lose weight, I train in the mornings…",
    "Kdy bys přestal chodit": "When would you stop", "Typ ceny": "Price type", "Předchozí nakopávač": "Previous pre-workout", "Další nakopávač": "Next pre-workout", "Vyber nakopávač": "Pick a pre-workout",
    "Vyplň prosím jméno a telefon (aspoň 9 číslic).": "Please fill in your name and phone (at least 9 digits).",
    "Otevírá se ti e-mail s vyplněnou zprávou – stačí ho odeslat. Nebo rovnou zavolej na 777 822 881.": "Your email app is opening with the message ready – just send it. Or call +420 777 822 881."
  };
  var R = [
    [/^DNES OD (.+)$/, "TODAY FROM $1"], [/^(.+) Kč \/ měs\.$/, "$1 Kč / month"], [/^ZÍTRA OD (.+)$/, "TOMORROW FROM $1"], [/^v týdnu (.+)$/, "weekdays $1"],
    [/^(\d+) × 1 600 Kč$/, "$1 × 1 600 Kč"], [/^celý rok = jen 1 400 Kč měsíčně$/, "full year = just 1 400 Kč a month"],
    [/^12 × 1 600 Kč by bylo 19 200 Kč$/, "12 × 1 600 Kč would be 19 200 Kč"], [/^Zobrazit všechny komentáře \((\d+)\)$/, "View all $1 comments"]
  ];
  var ATTR = ["placeholder", "aria-label", "alt", "title"];
  var lang = "cs", orig = new WeakMap(), origA = new WeakMap(), busy = false, last = new WeakMap();
  function norm(t) { return t.replace(/\s+/g, " ").trim(); }
  function tr(t) { var k = norm(t); if (D[k]) return D[k]; for (var i = 0; i < R.length; i++) if (R[i][0].test(k)) return k.replace(R[i][0], R[i][1]); return null; }
  function walk(root, toEn) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
    while ((n = w.nextNode())) { var p = n.parentElement; if (!p || p.closest("script,style,svg") || !n.textContent.trim()) continue; list.push(n); }
    list.forEach(function (n) {
      if (toEn) { var e = tr(n.textContent); if (e === null || norm(n.textContent) === e) return; if (!orig.has(n)) orig.set(n, n.textContent); setT(n, e); }
      else if (orig.has(n)) { var o = orig.get(n); orig.delete(n); last.set(n, o); n.textContent = o; }
    });
    (root.querySelectorAll ? root.querySelectorAll("[" + ATTR.join("],[") + "]") : []).forEach(function (el) {
      ATTR.forEach(function (a) { var v = el.getAttribute(a); if (!v) return; var m = origA.get(el) || {};
        if (toEn) { var e = tr(v); if (e !== null) { if (!(a in m)) m[a] = v; el.setAttribute(a, e); origA.set(el, m); } }
        else if (a in m) { el.setAttribute(a, m[a]); delete m[a]; } });
    });
  }
  function apply(l) {
    lang = l; busy = true; document.documentElement.lang = l === "en" ? "en" : "cs"; walk(document.body, l === "en");
    document.querySelectorAll(".langsw button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.l === l); });
    busy = false;
  }
  function setT(n, e) { var lead = n.textContent.match(/^\s*/)[0], tail = n.textContent.match(/\s*$/)[0], v = lead + e + tail; if (n.textContent !== v) { n.textContent = v; } last.set(n, v); }
  function one(n) { if (last.get(n) === n.textContent) return; var p = n.parentElement; if (!p || p.closest("script,style,svg")) return; var e = tr(n.textContent); if (e === null) { orig.delete(n); return; } if (norm(n.textContent) === e) { last.set(n, n.textContent); return; } orig.set(n, n.textContent); setT(n, e); }
  new MutationObserver(function (ms) {
    if (lang !== "en") return;
    ms.forEach(function (m) {
      if (m.type === "characterData") one(m.target);
      else m.addedNodes.forEach(function (x) { if (x.nodeType === 3) one(x); else if (x.nodeType === 1) { var w = document.createTreeWalker(x, NodeFilter.SHOW_TEXT, null), t; while ((t = w.nextNode())) one(t); } });
    });
  }).observe(document.body, { subtree: true, childList: true, characterData: true });
  document.querySelectorAll(".langsw button").forEach(function (b) { b.addEventListener("click", function () { apply(b.dataset.l); }); });
  window.fnI18nAdd = function (cs, en) { if (!cs || !en) return; D[norm(cs)] = en; if (lang === "en") { busy = true; walk(document.body, true); busy = false; } };
  // výchozí jazyk je vždy čeština; angličtina jen po kliknutí na EN nebo přes odkaz ?lang=en
  try { localStorage.removeItem("fnLang"); } catch (e) {}
  if (new URLSearchParams(location.search).get("lang") === "en") setTimeout(function () { apply("en"); }, 0); else apply("cs");
})();
