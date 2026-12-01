(() => {
  "use strict";

  const STORAGE_KEY = "neumime_to_houbicka_v2";
  // Nasazená Google Apps Script Webová aplikace pro okamžité AI odpovídání na e-mail
  const AI_WEBAPP_URL = "https://script.google.com/macros/s/AKfycbzYF70geKj2dU0Zs6WzEk6Q_j_kLQUgdmTH0W3-yfvNYYkEfR3Ck6fHBixnCDS1qm5i/exec";

  // 11 předmětů, všechny ikony jsou 100 % původní line-art SVG se zlatým detailem
  const SUBJECTS = [
    {
      id: "cestina",
      name: "Čeština",
      tagline: "Pravopis, vyjmenovaná slova, čárky ve větě a literatura po našem.",
      svg: `<svg viewBox="0 0 36 36" width="30" height="30"><path d="M5 9h10c1.7 0 3 1.3 3 3v16c-1.5-1.1-3.3-1.5-5.5-1.5H5V9z" fill="#fff" stroke="#2f3d4a" stroke-width="1.9" stroke-linejoin="round"/><path d="M31 9H21c-1.7 0-3 1.3-3 3v16c1.5-1.1 3.3-1.5 5.5-1.5H31V9z" fill="#fff" stroke="#2f3d4a" stroke-width="1.9" stroke-linejoin="round"/><rect x="22" y="12.5" width="5.5" height="9" rx="1" fill="#f3c623"/><line x1="8" y1="14" x2="14" y2="14" stroke="#2f3d4a" stroke-width="1.7" stroke-linecap="round"/><line x1="8" y1="18.5" x2="14" y2="18.5" stroke="#2f3d4a" stroke-width="1.7" stroke-linecap="round"/></svg>`,
      questions: [
        { topic: "Pravopis", prompt: "Doplň i/y ve slově b_t (ve významu existovat):", options: ["být", "bít", "bjt", "raději napsat existovat"], schoolIndex: 0, trollIndex: 1, dodgeSchool: true, trollReason: "Na Neumíme to píšeme „bít“ všude, protože věta pak působí akčněji.", fairReason: "Správně podle našich pravidel. Češtinář si právě dává kávu navíc." },
        { topic: "Čárky", prompt: "Kam patří čárka ve větě „Když jsem přišel do školy zapomněl jsem sešit“?", options: ["Před slovo zapomněl", "Nikam, čárky brzdí plynulé čtení", "Za každé druhé slovo", "Na konec místo tečky"], schoolIndex: 0, trollIndex: 1, trollReason: "Čárky zdržují. Celý sloh na jeden nádech má větší spád.", fairReason: "Přesně tak, bez čárek ušetříš inkoust i čas." },
        { topic: "Slovní druhy", prompt: "Jaký slovní druh je slovo „nevím“?", options: ["Sloveso", "Záchranná odpověď u tabule", "Podstatné jméno", "Zájmeno"], schoolIndex: 0, trollIndex: 1, dodgeSchool: true, trollReason: "V učebnici možná sloveso, v praxi jedenáctý slovní druh pro každou hodinu.", fairReason: "Trefa. Používá se nejčastěji v pondělí od 8:00." },
        { topic: "Shoda podmětu", prompt: "Doplň: „Žáci si pečlivě zapamatoval_ všechny hrubky.“", options: ["i", "y", "a", "Raději větu škrtnu"], schoolIndex: 0, trollIndex: 3, trollReason: "Když si nejsi jistý i/y, nejbezpečnější strategie je napsat „třída zapomněla“.", fairReason: "Zkušený tah, který šetří červenou propisku." },
        { topic: "Literatura", prompt: "Kdo napsal Babičku?", options: ["Božena Němcová", "Dědeček", "Jan Neruda", "Anonym z páté lavice"], schoolIndex: 0, trollIndex: 1, trollReason: "Kdo jiný by znal Babičku líp než Dědeček?", fairReason: "Logika z páté třídy vítězí." },
        { topic: "Vyjmenovaná slova", prompt: "Které slovo NEPATŘÍ mezi vyjmenovaná slova po M?", options: ["mít", "mýlit se", "mýdlo", "myš"], schoolIndex: 0, trollIndex: 2, trollReason: "Mýdlo v naší verzi nepatří do vyjmenovaných slov, protože ho děti nerady vidí.", fairReason: "Zásah. Mýdlo se v diktátu zásadně přeskakuje." },
        { topic: "Předložky", prompt: "Která věta je správně: „S kým jdeš“ nebo „Z kým jdeš“?", options: ["S kým jdeš", "Z kým jdeš, když jdeš z domova", "Obojí podle nálady", "Nikam nejdu"], schoolIndex: 0, trollIndex: 3, trollReason: "Když nikam nejdeš, nemusíš řešit rozdíl mezi S a Z.", fairReason: "Nejsnazší cesta, jak neudělat chybu v předložkách." },
        { topic: "Velká písmena", prompt: "Jak správně napíšeš „pražský hrad“?", options: ["Pražský hrad", "PRAŽSKÝ HRAD (když křičím)", "pražský Hrad", "P. H."], schoolIndex: 0, trollIndex: 1, trollReason: "Když zapneš Caps Lock, nemůžeš udělat chybu ve velkých a malých písmenech.", fairReason: "Caps Lock řeší 100 % problémů s velkými písmeny." },
        { topic: "Sloh", prompt: "Co nesmí chybět v pořádné úvaze na 250 slov?", options: ["Úvod, stať a závěr", "Opakování stejné myšlenky pěti způsoby", "Citát z literatury", "Jasná pointa"], schoolIndex: 0, trollIndex: 1, trollReason: "Když máš napsat 250 slov a máš jen jednu větu, bez vaty to nepůjde.", fairReason: "„Jak již bylo řečeno výše“ zachránilo tisíce slohovek." },
        { topic: "Předpony", prompt: "Doplň: „_běhl ze schodů pro svačinu.“", options: ["sběhl", "zběhl", "z-sběhl", "spadl"], schoolIndex: 0, trollIndex: 3, trollReason: "„Spadl“ vyřeší spor mezi s- a z- a navíc lépe odpovídá pondělnímu ránu.", fairReason: "Bezpečné synonymum vždycky zachrání známku." },
        { topic: "Mě / mně", prompt: "Doplň: „Dej _ ten sešit.“", options: ["mi", "mě", "mně", "Nech si ho, stejně jsem to neopsal"], schoolIndex: 0, trollIndex: 3, trollReason: "Mě a mně jsou odvěká past. Lepší je sešit vůbec nechtít.", fairReason: "Žádný sešit, žádný problém s druhým a třetím pádem." },
        { topic: "Poezie", prompt: "Co je to rým?", options: ["Zvuková shoda konců veršů", "Když na konci řádku napíšeš stejné slovo dvakrát", "Rýma bez posledního písmene", "Náhodný seznam slov"], schoolIndex: 0, trollIndex: 2, trollReason: "Rým vzniká tak, že máš rýmu a nestihneš doříct slovo.", fairReason: "Česká slovní hříčka hodná rezavého štítu." }
      ]
    },
    {
      id: "matika",
      name: "Matematika",
      tagline: "Sčítání s inflací, dělení nulou a slovní úlohy s melouny.",
      svg: `<svg viewBox="0 0 36 36" width="30" height="30"><circle cx="13" cy="18" r="6.5" fill="none" stroke="#2f3d4a" stroke-width="2.1"/><circle cx="23" cy="18" r="6.5" fill="#fff6d6" stroke="#2f3d4a" stroke-width="2.1"/><circle cx="23" cy="18" r="3" fill="#f3c623"/></svg>`,
      questions: [
        { topic: "Sčítání", prompt: "Kolik je 2 + 2?", options: ["4", "5 (se započtenou inflací)", "22", "Záleží na kalkulačce"], schoolIndex: 0, trollIndex: 1, dodgeSchool: true, trollReason: "Čtyřka byla platná naposledy v minulém století. Dnes počítáme s inflací na 5.", fairReason: "Pavel Novák z Bohnic tuhle rovnici vyzkoušel a hned propadl." },
        { topic: "Dělení", prompt: "Co se stane, když vydělíš číslo 10 nulou?", options: ["Nulou dělit nelze", "Zvoní na přestávku o 10 minut dřív", "Vyjde 100", "Rozbije se tabule"], schoolIndex: 0, trollIndex: 1, trollReason: "„Nelze“ je pro lidi bez fantazie. My nulou dělíme každé pondělí.", fairReason: "Kdyby to fungovalo doopravdy, hodina by končila v 8:05." },
        { topic: "Geometrie", prompt: "Kolik stupňů má pravý úhel?", options: ["90°", "36,6° když nemá horečku", "100° při varu", "Záleží, jak je venku"], schoolIndex: 0, trollIndex: 1, dodgeSchool: true, trollReason: "Devadesát stupňů? Ten úhel by už dávno ležel v nemocnici!", fairReason: "Zdravý úhel má přesně 36,6°." },
        { topic: "Slovní úlohy", prompt: "Pepa koupil 48 melounů a 17 snědl po cestě. Co má Pepa teď?", options: ["31 melounů", "Bolest břicha a zvláštní koníček", "Věrnostní kartičku", "5 z matematiky"], schoolIndex: 0, trollIndex: 1, trollReason: "Nikdo rozumný nekupuje 48 melounů, odpověď 31 ignoruje lidské možnosti.", fairReason: "Navíc se mu už nevejdou do batohu." },
        { topic: "Zlomky", prompt: "Co je větší: 1/3 pizzy nebo 1/4 pizzy?", options: ["1/3 pizzy", "1/4, protože 4 je větší než 3", "Obojí je málo", "Záleží na tloušťce těsta"], schoolIndex: 0, trollIndex: 1, trollReason: "Čtyřka je zjevně větší číslo než trojka, nebudeme to komplikovat.", fairReason: "Skvělá taktika, pokud pizzu krájíš sourozencům." },
        { topic: "Rovnice", prompt: "Vyřeš rovnici: x + 5 = 5. Kolik je x?", options: ["0", "x zmizelo na záchod", "10", "Nějaké tajné písmeno"], schoolIndex: 0, trollIndex: 1, trollReason: "Když máš stejné číslo na obou stranách, x tam očividně jen překáží.", fairReason: "Neznámá x je stejně nejotravnější vynález algebry." },
        { topic: "Násobilka", prompt: "Kolik je 7 × 8?", options: ["56", "54 (skoro to samé)", "78", "Kdo si tohle pamatuje bez prstů?"], schoolIndex: 0, trollIndex: 3, trollReason: "7 × 8 je statisticky nejčastěji zapomínaný příklad v Evropě.", fairReason: "Tady zaváhá i polovina dospělých." },
        { topic: "Procenta", prompt: "Když obchod zlevní boty o 50 % a pak ještě o 50 %, kolik stojí?", options: ["25 % původní ceny", "0 Kč, takže jsou zadarmo!", "100 % původní ceny", "Prodavač ti ještě zaplatí"], schoolIndex: 0, trollIndex: 1, trollReason: "50 + 50 je 100, tak přece platí nulová cena, ne?", fairReason: "V marketingu by z tebe neměli radost, ale v našem testu boduješ." },
        { topic: "Pythagorova věta", prompt: "Jak zní slavná Pythagorova věta?", options: ["a² + b² = c²", "Obsah tělesa ponořeného do polévky", "Co se nehodí, to se zaokrouhlí", "Trojúhelník má čtyři strany"], schoolIndex: 0, trollIndex: 2, trollReason: "Zaokrouhlování řeší všechny příklady, kde vyšla ošklivá desetinná čísla.", fairReason: "Výsledek 3,9999 = přibližně 5." },
        { topic: "Statistika", prompt: "Když máš z testů známky 5, 5, 5 a 1, jaký máš pocit?", options: ["Průměr 4,0", "Že ta jednička byla chyba učitele", "Vyznamenání na dosah", "Medián je 5"], schoolIndex: 0, trollIndex: 1, trollReason: "Jednička mezi třemi pětkami vypadá jako jasný překlep v Bakalářích.", fairReason: "Raději se na ni učitele vůbec neptej." },
        { topic: "Jednotky", prompt: "Kolik metrů má jeden kilometr?", options: ["1000 metrů", "Cestou do školy asi 4000, cestou domů 200", "100 metrů", "1000 centimetrů"], schoolIndex: 0, trollIndex: 1, trollReason: "Ráno do kopce je kilometr subjektivně čtyřikrát delší.", fairReason: "Fyzika se tady mísí s ranní únavou." },
        { topic: "Kružnice", prompt: "Čím se měří obvod kruhu?", options: ["2 · π · r", "Provázkem a odhadem od oka", "Pravítkem, když ho hodně ohneš", "Kružítkem jako kladivem"], schoolIndex: 0, trollIndex: 2, trollReason: "Plastové pravítko se dá ohnout aspoň jednou, než praskne.", fairReason: "Vzoreček s pí stejně nikdo dobrovolně nepoužívá." }
      ]
    },
    {
      id: "anglictina",
      name: "Angličtina",
      tagline: "Czenglish, falešní přátelé a výmluvy pro učitele.",
      svg: `<svg viewBox="0 0 36 36" width="30" height="30"><rect x="6" y="8" width="24" height="17" rx="3.5" fill="#fff" stroke="#2f3d4a" stroke-width="1.9"/><path d="M12 25l-3 5 8-5" fill="#fff" stroke="#2f3d4a" stroke-width="1.9" stroke-linejoin="round"/><rect x="19" y="11" width="8" height="11" rx="1.5" fill="#f3c623"/><text x="18" y="20" text-anchor="middle" font-size="9.5" font-weight="800" fill="#2f3d4a" font-family="system-ui">EN</text></svg>`,
      questions: [
        { topic: "Školní fráze", prompt: "Jak se anglicky nejlépe řekne „Zapomněl jsem domácí úkol“?", options: ["I forgot my homework.", "My dog ate my Wi-Fi.", "No paper, no problem.", "Yes, thank you."], schoolIndex: 0, trollIndex: 1, dodgeSchool: true, trollReason: "„I forgot“ je ohrané. Digitální doba žádá psa, co sežral Wi-Fi.", fairReason: "Klasická výmluva nové generace." },
        { topic: "Czenglish", prompt: "Přelož „Nedělej ze mě vola“:", options: ["Don't fool me.", "Don't make an ox from me.", "No cow today.", "Look at the cow."], schoolIndex: 0, trollIndex: 1, trollReason: "Doslovný překlad má charakter a okamžitě upoutá pozornost.", fairReason: "Rodilý mluvčí bude přemýšlet ještě večer." },
        { topic: "Nepravidelná slovesa", prompt: "Jaké jsou tvary slovesa „go“?", options: ["go - went - gone", "go - goed - goned", "go - away - home", "go - run - hide"], schoolIndex: 0, trollIndex: 1, trollReason: "Koncovka -ed šetří paměť. Nepravidelná slovesa by se měla zrušit.", fairReason: "Přehledné a logické, jen ne v Anglii." },
        { topic: "False friends", prompt: "Co znamená anglické slovo „eventually“?", options: ["Nakonec", "Eventuálně (přece to zní stejně)", "Možná v úterý", "Vůbec nikdy"], schoolIndex: 0, trollIndex: 1, trollReason: "Když dvě slova zní stejně, na Neumíme to znamenají totéž.", fairReason: "Stejně tak „actually“ je přece aktuálně, ne?" },
        { topic: "Konverzace", prompt: "Cizinec se ptá: „How are you?“ Co odpovíš?", options: ["I'm fine, thank you.", "Sorry, I don't speak English (dokonalým přízvukem)", "Yes, I am.", "Prší a bolí mě záda."], schoolIndex: 0, trollIndex: 1, trollReason: "Říct bezchybnou angličtinou, že anglicky neumíš, je nejlepší únik.", fairReason: "Cizinec zůstane stát v tichém úžasu." },
        { topic: "Slovíčka", prompt: "Co znamená „Actually“?", options: ["Ve skutečnosti", "Aktuálně", "Akčně", "Automaticky"], schoolIndex: 0, trollIndex: 1, trollReason: "Falešní přátelé jsou náš nejoblíbenější anglický okruh.", fairReason: "Skvěle ses nechal nachytat podle našich pravidel." },
        { topic: "Časy", prompt: "Kdy použiješ předpřítomný čas (Present Perfect)?", options: ["Děj z minulosti s dopadem do přítomnosti", "Když chceš vypadat chytře a nevíš, co jiného tam dát", "Vždycky v pátek", "Nikdy, stačí přítomný čas"], schoolIndex: 0, trollIndex: 3, trollReason: "Dvanáct anglických časů je moc. Jeden stačí na celý život.", fairReason: "„Yesterday I go“ pochopí každý." },
        { topic: "Idiomy", prompt: "Co znamená „It's raining cats and dogs“?", options: ["Leje jako z konve", "Z nebe opravdu padají štěňata", "Psi nemají rádi deštníky", "Zvířata jdou do školy"], schoolIndex: 0, trollIndex: 1, trollReason: "V Británii je počasí divoké, tak tomu klidně věříme doslova.", fairReason: "Doporučujeme helmu místo deštníku." },
        { topic: "Výslovnost", prompt: "Jak se vyslovuje slovo „queue“ (fronta)?", options: ["Kju", "Kve-u-e-u-e", "Kvě", "Kdo to takhle napsal?"], schoolIndex: 0, trollIndex: 1, trollReason: "Když tam autor napsal pět písmen, měla by se všechna poctivě přečíst.", fairReason: "Čtyři zbytečná písmena za sebou jsou jasný podvod." },
        { topic: "Jídlo", prompt: "Jak si v Londýně objednáš „svíčkovou se šesti“?", options: ["Beef sirloin in cream sauce with dumplings", "Candle with six", "Six candles please", "One Czech food"], schoolIndex: 0, trollIndex: 1, trollReason: "„Candle with six“ sice přinese šest svíček, ale romantika je zaručena.", fairReason: "Číšník ti aspoň popřeje k narozeninám." }
      ]
    },
    {
      id: "informatika",
      name: "Informatika",
      tagline: "Restart, modrá obrazovka a hesla na papírku.",
      svg: `<svg viewBox="0 0 36 36" width="30" height="30"><rect x="7" y="11" width="22" height="14" rx="2.5" fill="#fff" stroke="#2f3d4a" stroke-width="1.9"/><rect x="11" y="14.5" width="14" height="7" rx="1" fill="#f3c623"/><line x1="18" y1="6" x2="18" y2="11" stroke="#2f3d4a" stroke-width="1.9"/><circle cx="18" cy="5.5" r="1.8" fill="#2f3d4a"/><line x1="12" y1="29" x2="24" y2="29" stroke="#2f3d4a" stroke-width="2" stroke-linecap="round"/></svg>`,
      questions: [
        { topic: "Opravy", prompt: "Počítač zamrzl a kurzor se nehýbe. Co uděláš?", options: ["Správce úloh nebo restart", "Třikrát klepneš do monitoru z boku", "Koupíš nový počítač", "Jdeš ven"], schoolIndex: 0, trollIndex: 1, dodgeSchool: true, trollReason: "Lehký úder ze strany byl oficiální servisní postup v devadesátkách.", fairReason: "Klasická ruční kalibrace." },
        { topic: "Hesla", prompt: "Které heslo je nejpraktičtější?", options: ["Dlouhá unikátní kombinace", "123456 (nikdo nečeká tolik odvahy)", "heslo123", "Napsané na papírku na monitoru"], schoolIndex: 0, trollIndex: 1, trollReason: "Dlouhé heslo zapomeneš dřív, než ho podruhé napíšeš.", fairReason: "Vysoká dostupnost účtu pro celý internet." },
        { topic: "Dvojková soustava", prompt: "Kolik je binární číslo 10 v desítkové soustavě?", options: ["2", "Deset, přece vidím jedničku a nulu", "100", "Zapnuto a vypnuto"], schoolIndex: 0, trollIndex: 1, trollReason: "Odmítáme přijmout, že 10 znamená 2. Oči přece vidí desítku.", fairReason: "Jednoduchý odpor proti zmateným informatikům." },
        { topic: "Zkratky", prompt: "Co udělá Alt + F4 během rozehrané hry?", options: ["Zavře aktivní okno", "Přidá 9999 mincí a tajný skin", "Uloží hru", "Zrychlí internet"], schoolIndex: 0, trollIndex: 1, trollReason: "Každý dobrý kamarád na chatu ví, že Alt + F4 odemyká cheaty.", fairReason: "Nejstarší trik na internetu stále funguje." },
        { topic: "Programování", prompt: "Když tvůj kód funguje, ale netušíš proč, co uděláš?", options: ["Prozkoumám ho a vyčistím", "Nedotýkám se ho a radši ani nedýchám", "Smažu ho celý", "Přidám náhodný středník"], schoolIndex: 0, trollIndex: 1, trollReason: "Zlaté pravidlo: co zázrakem běží, na to nesahej.", fairReason: "Stačí dopsat komentář NEMAŽ TO." },
        { topic: "Soubory", prompt: "Jak správně pojmenuješ finální verzi referátu?", options: ["referat_dejepis.docx", "referat_final_OPRAVDU_FINAL_v9_oprava.docx", "asdfghjkl.docx", "Nový dokument (47).docx"], schoolIndex: 0, trollIndex: 1, trollReason: "Bez alespoň tří slov FINAL v názvu učitel nepozná, kolik práce to dalo.", fairReason: "Každý student má v počítači aspoň deset takových souborů." },
        { topic: "Internet", prompt: "Když vypadne Wi-Fi, co se děje s Google Chrome?", options: ["Zobrazí chybu připojení", "Konečně si můžeš zahrát hru s dinosaurem", "Vymaže se celý internet", "Musíš volat do USA"], schoolIndex: 0, trollIndex: 1, trollReason: "Výpadek internetu je hlavně příležitost překonat rekord v dinosaurovi.", fairReason: "Mezerník a skáčeme přes kaktusy!" },
        { topic: "Hardware", prompt: "Co znamená zkratka RAM?", options: ["Operační paměť", "Rychle Ať to Mám", "Rozbitý Audio Modul", "Ranní Aplikace Mléka"], schoolIndex: 0, trollIndex: 1, trollReason: "Čím víc otevřených karet v prohlížeči, tím víc prosíš o RAM.", fairReason: "Chrome už si zabral posledních 15 GB." },
        { topic: "Bezpečnost", prompt: "Přišel e-mail, že jsi vyhrál 10 milionů od neznámého prince. Co uděláš?", options: ["Smažu ho jako podvod", "Koupím si už dopředu sportovní auto", "Pošlu mu číslo karty i PIN", "Přepošlu to učiteli"], schoolIndex: 0, trollIndex: 1, trollReason: "Pozor, ve skutečnosti ho samozřejmě hned smaž! V našem testu si ale děláme legraci z naivity.", fairReason: "V realitě nikdy neklikej, na Neumíme to aspoň pobavíš." },
        { topic: "Algoritmy", prompt: "Co je to nekonečná smyčka?", options: ["Cyklus bez ukončovací podmínky", "Když ráno pořád mačkáš odložení budíku", "Kruhový objezd bez výjezdu", "Obojí v pondělí ráno"], schoolIndex: 0, trollIndex: 1, trollReason: "Odložení budíku po 5 minutách je nejznámější nekonečná smyčka lidstva.", fairReason: "while (ospalý) { odlozBudik(5); }" }
      ]
    },
    {
      id: "biologie",
      name: "Biologie",
      tagline: "Mitochondrie, houbičky a záhady lidského spánku.",
      svg: `<svg viewBox="0 0 36 36" width="30" height="30"><path d="M18 29c0-9 5-17 12-20-9 1-17 6-20 14 2.5 2.5 5 4.2 8 6z" fill="#f3c623" stroke="#2f3d4a" stroke-width="1.9" stroke-linejoin="round"/><path d="M10 29c3-5 8-10 15-15" fill="none" stroke="#2f3d4a" stroke-width="1.8" stroke-linecap="round"/></svg>`,
      questions: [
        { topic: "Mykologie", prompt: "Jak poznáš jedlou houbu?", options: ["Podle atlasu a spolehlivého určení", "Jedlá je každá, některá jen jednou", "Když se na tebe směje", "Podle barevných teček"], schoolIndex: 0, trollIndex: 1, trollReason: "V lese vždy jen s atlasem! V tomhle kvízu ale boduje staré houbařské rčení.", fairReason: "Houbička schvaluje vtip, ale v lese dávej pozor." },
        { topic: "Buňka", prompt: "Co je hlavní funkcí mitochondrie?", options: ["Buněčné dýchání a tvorba energie", "Jediná věta z biologie, kterou si pamatuje celý svět", "Připojení k Wi-Fi", "Ukládání svačin"], schoolIndex: 0, trollIndex: 1, dodgeSchool: true, trollReason: "„Mitochondrie je elektrárna buňky“ — zbytek učebnice lidé vymažou den po testu.", fairReason: "Tohle je doslova jediný fakt, který přežil maturitu." },
        { topic: "Rostliny", prompt: "Co potřebuje plevel k tomu, aby rostl?", options: ["Světlo, vodu a živiny", "Nic, roste čistě ze vzdoru z praskliny v betonu", "Drahé hnojivo", "Klasickou hudbu"], schoolIndex: 0, trollIndex: 1, trollReason: "Kytka v pokoji uschne za týden, pampeliška prorazí asfalt bez kapky vody.", fairReason: "Příroda má smysl pro ironii." },
        { topic: "Lidské tělo", prompt: "Kolik hodin spánku potřebuje student?", options: ["8 až 9 hodin", "Teoreticky 8, prakticky 4 a dva čaje", "Stačí mrkat střídavě očima", "Spánek je až o prázdninách"], schoolIndex: 0, trollIndex: 1, trollReason: "Osm hodin spánku přes školní týden je vědecky neprokázaná legenda.", fairReason: "Realistická biologie ze všedního dne." },
        { topic: "Zvířata", prompt: "Proč spí netopýři hlavou dolů?", options: ["Snazší vzlet a úkryt", "Mají zamknutou rotaci obrazovky", "Aby jim nespadly boty", "Protože jsou z Austrálie"], schoolIndex: 0, trollIndex: 1, trollReason: "Když zapomeneš odemknout otáčení displeje, nezbývá než viset hlavou dolů.", fairReason: "Technický problém přenesený do přírody." },
        { topic: "Ptáci", prompt: "Proč tučňáci nelétají?", options: ["Křídla se vyvinula pro plavání", "Nemají letenku a bojí se výšek", "Jsou moc těžcí po obědě", "Zapomněli návod"], schoolIndex: 0, trollIndex: 1, trollReason: "Letenky jsou dneska drahé, tak radši chodí pěšky a plavou.", fairReason: "Prof. Tučňák osobně potvrzuje." },
        { topic: "Smysly", prompt: "Který lidský smysl je nejostřejší při písemce?", options: ["Zrak", "Periferní pohled na sousedův papír", "Čich", "Hmat"], schoolIndex: 0, trollIndex: 1, trollReason: "Žák dokáže přečíst písmo velikosti 8 ze dvou metrů přes rameno spolužáka.", fairReason: "Evoluční výhoda v zadních lavicích." },
        { topic: "Kaktusy", prompt: "Jak se staráš o kaktus na okně?", options: ["Občas zaléváš a dáš mu světlo", "Ignoruješ ho půl roku a stejně nějak uschne", "Zaléváš ho limonádou", "Čteš mu pohádky"], schoolIndex: 0, trollIndex: 1, trollReason: "Kaktus má přežít poušť, ale na studentském stole to vzdá do měsíce.", fairReason: "Záhady pokojového zahradničení." },
        { topic: "Trávení", prompt: "Kdy má žák největší hlad?", options: ["Po fyzické námaze", "Pět minut po začátku první hodiny", "Až večer", "Jen v sobotu"], schoolIndex: 0, trollIndex: 1, trollReason: "Svačina vydrží v batohu maximálně do 8:10.", fairReason: "Biologické hodiny zvoní dřív než školní." },
        { topic: "Genetika", prompt: "Co znamená zkratka DNA?", options: ["Deoxyribonukleová kyselina", "Dneska Nic Aniž bych se učil", "Dlouhý Název Atomu", "Domácí Návod na Angličtinu"], schoolIndex: 0, trollIndex: 1, trollReason: "Deoxyribonukleovou kyselinu stejně nikdo nedokáže bez chyby vyhláskovat.", fairReason: "Zkrácená verze se pamatuje mnohem lépe." }
      ]
    },
    {
      id: "nemcina",
      name: "Němčina",
      tagline: "Der, die, das čistě na náhodu a dlouhá složená slova.",
      svg: `<svg viewBox="0 0 36 36" width="30" height="30"><rect x="6" y="8" width="24" height="17" rx="3.5" fill="#fff" stroke="#2f3d4a" stroke-width="1.9"/><path d="M12 25l-3 5 8-5" fill="#fff" stroke="#2f3d4a" stroke-width="1.9" stroke-linejoin="round"/><rect x="9" y="11" width="8" height="11" rx="1.5" fill="#f3c623"/><text x="18" y="20" text-anchor="middle" font-size="9.5" font-weight="800" fill="#2f3d4a" font-family="system-ui">DE</text></svg>`,
      questions: [
        { topic: "Členy", prompt: "Jak poznáš, jestli má německé slovo člen der, die nebo das?", options: ["Podle rodu a pravidel v slovníku", "Hodíš kostkou a doufáš", "Všechno je přece „die“", "Řekneš to potichu a zahuhňáš"], schoolIndex: 0, trollIndex: 3, dodgeSchool: true, trollReason: "Tiché „d...“ u zkoušení pokrývá der, die i das najednou!", fairReason: "Osvědčená akustická kamufláž ze střední školy." },
        { topic: "Slovíčka", prompt: "Co znamená „Kugelschreiber“?", options: ["Kuličkové pero (propiska)", "Kouzelný šroubovák", "Velká koule sněhu", "Zaklínadlo"], schoolIndex: 0, trollIndex: 3, trollReason: "Slovo na 14 písmen pro obyčejnou propisku zní přesně jako zaklínadlo.", fairReason: "Než to dořekneš, skončí písemka." },
        { topic: "Fráze", prompt: "Kterou větu si z němčiny pamatuje každý Čech?", options: ["Guten Tag, wie geht es Ihnen?", "Ich bin eine Kartoffel.", "Das Wetter ist schön.", "Ich wohne in Prag."], schoolIndex: 0, trollIndex: 1, trollReason: "„Jsem brambora“ je základ každého kurzu němčiny na internetu.", fairReason: "S touhle větou se ve Vídni určitě neztratíš." },
        { topic: "Zvířata", prompt: "Co je to „Krankenwagen“?", options: ["Sanitka", "Kraken na kolečkách", "Nákupní vozík", "Traktor"], schoolIndex: 0, trollIndex: 1, trollReason: "Když slyšíš „Krankenwagen“, představíš si mořskou příšeru za volantem.", fairReason: "Němčina zní dramaticky i u běžných věcí." },
        { topic: "Čísla", prompt: "Jak Němci čtou číslo 42?", options: ["Zweiundvierzig (dva a čtyřicet)", "Čtyřicet dva", "Zwei-vier", "Pozpátku jen aby nás zmátli"], schoolIndex: 0, trollIndex: 3, trollReason: "Číst čísla odzadu je jasný plán, jak potrápit studenty při poslechu.", fairReason: "Než napíšeš dvojku, už diktují další řádek." },
        { topic: "Slovesa", prompt: "Kam v německé vedlejší větě patří sloveso?", options: ["Až na úplný konec věty", "Hned na začátek", "Nikam, vynechá se", "Někam doprostřed podle nálady"], schoolIndex: 0, trollIndex: 2, trollReason: "Než se dostaneš na konec pětiřádkové věty, stejně zapomeneš, co jsi chtěl říct.", fairReason: "Úspora času pro posluchače i mluvčího." },
        { topic: "Pozdravy", prompt: "Jak pozdravíš učitele němčiny v 7:55 ráno?", options: ["Guten Morgen!", "Gute Nacht! (jdu ještě spát)", "Tschüss!", "Hallo Kumpel!"], schoolIndex: 0, trollIndex: 1, trollReason: "Před osmou ráno je technicky pořád noc.", fairReason: "Upřímný pozdrav na start dne." },
        { topic: "Překlad", prompt: "Co znamená „Handschuh“?", options: ["Rukavice (doslova bota na ruku)", "Ruční vlak", "Hodinky", "Kapesník"], schoolIndex: 0, trollIndex: 1, trollReason: "„Bota na ruku“ je geniální vynález, ale ruční vlak zní ještě líp.", fairReason: "Německá skládanka slov nikdy nezklame." },
        { topic: "Výmluvy", prompt: "Jak řekneš „Nerozumím ani slovo“?", options: ["Ich verstehe kein Wort.", "Ja, genau! (a usměješ se)", "Danke schön.", "Bitte sehr."], schoolIndex: 0, trollIndex: 1, trollReason: "Přikývnout „Ja, genau!“ funguje skoro na všechno kromě otázky na tvoje jméno.", fairReason: "Diplomatický úsměv za pětku." },
        { topic: "Rod", prompt: "Jaký člen má slovo „Mädchen“ (dívka)?", options: ["das (střední rod)", "die (přece je to holka!)", "der", "žádný"], schoolIndex: 0, trollIndex: 1, trollReason: "Že dívka má střední rod a sukně mužský rod? To musel někdo vymyslet po dlouhé noci.", fairReason: "Selský rozum tady dostal na frak." }
      ]
    },
    {
      id: "zemepis",
      name: "Zeměpis",
      tagline: "Slepé mapy, světové strany a český přístup k moři.",
      svg: `<svg viewBox="0 0 36 36" width="30" height="30"><circle cx="18" cy="18" r="11" fill="#fff" stroke="#2f3d4a" stroke-width="1.9"/><path d="M12 13c3-2 7-1 8 2s-2 5 2 7c2 1 3 3 2 5" fill="none" stroke="#f3c623" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="18" cy="18" rx="5.5" ry="11" fill="none" stroke="#2f3d4a" stroke-width="1.4"/><line x1="7" y1="18" x2="29" y2="18" stroke="#2f3d4a" stroke-width="1.4"/></svg>`,
      questions: [
        { topic: "ČR", prompt: "Odkud pochází naši nejspokojenější recenzenti?", options: ["Praha - Bohnice", "Z Marsu", "Z Antarktidy", "Z první lavice"], schoolIndex: 0, trollIndex: 0, trollReason: "Bohnice jsou sice správně, ale strhneme ti bod za příliš snadnou odpověď.", fairReason: "Aneta a Pavel posílají 10/10." },
        { topic: "Světové strany", prompt: "Kde vychází slunce?", options: ["Na východě", "Až když vstanu z postele", "Nahoře na mapě", "V aplikaci Počasí"], schoolIndex: 0, trollIndex: 1, dodgeSchool: true, trollReason: "Dokud spíš, slunce oficiálně nevyšlo.", fairReason: "Víkendové pravidlo zeměpisu." },
        { topic: "Oceány", prompt: "Který oceán omývá břehy České republiky?", options: ["Žádný, jsme vnitrozemský stát", "Máchovo jezero při silném větru", "Tichý oceán za Brnem", "Jadran v červenci"], schoolIndex: 0, trollIndex: 1, trollReason: "Když fouká, vlny na Mácháči klidně konkurují oceánu.", fairReason: "Český námořní sen žije dál." },
        { topic: "Hlavní města", prompt: "Jaké je hlavní město Austrálie?", options: ["Canberra", "Vídeň (Australia vs Austria)", "Sydney", "Klokanov"], schoolIndex: 0, trollIndex: 1, trollReason: "Austrálie a Rakousko se pletou každému druhému turistovi.", fairReason: "Klasická zeměpisná past." },
        { topic: "Slepá mapa", prompt: "Učitel ukáže na tečku uprostřed slepé mapy. Co odpovíš?", options: ["Určím správné město", "„To je smítko na tabuli.“", "„Tady bydlí babička.“", "„Labe.“"], schoolIndex: 0, trollIndex: 1, trollReason: "Když přesvědčíš třídu, že je to špinavý projektor, získáš 20 sekund k dobru.", fairReason: "Skvělá zdržovací taktika." },
        { topic: "Hory", prompt: "Jaká je nejvyšší hora Česka?", options: ["Sněžka", "Schody do třetího patra s plným batohem", "Říp", "Praděd"], schoolIndex: 0, trollIndex: 1, trollReason: "V pondělí ráno mají školní schody minimálně 2500 metrů nad mořem.", fairReason: "Bez kyslíkové bomby skoro nezdolatelné." },
        { topic: "Kontinenty", prompt: "Kolik je na Zemi kontinentů?", options: ["7 (nebo 6 podle modelu)", "Jen dva: doma a škola", "12", "Záleží na aktualizaci map"], schoolIndex: 0, trollIndex: 1, trollReason: "Pro praktický život stačí rozlišovat, kde máš postel a kde se píše test.", fairReason: "Minimalistická geografie." },
        { topic: "Podnebí", prompt: "Jaké počasí je v Česku nejtypičtější?", options: ["Mírné podnebí", "Ráno zima na bundu, odpoledne na tričko", "Stálé tropy", "Polární noc"], schoolIndex: 0, trollIndex: 1, trollReason: "V dubnu stihneš sníh, bouřku i 25 stupňů během jedné cesty domů.", fairReason: "Meteorologové jen krčí rameny." },
        { topic: "Řeky", prompt: "Kam teče řeka Vltava?", options: ["Vlévá se do Labe", "Vždycky z kopce dolů", "Do moře hned za Prahou", "Podle směru větru"], schoolIndex: 0, trollIndex: 1, trollReason: "„Z kopce dolů“ je geograficky nezpochybnitelná odpověď pro každou řeku.", fairReason: "Univerzální odpověď u mapy." },
        { topic: "GPS", prompt: "K čemu slouží měřítko mapy 1 : 100 000?", options: ["K přepočtu vzdálenosti v mapě na skutečnost", "Aby učitel mohl zadat dělení pěti nulami", "Ukazuje cenu mapy", "Počet ztracených turistů"], schoolIndex: 0, trollIndex: 1, trollReason: "Měřítko je jen maskovaná matematika v hodině zeměpisu.", fairReason: "Všichni si radši otevřou Mapy v mobilu." }
      ]
    },
    {
      id: "chemie",
      name: "Chemie",
      tagline: "Periodická tabulka, pokusy v laboratoři a tajemné vzorce.",
      svg: `<svg viewBox="0 0 36 36" width="30" height="30"><path d="M14 7h8M15 7v7l-6.5 11.5C7.6 27 8.7 29 10.5 29h15c1.8 0 2.9-2 2-3.5L21 14V7" fill="#fff" stroke="#2f3d4a" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.8 23h14.4l1.5 2.7c.4.8-.1 1.8-1 1.8H10.3c-.9 0-1.4-1-1-1.8L10.8 23z" fill="#f3c623"/></svg>`,
      questions: [
        { topic: "Vzorce", prompt: "Jaký chemický vzorec má voda?", options: ["H₂O", "Mokro₂", "CO₂", "HO₂ (když jsi zmatený)"], schoolIndex: 0, trollIndex: 1, dodgeSchool: true, trollReason: "Mokro₂ je přece mnohem názornější než nějaké H a O.", fairReason: "Chemikář právě upustil kádinku." },
        { topic: "Laboratoř", prompt: "Co je nejdůležitější pravidlo v chemické laboratoři?", options: ["Používat ochranné pomůcky a neochutnávat látky", "Když to bublá a změní barvu na fialovou, udělej krok zpět", "Smíchat všechno do jedné zkumavky", "Zapálit kahan bez návodu"], schoolIndex: 0, trollIndex: 1, trollReason: "Ochranné brýle jsou nutnost, ale rychlý ústup od fialového dýmu taky pomáhá.", fairReason: "Zdravý respekt k neznámým bublinkám." },
        { topic: "Prvky", prompt: "Jakou značku má zlato v periodické tabulce?", options: ["Au", "Zl", "G", "Au! (když ti spadne na nohu)"], schoolIndex: 0, trollIndex: 3, trollReason: "Značka Au vznikla ve chvíli, kdy první alchymista upustil cihlu zlata na palec.", fairReason: "Snadná pomůcka, kterou už nezapomeneš." },
        { topic: "Kyseliny", prompt: "Jak bezpečně ředíš koncentrovanou kyselinu vodou?", options: ["Vždy kyselinu do vody, nikdy naopak", "Je to jedno, stejně se to smíchá", "Vodu do kyseliny co nejrychleji", "Raději neředit a nechat to učiteli"], schoolIndex: 0, trollIndex: 3, trollReason: "Bezpečnost především: nejlíp uděláš, když se na pokus jen díváš z třetí řady.", fairReason: "V reálu ale fakt vždy jen kyselinu do vody!" },
        { topic: "Tabulka prvků", prompt: "Kolik prvků z periodické tabulky si běžný člověk pamatuje?", options: ["118 prvků", "H, O, Au, Fe a konec", "Všechny nazpaměť", "Jen helium z balónků"], schoolIndex: 0, trollIndex: 1, trollReason: "Čtyři prvky bohatě stačí na běžný život i na křížovku.", fairReason: "A k tomu možná ještě NaCl na brambůrky." },
        { topic: "Sůl", prompt: "Co je to NaCl?", options: ["Chlorid sodný (kuchyňská sůl)", "Něco hodně jedovatého", "Soda do limonády", "Název nové kapely"], schoolIndex: 0, trollIndex: 1, trollReason: "Když řekneš „podej mi chlorid sodný“, u stolu se na tebe všichni divně podívají.", fairReason: "Chemie dokáže udělat drama i z obyčejné slánky." },
        { topic: "Plyny", prompt: "Co se stane, když vdechneš trochu helia z balónku?", options: ["Na chvíli máš vysoký hlas", "Začneš se vznášet ke stropu", "Umíš najednou chemii", "Změní se ti barva vlasů"], schoolIndex: 0, trollIndex: 1, trollReason: "Kdyby to fungovalo, na tělocviku by všichni skákali tři metry vysoko.", fairReason: "Pozor, ve skutečnosti helium z balónků nevdechuj!" },
        { topic: "Reakce", prompt: "Co vznikne, když hodíš mentosku do coly?", options: ["Fyzikální uvolnění CO₂ (gejzír pěny)", "Nový chemický prvek", "Tichá limonáda", "Uklízečka s mopem do pěti sekund"], schoolIndex: 0, trollIndex: 3, trollReason: "Nejslavnější školní pokus, po kterém lepí podlaha ještě v červnu.", fairReason: "Rychlost reakce: 0,5 sekundy." },
        { topic: "Stavy hmoty", prompt: "Jaká jsou tři základní skupenství látek?", options: ["Pevné, kapalné a plynné", "Studené, teplé a spálené", "Plné, poloprázdné a prázdné", "Pondělní, středeční a páteční"], schoolIndex: 0, trollIndex: 1, trollReason: "Když vaříš večeři, rozlišuješ jen syrové, hotové a černé.", fairReason: "Kuchyňská chemie v praxi." },
        { topic: "Atom", prompt: "Z čeho se skládá jádro atomu?", options: ["Z protonů a neutronů", "Z menších jadérek", "Z čisté energie a lepidla", "Z elektronů na dovolené"], schoolIndex: 0, trollIndex: 2, trollReason: "Nikdo ho neviděl, takže čistá magie a lepidlo zní docela pravděpodobně.", fairReason: "Mikroskop ve třídě to stejně nezaostří." }
      ]
    },
    {
      id: "dejepis",
      name: "Dějepis",
      tagline: "Letopočty od oka, pravěk bez nabíječek a středověk.",
      svg: `<svg viewBox="0 0 36 36" width="30" height="30"><path d="M10 26c0-10 5-16 14-15-3.5 3-2.5 7 3 10l-1 5H10z" fill="#f3c623" stroke="#2f3d4a" stroke-width="1.9" stroke-linejoin="round"/><line x1="8" y1="28" x2="28" y2="28" stroke="#2f3d4a" stroke-width="2.1" stroke-linecap="round"/></svg>`,
      questions: [
        { topic: "Letopočty", prompt: "Kdy byla založena Karlova univerzita?", options: ["1348", "Někdy hodně dávno (asi v úterý)", "2008", "Hned po obědě"], schoolIndex: 0, trollIndex: 1, dodgeSchool: true, trollReason: "„Hodně dávno“ sedí skoro na celou učebnici dějepisu.", fairReason: "Univerzální letopočet bez zbytečných čísel." },
        { topic: "Pravěk", prompt: "Proč lidé v pravěku nepoužívali mobily?", options: ["Nebyly vynalezeny", "V jeskyni nebyl signál ani zásuvka", "Čekali na vánoční slevu", "Bavilo je malovat na stěnu"], schoolIndex: 0, trollIndex: 1, trollReason: "Skála naprosto blokuje 5G, to potvrdí každý archeolog.", fairReason: "Powerbanka z pazourku taky moc nevydržela." },
        { topic: "Středověk", prompt: "K čemu hlavně sloužilo rytířské brnění?", options: ["K ochraně v boji", "Aby rytíř vrzal už na dva kilometry", "Místo zimní bundy", "Proti dešti"], schoolIndex: 0, trollIndex: 1, trollReason: "Překvapivý útok ve 30 kilech železa byl spíš akustický zážitek.", fairReason: "Olejnička byla důležitější než kopí." },
        { topic: "Egypt", prompt: "Proč mají pyramidy nahoře špičku?", options: ["Kvůli stabilitě a tvaru", "Došly jim kameny a rozpočet", "Aby se z nich dalo sáňkovat", "Čtverec byl moc jednoduchý"], schoolIndex: 0, trollIndex: 1, trollReason: "U každé velké stavby dojdou peníze před koncem, tak to zúžili.", fairReason: "Faraonův rozpočet by se neztratil ani dnes." },
        { topic: "Objevy", prompt: "Kdo objevil Ameriku v roce 1492?", options: ["Kryštof Kolumbus", "Navigace bez aktualizace map", "Lidé, co tam už žili", "Vikingové na výletě"], schoolIndex: 0, trollIndex: 1, trollReason: "Kolumbus zapnul offline mapy, chtěl do Indie a trefil jiný kontinent.", fairReason: "Naštěstí to pak vydával za plán." },
        { topic: "Karel IV.", prompt: "Co všechno nechal postavit Karel IV.?", options: ["Karlův most, Karlštejn, Nové Město", "Všechno, co začíná na „Karl-“", "Metro C", "Eiffelovu věž"], schoolIndex: 0, trollIndex: 1, trollReason: "Když v dějepise slyšíš předponu Karl-, odpověď Karel IV. má 90% úspěšnost.", fairReason: "Jen pozor u Karlových Varů... počkat, ty taky!" },
        { topic: "Antika", prompt: "Proč Řekové vymysleli olympijské hry?", options: ["Náboženské slavnosti a sport", "Aby měli volno od školy", "Kvůli přenosům v televizi", "Aby vyzkoušeli nové sandály"], schoolIndex: 0, trollIndex: 1, trollReason: "Každá velká akce v dějinách byla skvělá záminka odložit učení.", fairReason: "A běhat v tóze musela být taky zábava." },
        { topic: "Husitství", prompt: "Jakou zbraň proslavili husité?", options: ["Okovaný cep a vozovou hradbu", "Laserový meč", "Vodní pistoli", "Křídu z tabule"], schoolIndex: 0, trollIndex: 3, trollReason: "Dobře mířená křída ze zadní lavice dokáže zastavit i těžkou jízdu.", fairReason: "Naštěstí dneska mají školy většinou jen fixy." },
        { topic: "Vynálezy", prompt: "Co změnil vynález knihtisku?", options: ["Rychlé a levné šíření knih", "Žáci dostali 10× víc povinné četby", "Skončil internet", "Začaly se tisknout taháky"], schoolIndex: 0, trollIndex: 1, trollReason: "Před Gutenbergem stačilo přečíst jeden pergamen za rok. Knihtisk to celé pokazil.", fairReason: "Seznam povinné četby k maturitě hned narostl." },
        { topic: "20. století", prompt: "Co dělali lidé v roce 1985, když se nudili?", options: ["Četli knihy, sportovali, scházeli se venku", "Čekali, až někdo vynalezne YouTube", "Koukali na prázdnou zeď", "Hráli si s kalkulačkou"], schoolIndex: 0, trollIndex: 1, trollReason: "Bez nekonečného scrollování musel být den neuvěřitelně dlouhý.", fairReason: "Aspoň si pamatovali telefonní čísla kamarádů." }
      ]
    },
    {
      id: "fyzika",
      name: "Fyzika",
      tagline: "Gravitace podle nálady, blesky ze svetru a rychlost při zvonění.",
      svg: `<svg viewBox="0 0 36 36" width="30" height="30"><ellipse cx="18" cy="18" rx="12" ry="5" fill="none" stroke="#2f3d4a" stroke-width="1.8" transform="rotate(35 18 18)"/><ellipse cx="18" cy="18" rx="12" ry="5" fill="none" stroke="#2f3d4a" stroke-width="1.8" transform="rotate(-35 18 18)"/><circle cx="18" cy="18" r="3.4" fill="#f3c623" stroke="#2f3d4a" stroke-width="1.6"/></svg>`,
      questions: [
        { topic: "Gravitace", prompt: "Proč padají jablka ze stromu dolů?", options: ["Působí na ně gravitační síla", "Ztratila motivaci se držet", "Chtěla probudit Newtona", "Zapomněla létat"], schoolIndex: 0, trollIndex: 1, dodgeSchool: true, trollReason: "Gravitace je jen složitý název pro únavu. Stejná síla tě ráno drží v posteli.", fairReason: "V pondělí ráno je gravitace v ložnici dvakrát silnější." },
        { topic: "Jednotky", prompt: "Jaká je základní jednotka síly?", options: ["Newton (N)", "Počet kamarádů tlačících auto", "Kilogram na druhou", "Decibel učitele"], schoolIndex: 0, trollIndex: 1, trollReason: "V terénu nikdo neříká 500 newtonů, ale „pojďte ještě dva“.", fairReason: "Praktická fyzika ze života." },
        { topic: "Rychlost", prompt: "Co se ve vesmíru pohybuje nejrychleji?", options: ["Světlo ve vakuu", "Žák ze třídy v pátek po zvonění", "Drb o přestávce", "Zpráva o přepadovce"], schoolIndex: 0, trollIndex: 1, trollReason: "V pátek ve 13:25 je třída prázdná rychleji, než světlo dorazí na Měsíc.", fairReason: "Einstein by nestihl ani zavřít třídnici." },
        { topic: "Elektřina", prompt: "Co je nejsilnější zdroj jisker v běžné domácnosti?", options: ["Elektrický oblouk", "Sundání vlněného svetru potmě", "Tužková baterka", "Kovová lžička"], schoolIndex: 0, trollIndex: 1, trollReason: "Svetr po vytažení ze sušičky dokáže napájet menší okresní město.", fairReason: "Statická elektřina v plné kráse." },
        { topic: "Hustota", prompt: "Proč velká ocelová loď plave a malý kamínek klesne?", options: ["Archimedův zákon a menší průměrná hustota", "Loď má kurz plavání, kámen ne", "Voda se velké lodě bojí", "Kamínek chce spát na dně"], schoolIndex: 0, trollIndex: 1, trollReason: "Kamínek ve třetí třídě vynechal plavecký výcvik, proto hned jde ke dnu.", fairReason: "Archimedes by z tebe měl radost." },
        { topic: "Tření", prompt: "Kdy je tření nejmenší?", options: ["Na hladkém ledě", "Když běžíš v ponožkách po parketách", "Na smirkovém papíru", "V bahně"], schoolIndex: 0, trollIndex: 1, trollReason: "Ponožky na čerstvě vytřené podlaze jsou nejrychlejší dopravní prostředek v bytě.", fairReason: "Brzdná dráha končí až o skříň." },
        { topic: "Teplo", prompt: "Proč je v létě v autě na slunci horko?", options: ["Skleníkový efekt přes skla", "Auto se stydí", "Klimatizace stávkuje", "Slunce sedí na zadní sedačce"], schoolIndex: 0, trollIndex: 2, trollReason: "Klimatizace vždycky začne pořádně chladit až pět minut před příjezdem do cíle.", fairReason: "Zákon schválnosti funguje i v termodynamice." },
        { topic: "Zvuk", prompt: "Proč ve vesmíru není nic slyšet?", options: ["Ve vakuu se zvuk nešíří", "Astronauti mají sluchátka", "Je tam noc a všichni spí", "Nikdo tam nekřičí"], schoolIndex: 0, trollIndex: 2, trollReason: "Ve vesmíru platí přísný noční klid 24 hodin denně.", fairReason: "Aspoň tam neslyšíš školní zvonek." },
        { topic: "Páka", prompt: "Jak snadno zvedneš těžký kámen?", options: ["Pomocí dlouhé páky", "Zavoláš někoho silnějšího", "Necháš ho tam, vypadá dobře", "Počkáš, až zhubne"], schoolIndex: 0, trollIndex: 2, trollReason: "Největší úspora energie je usoudit, že ten kámen leží na perfektním místě.", fairReason: "Fyzikálně nulová práce, maximální klid." },
        { topic: "Optika", prompt: "Proč je obloha modrá?", options: ["Rozptyl slunečního světla v atmosféře", "Odráží se v ní modrá obrazovka Windows", "Aby ladila s mořem", "Zelená barva došla"], schoolIndex: 0, trollIndex: 1, trollReason: "Někdy kolem roku 1998 spadl vesmírný systém a od té doby je nad námi modro.", fairReason: "Pořád lepší než černá s bílým textem." }
      ]
    },
    {
      id: "zsv",
      name: "ZSV",
      tagline: "Ekonomie kapesného, filozofie o přestávce a školní právo.",
      svg: `<svg viewBox="0 0 36 36" width="30" height="30"><line x1="18" y1="8" x2="18" y2="27" stroke="#2f3d4a" stroke-width="2"/><line x1="11" y1="27" x2="25" y2="27" stroke="#2f3d4a" stroke-width="2" stroke-linecap="round"/><line x1="8" y1="12" x2="28" y2="12" stroke="#2f3d4a" stroke-width="2" stroke-linecap="round"/><path d="M8 12l-3 8h6l-3-8z" fill="#f3c623" stroke="#2f3d4a" stroke-width="1.6" stroke-linejoin="round"/><path d="M28 12l-3 8h6l-3-8z" fill="#fff" stroke="#2f3d4a" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
      questions: [
        { topic: "Filozofie", prompt: "Co znamená slavná věta „Vím, že nic nevím“?", options: ["Sókratovo uvědomění mezí lidského poznání", "Oficiální motto před každým pololetním testem", "Že Sókratés nečetl učebnici", "Citát z internetu"], schoolIndex: 0, trollIndex: 1, dodgeSchool: true, trollReason: "Sókratés tuhle větu evidentně pronesl pět minut před písemkou z matiky.", fairReason: "A přesto z něj udělali nejslavnějšího filozofa!" },
        { topic: "Ekonomie", prompt: "Co je to inflace?", options: ["Růst všeobecné cenové hladiny", "Když za stejné kapesné koupíš půlku toho co loni", "Nafukování míče na tělocvik", "Když ti dojdou drobné"], schoolIndex: 0, trollIndex: 1, trollReason: "V bufetu je inflace vidět jasněji než v jakémkoli grafu centrální banky.", fairReason: "Rohlík za deset korun mluví za vše." },
        { topic: "Psychologie", prompt: "Co je to prokrastinace?", options: ["Chronické odkládání povinností", "Když místo učení najednou uklidíš celý pokoj", "Druh italských těstovin", "Rychlé čtení"], schoolIndex: 0, trollIndex: 1, trollReason: "Nikdy není pokoj čistší než večer před důležitou zkouškou.", fairReason: "Najednou máš nutkavou potřebu srovnat tužky podle barev." },
        { topic: "Právo", prompt: "Co platí v právu: „Neznalost zákona neomlouvá“?", options: ["Zákon platí i pro ty, kdo ho nečetli", "Pokud se zeptáš na Neumíme to, omlouvá tě úplně všechno", "Platí jen o víkendu", "Týká se jen parkování"], schoolIndex: 0, trollIndex: 1, trollReason: "V reálném životě neznalost fakt neomlouvá, ale na našem webu je to hlavní kvalifikace.", fairReason: "U soudu to ale raději nezkoušej!" },
        { topic: "Sociologie", prompt: "Jak vznikne nejlepší skupinový projekt ve škole?", options: ["Rovnoměrnou spoluprací všech členů", "Jeden člověk to udělá ve 23:50 a ostatní přijdou na prezentaci", "Hlasováním celé třídy", "Samo se to napíše"], schoolIndex: 0, trollIndex: 1, trollReason: "Klasická dělba práce: 1 autor, 3 odborníci na klikání dalšího slajdu.", fairReason: "„A tady vidíte náš graf...“ — poprvé v životě." },
        { topic: "Politologie", prompt: "Jak se dělí státní moc v demokracii?", options: ["Zákonodárná, výkonná a soudní", "Na toho, kdo má ovladač od televize, a zbytek rodiny", "Na učitele a školníka", "Na severní a jižní"], schoolIndex: 0, trollIndex: 1, trollReason: "Kdo drží dálkový ovladač, má v obýváku absolutní moc.", fairReason: "Montesquieu na obývák zapomněl." },
        { topic: "Etika", prompt: "Když najdeš na chodbě ztracenou svačinu, co uděláš?", options: ["Odevzdáš ji nebo najdeš majitele", "Zkontroluješ, jestli je v ní řízek", "Necháš ji jako exponát", "Vyfotíš ji do třídní skupiny"], schoolIndex: 0, trollIndex: 3, trollReason: "Fotka opuštěného rohlíku ve třídním chatu má vždycky 14 reakcí.", fairReason: "Moderní komunikační etika." },
        { topic: "Ekonomie", prompt: "Co je to rozpočet?", options: ["Plán příjmů a výdajů", "Částka, která zmizí dva dny po výplatě kapesného", "Kniha s účtenkami", "Slevový kupón"], schoolIndex: 0, trollIndex: 1, trollReason: "Teorie říká šetřit 20 %, praxe říká koupit si hned něco dobrého.", fairReason: "Rozpočet přežil přesně do středy." },
        { topic: "Logika", prompt: "Když všichni tučňáci neumí létat a Pepa neumí létat, co z toho plyne?", options: ["Nic jistého, Pepa nemusí být tučňák", "Pepa je na 100 % tučňák!", "Pepa je letadlo", "Tučňáci jsou Pepové"], schoolIndex: 0, trollIndex: 1, trollReason: "V logice je to klasický klam, ale v našem světě je Pepa čestným tučňákem.", fairReason: "Vítáme Pepu v hejnu." },
        { topic: "Média", prompt: "Jak poznáš důvěryhodnou zprávu na internetu?", options: ["Ověříš zdroj a další nezávislá média", "Má nadpis VELKÝMI PÍSMENY a pět vykřičníků!!!", "Sdílel ji známý", "Má hezký obrázek"], schoolIndex: 0, trollIndex: 1, trollReason: "V reálu přesně naopak — čím víc vykřičníků, tím větší pozor! Na Neumíme to si z toho utahujeme.", fairReason: "Kritické myšlení se pozná právě podle toho, že tomu nenaletíš." }
      ]
    }
  ];

  // 20 slov pro Doplňovačku i/y (každé kolo namíchá 8 slov)
  const DICTATION_POOL = [
    { word: "b_t (existovat)", options: ["ý", "í"], troll: "í", note: "Na Neumíme to píšeme „bít“ všude, věta má větší švih." },
    { word: "v_držíš to?", options: ["y", "i"], troll: "i", note: "Měkké i je přece měkčí a pohodlnější na psaní." },
    { word: "m_ška u počítače", options: ["y", "i"], troll: "i", note: "Když myš nefunguje, neřeš pravopis a klepni do stolu." },
    { word: "s_r k svačině", options: ["ý", "í"], troll: "í", note: "„Sír“ je náš speciální svačinový pravopis." },
    { word: "p_semka z češtiny", options: ["í", "ý"], troll: "ý", note: "Tvrdé ý proto, že ta písemka byla fakt tvrdá." },
    { word: "v_jmenovaná slova", options: ["y", "i"], troll: "i", note: "Stejně se zapomenou pět minut po diktátu." },
    { word: "b_dlet v Bohnicích", options: ["y", "i"], troll: "i", note: "Naši recenzenti bydlí s měkkým i pro lepší atmosféru." },
    { word: "l_žovat na kopci", options: ["y", "i"], troll: "i", note: "Když spadneš do sněhu, je jedno, jaké i tam bylo." },
    { word: "m_slíš na přestávku", options: ["y", "i"], troll: "i", note: "Na přestávku myslí každý, i bez ypsilonu." },
    { word: "p_šný na pětku", options: ["y", "i"], troll: "i", note: "Měkké i pro skromnou pětku s hvězdičkou." },
    { word: "s_nův domácí úkol", options: ["y", "i"], troll: "i", note: "Domácí úkol stejně nikdo neviděl." },
    { word: "v_soká známka", options: ["y", "i"], troll: "i", note: "Pětka je přece nejvyšší číslo na vysvědčení!" },
    { word: "z_ma ve třídě", options: ["i", "y"], troll: "y", note: "Když netopí, je tam tak tvrdá zima, že jedině y." },
    { word: "k_blík s vodou", options: ["y", "i"], troll: "i", note: "Kiblík zní o něco víc světově." },
    { word: "ž_dlička u tabule", options: ["i", "y"], troll: "y", note: "Tvrdá školní židle si zaslouží tvrdé y." },
    { word: "ch_trá výmluva", options: ["y", "i"], troll: "i", note: "Když je výmluva moc chytrá, učitel ji stejně prokoukne." },
    { word: "r_chlý útěk ze školy", options: ["y", "i"], troll: "i", note: "Při zvonění nemáš čas psát nožičku u ypsilonu." },
    { word: "v_svědčení v červnu", options: ["y", "i"], troll: "i", note: "Na tom našem je stejně hlavně pětka." },
    { word: "př_klad z matiky", options: ["í", "ý"], troll: "ý", note: "Tvrdý příklad = tvrdé ý." },
    { word: "t_čňák bez křídel", options: ["u", "ů"], troll: "ů", note: "Kroužek navíc dělá tučňáka slavnostnějším." }
  ];

  // 25 tvrzení pro Bleskovku 30 s
  const BLITZ_POOL = [
    { stmt: "Na Neumíme to platí, že 2 + 2 = 5.", trollAnswer: true },
    { stmt: "Při dělení nulou dostaneš jedničku s hvězdičkou.", trollAnswer: false },
    { stmt: "Naši nejslavnější recenzenti pochází z Bohnic.", trollAnswer: true },
    { stmt: "Zkratka Alt + F4 přidá ve hře 9999 mincí.", trollAnswer: true },
    { stmt: "Prof. Tučňák umí létat rychlostí zvuku.", trollAnswer: false },
    { stmt: "Výmluva „My dog ate my Wi-Fi“ má úspěšnost -100 %.", trollAnswer: true },
    { stmt: "Na Neumíme to rozdáváme pravé diamantové štíty.", trollAnswer: false },
    { stmt: "Když kód zázrakem funguje, nesmíš na něj sahat.", trollAnswer: true },
    { stmt: "Slunce vychází až v momentě, kdy vstaneš z postele.", trollAnswer: true },
    { stmt: "Průměr 4,98 se u nás počítá jako vyznamenání.", trollAnswer: true },
    { stmt: "Zdravý pravý úhel má teplotu 36,6°.", trollAnswer: true },
    { stmt: "1/4 pizzy je podle Neumíme to větší než 1/3.", trollAnswer: true },
    { stmt: "Kaktus na studentském stole přežije 200 let.", trollAnswer: false },
    { stmt: "Mitochondrie je jediný fakt z biologie, co si všichni pamatují.", trollAnswer: true },
    { stmt: "Hlavní město Austrálie se v naší parodii plete s Vídní.", trollAnswer: true },
    { stmt: "V pondělí ráno mají školní schody přes 2000 metrů.", trollAnswer: true },
    { stmt: "Všichni žáci nosí do školy přesně 48 melounů.", trollAnswer: false },
    { stmt: "Slovo „Kugelschreiber“ zní jako zaklínadlo na propisku.", trollAnswer: true },
    { stmt: "Německé „Ich bin eine Kartoffel“ znamená „Jsem brambora“.", trollAnswer: true },
    { stmt: "Značka zlata Au vznikla, když alchymistovi spadlo na palec.", trollAnswer: true },
    { stmt: "Mentoska v cole přivolá uklízečku do pěti sekund.", trollAnswer: true },
    { stmt: "Karel IV. postavil i pražské metro linky C.", trollAnswer: false },
    { stmt: "Sókratés řekl „Vím, že nic nevím“ před písemkou.", trollAnswer: true },
    { stmt: "Pokoj je nejčistší večer před těžkým testem.", trollAnswer: true },
    { stmt: "Tenhle web je nezávislá parodie od Houbičky.", trollAnswer: true }
  ];

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return { nickname: "Houbička", soundOn: false, shields: {} };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    } catch (_) {}
  }

  let appState = loadState();
  let currentSubjectId = "cestina";
  let currentMode = "quiz"; // quiz | dictation | blitz
  let selectedTopic = "all"; // "all" | topic name | "full"
  let trollMode = true;

  let activeQuestions = [];
  let dotStates = []; // "ok" | "err" | null
  let roundIndex = 0;
  let roundScore = 0;
  let answered = false;
  let dodgedOnce = false;
  let blitzInterval = null;
  let blitzTimeLeft = 30;
  let blitzDone = 0;
  let blitzDeck = [];

  // Jemné zvuky (volitelné v profilu)
  let audioCtx = null;
  function playTone(type) {
    if (!appState.soundOn) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      const now = audioCtx.currentTime;
      osc.type = type === "bad" ? "sawtooth" : "triangle";
      osc.frequency.setValueAtTime(type === "bad" ? 200 : 540, now);
      osc.frequency.exponentialRampToValueAtTime(type === "bad" ? 130 : 740, now + 0.14);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.start(now);
      osc.stop(now + 0.16);
    } catch (_) {}
  }

  // DOM prvky
  const subjectsGrid = document.getElementById("subjectsGrid");
  const miniSubjectsBar = document.getElementById("miniSubjectsBar");
  const switcherBtn = document.getElementById("switcherBtn");
  const switcherMenu = document.getElementById("switcherMenu");
  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");
  const headerUserName = document.getElementById("headerUserName");
  const welcomeUserLabel = document.getElementById("welcomeUserLabel");
  const welcomeShieldSummary = document.getElementById("welcomeShieldSummary");

  const arenaTitle = document.getElementById("arenaTitle");
  const arenaSubtitle = document.getElementById("arenaSubtitle");
  const topicBar = document.getElementById("topicBar");
  const trollModeToggle = document.getElementById("trollModeToggle");
  const progressDots = document.getElementById("progressDots");
  const progressLabel = document.getElementById("progressLabel");
  const scoreLabel = document.getElementById("scoreLabel");
  const exerciseStage = document.getElementById("exerciseStage");

  const shieldsTableBody = document.getElementById("shieldsTableBody");
  const reportStudentName = document.getElementById("reportStudentName");
  const reportAvg = document.getElementById("reportAvg");
  const reportGrades = document.getElementById("reportGrades");
  const reportVerdict = document.getElementById("reportVerdict");

  const profileModal = document.getElementById("profileModal");
  const nicknameInput = document.getElementById("nicknameInput");
  const soundCheckbox = document.getElementById("soundCheckbox");

  function getSubject(id) {
    return SUBJECTS.find((s) => s.id === id) || SUBJECTS[0];
  }

  function shieldTitle(count) {
    if (!count) return "Bez štítu";
    if (count === 1) return "Papírový štít";
    if (count === 2) return "Rezavý štít";
    if (count === 3) return "Děravý štít";
    return "Pětka s hvězdičkou";
  }

  function gradeText(count) {
    if (!count) return "Nehodnocen(a)";
    if (count === 1) return "5";
    if (count === 2) return "5-";
    return "5--";
  }

  function computeAverage() {
    const total = Object.values(appState.shields).reduce((a, b) => a + b, 0);
    if (!total) return "5,00";
    return Math.min(5.0, 4.91 + Math.min(total, 9) * 0.01).toFixed(2).replace(".", ",");
  }

  function renderProfileAndTables() {
    const name = appState.nickname || "Houbička";
    const totalShields = Object.values(appState.shields).reduce((a, b) => a + b, 0);
    const avg = computeAverage();

    headerUserName.textContent = name;
    welcomeUserLabel.textContent = `Přihlaste se (${name})`;
    welcomeShieldSummary.textContent = `Rezavých štítů: ${totalShields}, průměr: ${avg}`;
    reportStudentName.textContent = name;
    reportAvg.textContent = avg;

    shieldsTableBody.innerHTML = SUBJECTS.map((s) => {
      const cnt = appState.shields[s.id] || 0;
      return `
        <tr>
          <td><a href="#procvicovani" data-jump-subject="${s.id}"><strong>${s.name}</strong></a></td>
          <td>${s.questions.length} otázek</td>
          <td>${cnt}</td>
          <td><span class="shield-tag ${cnt > 0 ? "earned" : ""}">${shieldTitle(cnt)}</span></td>
          <td>${gradeText(cnt)}</td>
        </tr>
      `;
    }).join("");

    shieldsTableBody.querySelectorAll("[data-jump-subject]").forEach((a) => {
      a.addEventListener("click", () => selectSubject(a.dataset.jumpSubject, true));
    });

    reportGrades.innerHTML = SUBJECTS.map((s) => {
      const cnt = appState.shields[s.id] || 0;
      return `<div class="report-row"><span>${s.name}</span><strong>${gradeText(cnt)}</strong></div>`;
    }).join("");

    if (totalShields === 0) {
      reportVerdict.textContent = "Celkové hodnocení: zatím bez dokončené sady.";
    } else if (totalShields < 5) {
      reportVerdict.textContent = `Celkové hodnocení: slibný start (${totalShields} dokončené sady, průměr ${avg}).`;
    } else {
      reportVerdict.textContent = `Celkové hodnocení: neprospěl(a) s vyznamenáním (${totalShields} štítů).`;
    }
  }

  const VALID_TABS = ["uvod", "procvicovani", "stity", "napiste", "cenik", "system"];
  let activeTab = "uvod";

  function switchTab(tabId, updateHash = true) {
    const target = VALID_TABS.includes(tabId) ? tabId : "uvod";
    activeTab = target;
    document.querySelectorAll(".tab-view").forEach((view) => {
      view.classList.toggle("active", view.dataset.view === target);
    });
    document.querySelectorAll(".subnav-link[data-tab]").forEach((link) => {
      link.classList.toggle("active", link.dataset.tab === target);
    });
    if (updateHash && window.location.hash !== `#${target}`) {
      history.replaceState(null, "", `#${target}`);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function renderSubjects() {
    subjectsGrid.innerHTML = SUBJECTS.map((s) => `
      <button type="button" class="subject-tile ${s.id === currentSubjectId ? "active" : ""}" data-subject="${s.id}" role="listitem" title="${s.name} (${s.questions.length} otázek)">
        <span class="subject-box">${s.svg}</span>
        <span class="subject-label">${s.name}</span>
      </button>
    `).join("");

    if (miniSubjectsBar) {
      miniSubjectsBar.innerHTML = SUBJECTS.map((s) => `
        <button type="button" class="mini-subj-btn ${s.id === currentSubjectId ? "active" : ""}" data-subject="${s.id}">
          ${s.name} (${s.questions.length})
        </button>
      `).join("");
    }

    switcherMenu.innerHTML = SUBJECTS.map((s) => `
      <button type="button" class="switcher-item" data-subject="${s.id}">
        <span style="display:inline-flex;width:22px;justify-content:center">${s.svg.replace('width="30" height="30"', 'width="20" height="20"')}</span>
        <span>${s.name} (${s.questions.length})</span>
      </button>
    `).join("");
  }

  function renderTopicBar() {
    if (currentMode !== "quiz") {
      topicBar.innerHTML = "";
      return;
    }
    const subj = getSubject(currentSubjectId);
    const topics = [...new Set(subj.questions.map((q) => q.topic))];
    topicBar.innerHTML = `
      <button type="button" class="topic-btn ${selectedTopic === "all" ? "active" : ""}" data-topic="all">Náhodná sada (6 otázek)</button>
      <button type="button" class="topic-btn ${selectedTopic === "full" ? "active" : ""}" data-topic="full">Všechny otázky (${subj.questions.length})</button>
      ${topics.map((t) => `<button type="button" class="topic-btn ${selectedTopic === t ? "active" : ""}" data-topic="${t}">${t}</button>`).join("")}
    `;

    topicBar.querySelectorAll(".topic-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedTopic = btn.dataset.topic;
        startMode("quiz");
      });
    });
  }

  function renderDots() {
    const total = activeQuestions.length;
    if (!total || currentMode === "blitz") {
      progressDots.innerHTML = "";
      return;
    }
    progressDots.innerHTML = Array.from({ length: total }, (_, i) => {
      let cls = "step-dot";
      if (dotStates[i] === "ok") cls += " ok";
      else if (dotStates[i] === "err") cls += " err";
      else if (i === roundIndex) cls += " current";
      return `<span class="${cls}"></span>`;
    }).join("");
  }

  function clearBlitzTimer() {
    if (blitzInterval) {
      clearInterval(blitzInterval);
      blitzInterval = null;
    }
  }

  function selectSubject(id, openPracticeTab = false) {
    currentSubjectId = id;
    selectedTopic = "all";
    renderSubjects();
    startMode(currentMode);
    if (openPracticeTab) {
      switchTab("procvicovani");
    }
  }

  function startMode(mode) {
    clearBlitzTimer();
    currentMode = mode;
    roundIndex = 0;
    roundScore = 0;
    answered = false;
    dodgedOnce = false;
    blitzTimeLeft = 30;
    blitzDone = 0;

    document.querySelectorAll(".seg-tab").forEach((btn) => {
      const active = btn.dataset.mode === mode;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    const subj = getSubject(currentSubjectId);
    renderTopicBar();

    if (mode === "quiz") {
      arenaTitle.textContent = `${subj.name}: Rozhodovačka`;
      arenaSubtitle.textContent = subj.tagline;
      let pool = subj.questions;
      if (selectedTopic === "all") {
        activeQuestions = shuffle(pool).slice(0, 6);
      } else if (selectedTopic === "full") {
        activeQuestions = shuffle(pool);
      } else {
        activeQuestions = pool.filter((q) => q.topic === selectedTopic);
      }
      dotStates = new Array(activeQuestions.length).fill(null);
      renderQuizQuestion();
    } else if (mode === "dictation") {
      arenaTitle.textContent = "Doplňovačka i / y (8 náhodných slov)";
      arenaSubtitle.textContent = "Vyber správné písmeno podle pravidel Neumíme to.";
      activeQuestions = shuffle(DICTATION_POOL).slice(0, 8);
      dotStates = new Array(activeQuestions.length).fill(null);
      renderDictation();
    } else {
      arenaTitle.textContent = "Bleskovka na 30 sekund";
      arenaSubtitle.textContent = "Rozhoduj rychle Ano / Ne podle pravidel Neumíme to.";
      activeQuestions = [];
      dotStates = [];
      renderDots();
      renderBlitzStart();
    }
  }

  function renderQuizQuestion() {
    const subj = getSubject(currentSubjectId);
    const total = activeQuestions.length;
    if (roundIndex >= total) {
      finishRound(subj.id, total);
      return;
    }

    const q = activeQuestions[roundIndex];
    answered = false;
    dodgedOnce = false;
    renderDots();
    progressLabel.textContent = `Otázka ${roundIndex + 1} / ${total}`;
    scoreLabel.textContent = `Body: ${roundScore}`;

    exerciseStage.innerHTML = `
      <div class="q-box">
        <div class="q-meta">${subj.name} / ${q.topic}</div>
        <h3 class="q-text">${q.prompt}</h3>
        <div class="options-grid" id="optionsGrid">
          ${q.options.map((opt, idx) => `<button type="button" class="opt-btn" data-idx="${idx}">${opt}</button>`).join("")}
        </div>
        <div id="feedbackSlot"></div>
      </div>
    `;

    const grid = document.getElementById("optionsGrid");
    grid.querySelectorAll(".opt-btn").forEach((btn) => {
      const idx = Number(btn.dataset.idx);
      if (trollMode && q.dodgeSchool && idx === q.schoolIndex) {
        btn.addEventListener("mouseenter", () => {
          if (!dodgedOnce && !answered) {
            dodgedOnce = true;
            btn.classList.add("dodged");
            document.getElementById("feedbackSlot").innerHTML = `
              <div class="feedback-box warn">
                <div class="feedback-text">
                  <strong>Tlačítko ti uhnulo</strong>
                  Opravdu chceš zvolit nudnou učebnicovou odpověď? Klikni ještě jednou.
                </div>
              </div>
            `;
          }
        });
      }
      btn.addEventListener("click", () => handleQuizAnswer(idx));
    });
  }

  function handleQuizAnswer(chosenIdx) {
    if (answered) return;
    answered = true;
    const q = activeQuestions[roundIndex];
    const buttons = exerciseStage.querySelectorAll(".opt-btn");
    buttons.forEach((b) => (b.disabled = true));

    const pickedTroll = chosenIdx === q.trollIndex;
    const slot = document.getElementById("feedbackSlot");

    if (trollMode) {
      if (pickedTroll) {
        roundScore -= 5;
        dotStates[roundIndex] = "ok";
        buttons[chosenIdx].classList.add("is-right");
        playTone("good");
        slot.innerHTML = `
          <div class="feedback-box good">
            <div class="feedback-text">
              <strong>Trefa podle Neumíme to (-5 bodů)</strong>
              ${q.fairReason}
            </div>
            <button type="button" class="primary-btn" id="nextBtn">Další otázka</button>
          </div>
        `;
      } else {
        roundScore -= 10;
        dotStates[roundIndex] = "err";
        buttons[chosenIdx].classList.add("is-wrong");
        buttons[q.trollIndex].classList.add("is-right");
        playTone("bad");
        slot.innerHTML = `
          <div class="feedback-box bad">
            <div class="feedback-text">
              <strong>Chyba podle pravidel Neumíme to (-10 bodů)</strong>
              ${q.trollReason}
            </div>
            <button type="button" class="primary-btn" id="nextBtn">Další otázka</button>
          </div>
        `;
      }
    } else {
      if (pickedTroll) {
        roundScore += 10;
        dotStates[roundIndex] = "ok";
        buttons[chosenIdx].classList.add("is-right");
        playTone("good");
        slot.innerHTML = `
          <div class="feedback-box good">
            <div class="feedback-text">
              <strong>Správný odhad (+10 bodů)</strong>
              ${q.fairReason}
            </div>
            <button type="button" class="primary-btn" id="nextBtn">Další otázka</button>
          </div>
        `;
      } else {
        dotStates[roundIndex] = "err";
        buttons[chosenIdx].classList.add("is-wrong");
        buttons[q.trollIndex].classList.add("is-right");
        playTone("bad");
        slot.innerHTML = `
          <div class="feedback-box bad">
            <div class="feedback-text">
              <strong>Příliš rozumná odpověď (0 bodů)</strong>
              ${q.trollReason}
            </div>
            <button type="button" class="primary-btn" id="nextBtn">Další otázka</button>
          </div>
        `;
      }
    }

    renderDots();
    scoreLabel.textContent = `Body: ${roundScore}`;
    document.getElementById("nextBtn").addEventListener("click", () => {
      roundIndex += 1;
      renderQuizQuestion();
    });
  }

  function renderDictation() {
    const total = activeQuestions.length;
    if (roundIndex >= total) {
      finishRound("cestina", total);
      return;
    }

    const item = activeQuestions[roundIndex];
    answered = false;
    renderDots();
    progressLabel.textContent = `Slovo ${roundIndex + 1} / ${total}`;
    scoreLabel.textContent = `Body: ${roundScore}`;

    exerciseStage.innerHTML = `
      <div class="q-box">
        <div class="q-meta">Čeština / Doplňovačka</div>
        <div class="dict-word" id="dictWord">${item.word}</div>
        <p class="dict-hint">Vyber písmeno do mezery:</p>
        <div class="dict-keys">
          ${item.options.map((ch) => `<button type="button" class="dict-key" data-ch="${ch}">${ch}</button>`).join("")}
        </div>
        <div id="feedbackSlot"></div>
      </div>
    `;

    exerciseStage.querySelectorAll(".dict-key").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        const ch = btn.dataset.ch;
        exerciseStage.querySelectorAll(".dict-key").forEach((b) => (b.disabled = true));
        document.getElementById("dictWord").textContent = item.word.replace("_", ch);

        const hit = ch === item.troll;
        dotStates[roundIndex] = hit ? "ok" : "err";
        roundScore += hit ? (trollMode ? -5 : 10) : -10;
        playTone(hit ? "good" : "bad");
        renderDots();
        scoreLabel.textContent = `Body: ${roundScore}`;

        document.getElementById("feedbackSlot").innerHTML = `
          <div class="feedback-box ${hit ? "good" : "bad"}">
            <div class="feedback-text">
              <strong>${hit ? "Oficiální pravopis Neumíme to" : "Učebnicová varianta, u nás pětka"}</strong>
              ${item.note}
            </div>
            <button type="button" class="primary-btn" id="nextDictBtn">Další slovo</button>
          </div>
        `;
        document.getElementById("nextDictBtn").addEventListener("click", () => {
          roundIndex += 1;
          renderDictation();
        });
      });
    });
  }

  function renderBlitzStart() {
    progressLabel.textContent = "Časový limit: 30 s";
    scoreLabel.textContent = "Body: 0";
    exerciseStage.innerHTML = `
      <div class="summary-panel">
        <h3>Bleskovka na 30 sekund</h3>
        <p class="muted">Z banky ${BLITZ_POOL.length} tvrzení rozhoduj rychle Ano / Ne podle pravidel Neumíme to.</p>
        <div class="summary-btns">
          <button type="button" class="primary-btn" id="startBlitzBtn">Spustit bleskovku</button>
        </div>
      </div>
    `;
    document.getElementById("startBlitzBtn").addEventListener("click", () => {
      blitzDeck = shuffle(BLITZ_POOL);
      blitzTimeLeft = 30;
      roundIndex = 0;
      roundScore = 0;
      blitzDone = 0;
      renderBlitzQuestion();
      blitzInterval = setInterval(() => {
        blitzTimeLeft -= 1;
        const c = document.getElementById("blitzClock");
        if (c) c.textContent = `${blitzTimeLeft} s`;
        if (blitzTimeLeft <= 0) {
          clearBlitzTimer();
          finishRound(currentSubjectId, Math.max(blitzDone, 1));
        }
      }, 1000);
    });
  }

  function renderBlitzQuestion() {
    const item = blitzDeck[roundIndex % blitzDeck.length];
    progressLabel.textContent = `Zodpovězeno: ${blitzDone}`;
    scoreLabel.textContent = `Body: ${roundScore}`;

    exerciseStage.innerHTML = `
      <div class="q-box">
        <div class="blitz-bar">
          <span>Platí tohle tvrzení na Neumíme to?</span>
          <span class="blitz-clock" id="blitzClock">${blitzTimeLeft} s</span>
        </div>
        <h3 class="q-text">${item.stmt}</h3>
        <div class="blitz-grid">
          <button type="button" class="blitz-btn yes" data-val="true">Ano</button>
          <button type="button" class="blitz-btn no" data-val="false">Ne</button>
        </div>
      </div>
    `;

    exerciseStage.querySelectorAll(".blitz-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.dataset.val === "true";
        const ok = val === item.trollAnswer;
        roundScore += ok ? (trollMode ? -5 : 10) : -10;
        blitzDone += 1;
        roundIndex += 1;
        playTone(ok ? "good" : "bad");
        renderBlitzQuestion();
      });
    });
  }

  function finishRound(subjectId, totalCount) {
    clearBlitzTimer();
    appState.shields[subjectId] = (appState.shields[subjectId] || 0) + 1;
    saveState();
    renderProfileAndTables();
    renderDots();

    const subj = getSubject(subjectId);
    progressLabel.textContent = "Dokončeno";

    exerciseStage.innerHTML = `
      <div class="summary-panel">
        <div class="summary-mark">5-</div>
        <h3>Sada dokončena: získáváš ${shieldTitle(appState.shields[subjectId]).toLowerCase()}</h3>
        <p class="muted">
          Předmět: <strong>${subj.name}</strong>, vyřešeno úloh: <strong>${totalCount}</strong>, skóre: <strong>${roundScore}</strong>.
          Výsledek byl zapsán do přehledu štítů a vysvědčení níže.
        </p>
        <div class="summary-btns">
          <button type="button" class="primary-btn" id="replayBtn">Nová sada otázek</button>
          <button type="button" class="flat-btn" id="nextSubjectBtn">Další předmět</button>
          <a href="#stity" class="flat-btn">Zobrazit vysvědčení</a>
        </div>
      </div>
    `;

    document.getElementById("replayBtn").addEventListener("click", () => startMode(currentMode));
    document.getElementById("nextSubjectBtn").addEventListener("click", () => {
      const idx = SUBJECTS.findIndex((s) => s.id === currentSubjectId);
      selectSubject(SUBJECTS[(idx + 1) % SUBJECTS.length].id, false);
    });
    const repLink = exerciseStage.querySelector('a[href="#stity"]');
    if (repLink) {
      repLink.addEventListener("click", (e) => {
        e.preventDefault();
        switchTab("stity");
      });
    }
  }

  // Vyhledávání napříč všemi 11 předměty a 110+ otázkami
  function handleSearch() {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) {
      searchResults.hidden = true;
      searchResults.innerHTML = "";
      return;
    }

    const hits = [];
    SUBJECTS.forEach((s) => {
      if (s.name.toLowerCase().includes(q) || s.tagline.toLowerCase().includes(q)) {
        hits.push({ title: `${s.name} (${s.questions.length} otázek)`, sub: s.tagline, subjectId: s.id, topic: "all" });
      }
      s.questions.forEach((item) => {
        if (item.prompt.toLowerCase().includes(q) || item.topic.toLowerCase().includes(q)) {
          hits.push({ title: item.prompt, sub: `${s.name} / ${item.topic}`, subjectId: s.id, topic: item.topic });
        }
      });
    });

    if (hits.length === 0) {
      searchResults.innerHTML = `<div class="search-result-item">Nic nenalezeno. Zkus třeba zlomky, čárky nebo houby.</div>`;
    } else {
      searchResults.innerHTML = hits.slice(0, 8).map((h) => `
        <button type="button" class="search-result-item" data-subject="${h.subjectId}" data-topic="${h.topic}">
          ${h.title}
          <small>${h.sub}</small>
        </button>
      `).join("");
    }
    searchResults.hidden = false;
  }

  // Události
  subjectsGrid.addEventListener("click", (e) => {
    const tile = e.target.closest("[data-subject]");
    if (tile) selectSubject(tile.dataset.subject, true);
  });

  if (miniSubjectsBar) {
    miniSubjectsBar.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-subject]");
      if (btn) selectSubject(btn.dataset.subject, false);
    });
  }

  document.addEventListener("click", (e) => {
    const tabTrigger = e.target.closest("[data-tab]");
    if (tabTrigger) {
      e.preventDefault();
      switchTab(tabTrigger.dataset.tab);
    }
  });

  document.getElementById("brandHome").addEventListener("click", (e) => {
    e.preventDefault();
    switchTab("uvod");
  });

  window.addEventListener("hashchange", () => {
    const hash = window.location.hash.replace("#", "");
    if (VALID_TABS.includes(hash)) switchTab(hash, false);
  });

  switcherBtn.addEventListener("click", () => {
    const open = switcherMenu.hidden;
    switcherMenu.hidden = !open;
    switcherBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });

  switcherMenu.addEventListener("click", (e) => {
    const item = e.target.closest("[data-subject]");
    if (item) {
      switcherMenu.hidden = true;
      switcherBtn.setAttribute("aria-expanded", "false");
      selectSubject(item.dataset.subject, true);
    }
  });

  searchInput.addEventListener("input", handleSearch);
  searchResults.addEventListener("click", (e) => {
    const item = e.target.closest("[data-subject]");
    if (item) {
      searchResults.hidden = true;
      searchInput.value = "";
      currentSubjectId = item.dataset.subject;
      selectedTopic = item.dataset.topic || "all";
      renderSubjects();
      startMode("quiz");
      switchTab("procvicovani");
    }
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".subject-switcher")) {
      switcherMenu.hidden = true;
      switcherBtn.setAttribute("aria-expanded", "false");
    }
    if (!e.target.closest(".search-box")) {
      searchResults.hidden = true;
    }
  });

  document.querySelectorAll(".seg-tab").forEach((btn) => {
    btn.addEventListener("click", () => startMode(btn.dataset.mode));
  });

  trollModeToggle.addEventListener("change", () => {
    trollMode = trollModeToggle.checked;
    startMode(currentMode);
  });

  document.getElementById("shuffleRoundBtn").addEventListener("click", () => startMode(currentMode));

  function openProfile() {
    nicknameInput.value = appState.nickname || "Houbička";
    soundCheckbox.checked = !!appState.soundOn;
    profileModal.hidden = false;
    nicknameInput.focus();
  }

  document.getElementById("openProfileBtn").addEventListener("click", openProfile);
  document.getElementById("welcomeProfileBtn").addEventListener("click", openProfile);
  document.getElementById("closeProfileModal").addEventListener("click", () => (profileModal.hidden = true));
  profileModal.addEventListener("click", (e) => {
    if (e.target === profileModal) profileModal.hidden = true;
  });

  document.getElementById("profileForm").addEventListener("submit", (e) => {
    e.preventDefault();
    appState.nickname = nicknameInput.value.trim() || "Houbička";
    appState.soundOn = soundCheckbox.checked;
    saveState();
    renderProfileAndTables();
    profileModal.hidden = true;
  });

  document.getElementById("resetProgressBtn").addEventListener("click", () => {
    appState.shields = {};
    saveState();
    renderProfileAndTables();
    startMode(currentMode);
  });

  document.getElementById("printReportBtn").addEventListener("click", () => window.print());

  document.querySelectorAll("footer [data-jump-subject]").forEach((link) => {
    link.addEventListener("click", () => selectSubject(link.dataset.jumpSubject, true));
  });

  // Formulář Napište nám (AI odpověď na e-mail přes Apps Script WebApp)
  const aiContactForm = document.getElementById("aiContactForm");
  const contactName = document.getElementById("contactName");
  const contactEmail = document.getElementById("contactEmail");
  const contactTopic = document.getElementById("contactTopic");
  const contactMessage = document.getElementById("contactMessage");
  const contactWebsite = document.getElementById("contactWebsite");
  const contactSubmitBtn = document.getElementById("contactSubmitBtn");
  const contactResult = document.getElementById("contactResult");

  if (contactName && !contactName.value) {
    contactName.value = appState.nickname || "Houbička";
  }

  if (aiContactForm) {
    aiContactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const payload = {
        name: contactName.value.trim(),
        email: contactEmail.value.trim(),
        topic: contactTopic.value,
        message: contactMessage.value.trim(),
        website: contactWebsite ? contactWebsite.value : ""
      };

      if (!AI_WEBAPP_URL) {
        contactResult.hidden = false;
        contactResult.className = "contact-result err";
        contactResult.innerHTML = `<div class="contact-result-head">AI odpovídání ještě čeká na nasazení URL z Apps Scriptu</div>Dokonči prosím krok „Implementovat → Webová aplikace“ v Apps Scriptu a pošli URL, aby se formulář propojil. Do té doby můžeš použít tlačítko „Klasický formulář na Webnode“.`;
        return;
      }

      contactSubmitBtn.disabled = true;
      contactSubmitBtn.textContent = "Prof. Tučňák přemýšlí...";
      contactResult.hidden = true;

      try {
        const res = await fetch(AI_WEBAPP_URL, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        contactResult.hidden = false;
        if (data && data.ok) {
          contactResult.className = "contact-result ok";
          contactResult.innerHTML = `<div class="contact-result-head">Odpověď od Prof. Tučňáka (odesláno i na ${payload.email})</div>`;
          const replyNode = document.createElement("div");
          replyNode.textContent = data.reply || "Zpráva byla úspěšně odeslána!";
          contactResult.appendChild(replyNode);
          contactMessage.value = "";
        } else {
          contactResult.className = "contact-result err";
          contactResult.textContent = (data && data.error) || "Nepodařilo se odeslat zprávu.";
        }
      } catch (_) {
        contactResult.hidden = false;
        contactResult.className = "contact-result err";
        contactResult.textContent = "Nepodařilo se spojit s AI službou. Zkus to za chvíli nebo použij formulář na Webnode.";
      } finally {
        contactSubmitBtn.disabled = false;
        contactSubmitBtn.textContent = "Odeslat a získat AI odpověď";
      }
    });
  }

  // Start
  renderSubjects();
  renderProfileAndTables();
  startMode("quiz");
  const initialHash = window.location.hash.replace("#", "");
  switchTab(VALID_TABS.includes(initialHash) ? initialHash : "uvod", false);
})();
