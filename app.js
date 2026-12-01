(() => {
  "use strict";

  const STORAGE_KEY = "neumime_to_houbicka_v1";

  // 100% autorské SVG ikony 8 předmětů (bez cizích log a ochranných známek)
  const SUBJECTS = [
    {
      id: "cestina",
      name: "Čeština",
      tagline: "Hrubky, vyjmenovaná slova po X a diktáty, které nikdo nepřežije.",
      color: "#e5484d",
      svg: `<svg viewBox="0 0 40 40" width="34" height="34"><rect x="6" y="7" width="13" height="25" rx="2" fill="#fff1f1" stroke="#2b3945" stroke-width="2.2"/><rect x="21" y="7" width="13" height="25" rx="2" fill="#ffffff" stroke="#2b3945" stroke-width="2.2"/><line x1="9.5" y1="14" x2="15.5" y2="14" stroke="#e5484d" stroke-width="2.2" stroke-linecap="round"/><line x1="9.5" y1="20" x2="15.5" y2="20" stroke="#2b3945" stroke-width="2" stroke-linecap="round"/><path d="M24.5 14 L30.5 20 M30.5 14 L24.5 20" stroke="#e5484d" stroke-width="2.2" stroke-linecap="round"/></svg>`,
      questions: [
        {
          topic: "Vyjmenovaná slova",
          prompt: "Doplň správné i/y ve slově b_t (ve významu existovat):",
          options: ["být", "bít", "bjt", "neexistovat"],
          schoolIndex: 0,
          trollIndex: 1,
          dodgeSchool: true,
          trollReason: "Na Neumíme to píšeme „bít“ všude, protože je to akčnější. Dostáváš rezavý štít a poznámku za přemýšlení.",
          fairReason: "Přesně! „Bít“ vyhrává na body. Češtinář právě odešel na předčasný důchod."
        },
        {
          topic: "Čárky ve větě",
          prompt: "Kam patří čárka ve větě „Když jsem přišel do školy zapomněl jsem sešit“?",
          options: ["Před slovo zapomněl", "Nikam, čárky zdržují čtení", "Za každé druhé slovo", "Na konec místo tečky"],
          schoolIndex: 0,
          trollIndex: 1,
          dodgeSchool: false,
          trollReason: "Čárky jsou zbytečný luxus. Pravý šampion Neumíme to píše celý sloh jako jednu větu bez nádechu.",
          fairReason: "Výborně! Bez čárek je text rychlejší a učitel se při opravování aspoň zapotí."
        },
        {
          topic: "Slovní druhy",
          prompt: "Jaký slovní druh je slovo „nevím“?",
          options: ["Sloveso", "Univerzální odpověď u tabule", "Podstatné jméno", "Zájmeno"],
          schoolIndex: 0,
          trollIndex: 1,
          dodgeSchool: true,
          trollReason: "Technicky možná sloveso, ale v praxi je to 11. slovní druh: záchranný štít při zkoušení.",
          fairReason: "Trefa! „Nevím“ pokrývá 94 % všech ústních zkoušení od 1. třídy až po maturitu."
        },
        {
          topic: "Shoda podmětu s přísudkem",
          prompt: "Doplň: „Děti z Bohnic si hravě zapamatoval_ všechny hrubky.“",
          options: ["y", "i", "a", "Raději napíšu „děcka“ a uteču"],
          schoolIndex: 0,
          trollIndex: 3,
          dodgeSchool: false,
          trollReason: "Místo riskování i/y je vždy bezpečnější větu přeformulovat nebo odevzdat prázdný papír.",
          fairReason: "Strategické myšlení za 5-! Prázdný papír nemá ani jednu pravopisnou chybu."
        },
        {
          topic: "Literatura",
          prompt: "Kdo napsal Babičku?",
          options: ["Božena Němcová", "Dědeček", "ChatGPT v roce 1855", "Prof. Houbička"],
          schoolIndex: 0,
          trollIndex: 1,
          dodgeSchool: false,
          trollReason: "Logicky Dědeček, kdo jiný by znal Babičku nejlíp? Ztrácíš 2 štíty za zbytečné šprtání.",
          fairReason: "Jasně, rodinná spolupráce. Dědeček diktoval, Babička vařila buchty."
        }
      ]
    },
    {
      id: "matika",
      name: "Matematika",
      tagline: "2 + 2 = 5, dělení nulou bez helmy a kružnice se čtyřmi rohy.",
      color: "#2b8a8a",
      svg: `<svg viewBox="0 0 40 40" width="34" height="34"><circle cx="14" cy="20" r="7" fill="none" stroke="#2b3945" stroke-width="2.4"/><circle cx="26" cy="20" r="7" fill="none" stroke="#2b8a8a" stroke-width="2.4"/><text x="20" y="12" text-anchor="middle" font-size="9" font-weight="800" fill="#e5484d" font-family="system-ui">≠</text></svg>`,
      questions: [
        {
          topic: "Základní sčítání",
          prompt: "Kolik je 2 + 2?",
          options: ["4", "5 (s inflací 6)", "22", "Záleží na náladě kalkulačky"],
          schoolIndex: 0,
          trollIndex: 1,
          dodgeSchool: true,
          trollReason: "4 je strašně zastaralý výsledek z minulého století. Dnes počítáme zásadně s inflací, takže 5!",
          fairReason: "Přesně tak! Pavel Novák z Bohnic tuhle rovnici ověřil na písemce a hned propadl."
        },
        {
          topic: "Dělení nulou",
          prompt: "Co se stane, když vydělíš číslo 10 nulou?",
          options: ["Nelze dělit nulou", "Zavře se vesmír a zvoní na přestávku", "Vyjde 100", "Kalkulačka se urazí"],
          schoolIndex: 0,
          trollIndex: 1,
          dodgeSchool: false,
          trollReason: "„Nelze“ je slovo pro lidi bez odvahy. Na Neumíme to dělíme nulou každé pondělí.",
          fairReason: "Ano! Osvědčený trik, jak urychlit konec hodiny matematiky."
        },
        {
          topic: "Geometrie",
          prompt: "Kolik stupňů má pravý úhel?",
          options: ["90°", "Podle toho, kolik je venku", "36,6° když nemá horečku", "100° při varu"],
          schoolIndex: 0,
          trollIndex: 2,
          dodgeSchool: true,
          trollReason: "90°? To by ten úhel už dávno potřeboval sanitku! Zdravý úhel má 36,6°.",
          fairReason: "Správně! Zdraví pravého úhlu je na prvním místě."
        },
        {
          topic: "Slovní úloha",
          prompt: "Pepa koupil 48 melounů a 17 jich snědl po cestě. Co má Pepa teď?",
          options: ["31 melounů", "Bolest břicha a zvláštní koníček", "Slevovou kartičku", "5 z matematiky"],
          schoolIndex: 0,
          trollIndex: 1,
          dodgeSchool: false,
          trollReason: "Nikdo normální nekupuje 48 melounů. Odpověď 31 ignoruje základní realitu života.",
          fairReason: "Absolutní pravda. A k tomu pravděpodobně i plný kufr auta."
        },
        {
          topic: "Zlomky",
          prompt: "Co je větší: 1/3 pizzy nebo 1/4 pizzy?",
          options: ["1/3 pizzy", "1/4, protože 4 je víc než 3!", "Obě jsou malé, chci celou", "Záleží na ananasu"],
          schoolIndex: 0,
          trollIndex: 1,
          dodgeSchool: false,
          trollReason: "Čtyřka je očividně větší číslo než trojka. Nebudeme si tady přece vymýšlet složitosti.",
          fairReason: "Logika z učebnice Neumíme to funguje na 100 % (hlavně když objednáváš pro kamarády)."
        }
      ]
    },
    {
      id: "anglictina",
      name: "Angličtina",
      tagline: "Czenglish na úrovni rodilého mluvčího z páté lavice.",
      color: "#4a6fa5",
      svg: `<svg viewBox="0 0 40 40" width="34" height="34"><rect x="6" y="8" width="28" height="20" rx="5" fill="#eef4fb" stroke="#2b3945" stroke-width="2.2"/><path d="M13 28 L10 34 L19 28" fill="#eef4fb" stroke="#2b3945" stroke-width="2.2" stroke-linejoin="round"/><text x="20" y="21.5" text-anchor="middle" font-size="11" font-weight="800" fill="#4a6fa5" font-family="system-ui">EN?</text></svg>`,
      questions: [
        {
          topic: "Školní fráze",
          prompt: "Jak se anglicky nejlépe řekne „Zapomněl jsem domácí úkol“?",
          options: ["I forgot my homework.", "My dog ate my Wi-Fi.", "No paper, no problem.", "Yes, thank you."],
          schoolIndex: 0,
          trollIndex: 1,
          dodgeSchool: true,
          trollReason: "„I forgot“ nikoho neohromí. Moderní doba vyžaduje moderní výmluvu s Wi-Fi.",
          fairReason: "Klasika 21. století! Učitel sice nedá jedničku, ale aspoň se zamyslí."
        },
        {
          topic: "Překlad",
          prompt: "Jak přeložíš českou větu „Nedělej ze mě vola“?",
          options: ["Don't fool me.", "Don't make an ox from me.", "No cow today.", "I am Houbička."],
          schoolIndex: 0,
          trollIndex: 1,
          dodgeSchool: false,
          trollReason: "Doslovný Czenglish je jediné pravé umění. „Make an ox from me“ má charakter!",
          fairReason: "Rodilí mluvčí by nechápali, ale v našem sboru to má plný počet pětek."
        },
        {
          topic: "Nepravidelná slovesa",
          prompt: "Jaké jsou tvary slovesa „go“ v minulém čase?",
          options: ["go – went – gone", "go – goed – goned", "go – away – please", "go – domů – hned"],
          schoolIndex: 0,
          trollIndex: 1,
          dodgeSchool: false,
          trollReason: "Proč si pamatovat nepravidelná slovesa, když stačí přidat -ed ke všemu? Ztrácíš štít!",
          fairReason: "Krásně pravidelné! Kdyby to takhle zavedli v Londýně, bylo by po starostech."
        },
        {
          topic: "Slovíčka",
          prompt: "Co znamená anglické slovo „eventually“?",
          options: ["Nakonec / časem", "Eventuálně (přece to zní stejně!)", "Někdy v úterý", "Vůbec nic"],
          schoolIndex: 0,
          trollIndex: 1,
          dodgeSchool: false,
          trollReason: "Falešní přátelé jsou přece pořád přátelé! Na Neumíme to věříme prvnímu dojmu.",
          fairReason: "Přesně! „Eventually“ = eventuálně, „actually“ = aktuálně, a pětka je doma."
        },
        {
          topic: "Konverzace",
          prompt: "Cizinec se tě zeptá: „How are you?“ Co odpovíš?",
          options: ["I'm fine, thank you.", "Yes, I am.", "Sorry, I don't speak English (v bezchybné angličtině)", "Uteču přes přechod"],
          schoolIndex: 0,
          trollIndex: 2,
          dodgeSchool: false,
          trollReason: "„I'm fine“ je nuda. Říct plynule, že neumíš anglicky, je vrchol diplomacie.",
          fairReason: "Mistrovský tah! Cizinec zůstane stát v němém úžasu."
        }
      ]
    },
    {
      id: "informatika",
      name: "Informatika",
      tagline: "Zkusili jsme to vypnout a zapnout. Pořád to hoří.",
      color: "#d97706",
      svg: `<svg viewBox="0 0 40 40" width="34" height="34"><rect x="6" y="8" width="28" height="19" rx="3" fill="#fff7ed" stroke="#2b3945" stroke-width="2.2"/><line x1="14" y1="32" x2="26" y2="32" stroke="#2b3945" stroke-width="2.4" stroke-linecap="round"/><line x1="20" y1="27" x2="20" y2="32" stroke="#2b3945" stroke-width="2.4"/><text x="20" y="21" text-anchor="middle" font-size="10" font-weight="800" fill="#d97706" font-family="monospace">404</text></svg>`,
      questions: [
        {
          topic: "Řešení problémů",
          prompt: "Počítač zamrzl a kurzor se nehýbe. Jaký je první krok?",
          options: ["Restartovat / Správce úloh", "3× praštit do monitoru z boku", "Koupit nový počítač", "Jít ven (nebezpečné!)"],
          schoolIndex: 0,
          trollIndex: 1,
          dodgeSchool: true,
          trollReason: "Správce úloh je pro začátečníky. Lehký výchovný úder ze strany opravil 80 % techniky v 90. letech.",
          fairReason: "Klasická hardwarová kalibrace! Jen pozor na tenké LCD panely."
        },
        {
          topic: "Bezpečnost hesel",
          prompt: "Které heslo je nejbezpečnější?",
          options: ["Dlouhá unikátní kombinace znaků", "123456 (nikdo by nečekal, že jsi tak odvážný)", "heslo", "Nalepené na žlutém papírku na monitoru"],
          schoolIndex: 0,
          trollIndex: 1,
          dodgeSchool: false,
          trollReason: "Dlouhé heslo zapomeneš dřív než dojdeš ke dveřím. „123456“ si pamatuje i sousedův pes.",
          fairReason: "Vysoká dostupnost účtu (hlavně pro všechny ostatní na internetu)!"
        },
        {
          topic: "Binární soustava",
          prompt: "Co znamená číslo 10 ve dvojkové soustavě?",
          options: ["2", "Deset, přece vidím jedničku a nulu!", "Binaire", "Zapnuto a vypnuto naráz"],
          schoolIndex: 0,
          trollIndex: 1,
          dodgeSchool: false,
          trollReason: "Odmítáme akceptovat, že 10 znamená 2. Oči nelžou!",
          fairReason: "Takhle se staví proti nesmyslným konvencím informatiků."
        },
        {
          topic: "Klávesové zkratky",
          prompt: "Co udělá zkratka Alt + F4 během rozehrané hry?",
          options: ["Zavře aktivní okno", "Odemkne tajný režim a 9999 mincí", "Uloží referát", "Zrychlí Wi-Fi"],
          schoolIndex: 0,
          trollIndex: 1,
          dodgeSchool: false,
          trollReason: "Ale no tak, každý dobrý kamarád na Discordu přece ví, že Alt + F4 přidává FPS!",
          fairReason: "Nejstarší internetová rada všech dob. Zaručeně vyčistí plochu."
        },
        {
          topic: "Programování",
          prompt: "Když kód funguje, ale netušíš proč, co uděláš?",
          options: ["Projdu ho a pochopím", "Nedotýkám se ho, ani na něj nedýchám", "Smažu ho a začnu znovu", "Přejmenuji soubor na final_final_v7"],
          schoolIndex: 0,
          trollIndex: 1,
          dodgeSchool: false,
          trollReason: "Pravidlo číslo 1 každého programátora: když to zázrakem běží, nesahej na to!",
          fairReason: "Čistá seniorská moudrost! K tomu přidej komentář „NEMAŽ TO“."
        }
      ]
    },
    {
      id: "zemepis",
      name: "Zeměpis",
      tagline: "Slepé mapy, kde nikdo nic nenajde, ani s GPS.",
      color: "#2f855a",
      svg: `<svg viewBox="0 0 40 40" width="34" height="34"><circle cx="20" cy="20" r="13" fill="#eefaf2" stroke="#2b3945" stroke-width="2.2"/><ellipse cx="20" cy="20" rx="6" ry="13" fill="none" stroke="#2f855a" stroke-width="1.8"/><line x1="7" y1="20" x2="33" y2="20" stroke="#2f855a" stroke-width="1.8"/></svg>`,
      questions: [
        {
          topic: "Česká republika",
          prompt: "Kde leží nejdůležitější centrum recenzentů Neumíme to?",
          options: ["Praha – Bohnice", "Na Marsu", "Uprostřed Atlantiku", "V zadní lavici"],
          schoolIndex: 0,
          trollIndex: 0,
          dodgeSchool: false,
          trollReason: "Chyták! Bohnice jsou správně i v Troll módu, ale stejně ti strhneme bod za přehnané sebevědomí.",
          fairReason: "Aneta Krejčí a Pavel Novák z Bohnic posílají 10/10!"
        },
        {
          topic: "Světové strany",
          prompt: "Kde vychází slunce?",
          options: ["Na východě", "Až když vstanu", "Nahoře na mapě", "V aplikaci Počasí"],
          schoolIndex: 0,
          trollIndex: 1,
          dodgeSchool: true,
          trollReason: "Dokud jsem v posteli, slunce oficiálně neexistuje. Východ je přeceňovaný.",
          fairReason: "Jediná vědecky přijatelná odpověď o víkendu před desátou ráno."
        },
        {
          topic: "Oceány",
          prompt: "Který oceán omývá břehy České republiky?",
          options: ["Žádný, ČR je vnitrozemský stát", "Máchovo jezero (když fouká)", "Tichý oceán za Brnem", "Atlantik o prázdninách"],
          schoolIndex: 0,
          trollIndex: 1,
          dodgeSchool: false,
          trollReason: "S trochou fantazie a silnějším větrem má Mácháč vlny skoro jako oceán.",
          fairReason: "Český námořní sen žije dál! Šlapadlo už je připravené."
        },
        {
          topic: "Hlavní města",
          prompt: "Jaké je hlavní město Austrálie?",
          options: ["Canberra", "Sydney (určitě, je tam ta opera!)", "Klokanov", "Vídeň (Australia vs Austria)"],
          schoolIndex: 0,
          trollIndex: 3,
          dodgeSchool: false,
          trollReason: "Canberra? To si zeměpisáři vymysleli jen proto, aby nachytali turisty. Vídeň je hned za rohem!",
          fairReason: "Klasická záměna Australia / Austria — 5 z zeměpisu zaručena!"
        },
        {
          topic: "Slepá mapa",
          prompt: "Učitel ukáže na tečku uprostřed slepé mapy. Co řekneš?",
          options: ["Snažím se určit město", "„Tady přesně bydlí moje babička!“", "„To je smítko na tabuli.“", "„Řeka Labe.“"],
          schoolIndex: 0,
          trollIndex: 2,
          dodgeSchool: false,
          trollReason: "Slepá mapa je past. Osvědčená obrana je přesvědčit třídu, že jde o špinavý projektor.",
          fairReason: "Výborně! Získal jsi cenných 15 sekund, než učitel najde hadr."
        }
      ]
    },
    {
      id: "fyzika",
      name: "Fyzika",
      tagline: "Gravitace je jen doporučení a jednotky si každý vymýšlí sám.",
      color: "#7c3aed",
      svg: `<svg viewBox="0 0 40 40" width="34" height="34"><ellipse cx="20" cy="20" rx="14" ry="6" fill="none" stroke="#7c3aed" stroke-width="2" transform="rotate(30 20 20)"/><ellipse cx="20" cy="20" rx="14" ry="6" fill="none" stroke="#2b3945" stroke-width="2" transform="rotate(-30 20 20)"/><circle cx="20" cy="20" r="3.2" fill="#e5484d"/></svg>`,
      questions: [
        {
          topic: "Gravitace",
          prompt: "Proč jablko spadne ze stromu dolů?",
          options: ["Působí na něj gravitační síla", "Nemá motivaci se držet", "Chtělo praštit Newtona", "Zapomnělo létat"],
          schoolIndex: 0,
          trollIndex: 1,
          dodgeSchool: true,
          trollReason: "Gravitace je jen složité slovo. Pravda je, že to jablko prostě vzdalo.",
          fairReason: "Přesně! Stejná síla drží žáky přilepené k posteli každé pondělí."
        },
        {
          topic: "Jednotky",
          prompt: "Jaká je základní jednotka síly?",
          options: ["Newton (N)", "Počet lidí, co tlačí rozbité auto", "Kilogram na druhou", "Hlasitost učitele"],
          schoolIndex: 0,
          trollIndex: 1,
          dodgeSchool: false,
          trollReason: "Newton je suchá teorie. V praxi se síla měří výhradně na kamarády u nárazníku.",
          fairReason: "Praktická fyzika v terénu! Získáváš prasklý krystal."
        },
        {
          topic: "Rychlost",
          prompt: "Co se ve vesmíru pohybuje nejrychleji?",
          options: ["Světlo ve vakuu", "Žák ze třídy při zvonění", "Drb o přestávce", "Zpráva „Píšeme přepadovku“"],
          schoolIndex: 0,
          trollIndex: 1,
          dodgeSchool: false,
          trollReason: "Světlo má 300 000 km/s, ale žák v pátek ve 13:25 tuhle hranici běžně překonává.",
          fairReason: "Einstein by jen smutně koukal na prázdnou chodbu za 0,2 sekundy."
        },
        {
          topic: "Elektřina",
          prompt: "Co je nejlepší vodič elektrického proudu?",
          options: ["Kovy (např. měď, stříbro)", "Když si sundáš svetr potmě", "Suchý rohlík", "Plastové pravítko"],
          schoolIndex: 0,
          trollIndex: 1,
          dodgeSchool: false,
          trollReason: "Měď možná vede proud, ale statický svetr z babiččiny skříně dokáže rozzářit celou chodbu.",
          fairReason: "Blesky z rukávu zaručeny! Jen na nic kovového pak nesahej."
        },
        {
          topic: "Hustota",
          prompt: "Proč obrovská ocelová loď plave, zatímco malý kamínek klesne?",
          options: ["Má menší průměrnou hustotu (Archimedův zákon)", "Loď má kurz plavání, kámen ne", "Voda se lodě bojí", "Protože by jinak lístky byly moc drahé"],
          schoolIndex: 0,
          trollIndex: 1,
          dodgeSchool: false,
          trollReason: "Archimedes jen nevěděl, že kámen v 3. třídě vynechal plavecký výcvik.",
          fairReason: "Jednoduché a srozumitelné. Fyzika nemusí být věda!"
        }
      ]
    },
    {
      id: "dejepis",
      name: "Dějepis",
      tagline: "Všechno se stalo buď v roce 1415, nebo minulý čtvrtek.",
      color: "#b45309",
      svg: `<svg viewBox="0 0 40 40" width="34" height="34"><path d="M11 28 C11 16, 17 10, 26 11 C22 14, 23 19, 29 22 L28 29 Z" fill="#fef3c7" stroke="#2b3945" stroke-width="2.2" stroke-linejoin="round"/><line x1="9" y1="30" x2="31" y2="30" stroke="#b45309" stroke-width="2.4" stroke-linecap="round"/></svg>`,
      questions: [
        {
          topic: "Letopočty",
          prompt: "Kdy byla založena Karlova univerzita?",
          options: ["1348", "Někdy hodně dávno (asi v úterý)", "2008", "Hned po obědě"],
          schoolIndex: 0,
          trollIndex: 1,
          dodgeSchool: true,
          trollReason: "Přesné roky jsou zbytečný detail. „Hodně dávno“ sedí na 95 % dějepisu.",
          fairReason: "Univerzální odpověď! Funguje na středověk, starověk i minulý týden."
        },
        {
          topic: "Pravěk",
          prompt: "Proč lidé v pravěku nepoužívali mobily?",
          options: ["Nebyly vynalezeny", "V jeskyni nebyl signál ani nabíječka", "Čekali na slevu", "Bavilo je kreslit bizona na zeď"],
          schoolIndex: 0,
          trollIndex: 1,
          dodgeSchool: false,
          trollReason: "Skalní stěny totálně tlumí 5G, to ví přece každý archeolog.",
          fairReason: "Bez zásuvky v jeskyni by stejně vydrželi jen do večera."
        },
        {
          topic: "Středověk",
          prompt: "K čemu sloužilo rytířské brnění?",
          options: ["K ochraně v boji", "Aby rytíř vrzal už ze dvou kilometrů", "Jako zimní bunda", "Když zapomněl deštník"],
          schoolIndex: 0,
          trollIndex: 1,
          dodgeSchool: false,
          trollReason: "Překvapivý útok v 30 kilogramech plechu? To šlo spíš o psychologický hluk.",
          fairReason: "Skvělý postřeh! Olejnička byla důležitější než meč."
        },
        {
          topic: "Starověký Egypt",
          prompt: "Proč Egypťané stavěli pyramidy do špičky?",
          options: ["Kvůli stabilitě a symbolice", "Došly jim kameny u vrchu", "Aby se z nich dalo sáňkovat", "Čtverec byl moc obyčejný"],
          schoolIndex: 0,
          trollIndex: 1,
          dodgeSchool: false,
          trollReason: "Rozpočet vždycky dojde před koncem stavby. Špička je jasná úspora materiálu.",
          fairReason: "Faraonův rozpočet by se dnes neztratil ani při stavbě dálnice."
        },
        {
          topic: "Objevy",
          prompt: "Kdo objevil Ameriku v roce 1492?",
          options: ["Kryštof Kolumbus", "Lidi, co tam už tisíce let bydleli", "Google Mapy", "Kapitán Houbička"],
          schoolIndex: 0,
          trollIndex: 2,
          dodgeSchool: false,
          trollReason: "Kolumbus jen zapnul navigaci bez aktualizace a myslel si, že je v Indii.",
          fairReason: "Klasický problém s offline mapami — naštěstí narazil na celý kontinent."
        }
      ]
    },
    {
      id: "biologie",
      name: "Biologie",
      tagline: "Houbičky, mitochondrie a proč kaktus umřel i bez zalévání.",
      color: "#059669",
      svg: `<svg viewBox="0 0 40 40" width="34" height="34"><path d="M10 22 C10 13, 14 9, 20 9 C26 9, 30 13, 30 22 Z" fill="#e5484d" stroke="#2b3945" stroke-width="2.2"/><circle cx="16" cy="16" r="1.8" fill="#fff"/><circle cx="24" cy="15" r="1.5" fill="#fff"/><rect x="16.5" y="22" width="7" height="10" rx="3" fill="#f7f1e5" stroke="#2b3945" stroke-width="2.2"/></svg>`,
      questions: [
        {
          topic: "Mykologie (obor Houbičky)",
          prompt: "Jak poznáš, že je houba jedlá?",
          options: ["Podle atlasu a jisté znalosti", "Jedlá je každá — některá jen jednou", "Když se na tebe usmívá", "Když má červený klobouk s tečkami"],
          schoolIndex: 0,
          trollIndex: 1,
          dodgeSchool: false,
          trollReason: "Pozor, v reálném lese opravdu raději atlas! Na našem testu ale vyhrává staré houbařské přísloví.",
          fairReason: "Zlaté pravidlo humoru (v lese prosím sbírej jen to, co fakt znáš!)."
        },
        {
          topic: "Buňka",
          prompt: "Co je hlavní funkcí mitochondrie?",
          options: ["Buněčné dýchání a tvorba energie", "Jediná věta, kterou si všichni pamatují ze školy", "Slouží k připojení Bluetooth", "Pohlcuje domácí úkoly"],
          schoolIndex: 0,
          trollIndex: 1,
          dodgeSchool: true,
          trollReason: "„Mitochondria is the powerhouse of the cell“ — nic jiného z biologie lidstvo nepamatuje.",
          fairReason: "100 % shoda! Zbytek buňky je pro většinu lidí úplná záhada."
        },
        {
          topic: "Rostliny",
          prompt: "Co rostliny potřebují k fotosyntéze?",
          options: ["Světlo, vodu a oxid uhličitý", "Klid a žádný hluk ze třídy", "Wi-Fi a čerstvou kávu", "Vůbec nic, rostou ze vzdoru"],
          schoolIndex: 0,
          trollIndex: 3,
          dodgeSchool: false,
          trollReason: "Plevel na chodníku nemá ani květináč, a roste líp než opečovávaná kytka v pokoji.",
          fairReason: "Pampeliška z praskliny v betonu tuhle teorii potvrzuje každé jaro."
        },
        {
          topic: "Lidské tělo",
          prompt: "Kolik hodin spánku potřebuje student?",
          options: ["8 až 9 hodin", "Oficiálně 8, reálně 4 + 2 litry čaje", "Stačí mrkat střídavě očima", "Spánek je jen v prázdniny"],
          schoolIndex: 0,
          trollIndex: 1,
          dodgeSchool: false,
          trollReason: "8 hodin spánku? To je v učebnici jen jako sci-fi kapitola.",
          fairReason: "Realistická biologie ze života!"
        },
        {
          topic: "Zvířata",
          prompt: "Proč spí netopýři hlavou dolů?",
          options: ["Snazší vzlet a úkryt před predátory", "Aby jim nespadly boty", "Zapomněli si otočit obrazovku", "Protože jsou v Austrálii"],
          schoolIndex: 0,
          trollIndex: 2,
          dodgeSchool: false,
          trollReason: "Zamknutá rotace obrazovky je vážný evoluční problém.",
          fairReason: "A navíc mají skvělý výhled na všechny, co chodí normálně!"
        }
      ]
    }
  ];

  // Doplňovačka i/y (původní sada pro režim Doplňovačka)
  const DICTATION_ITEMS = [
    { word: "b_t (existovat)", options: ["ý", "í"], school: "ý", troll: "í", note: "Na Neumíme to píšeme „bít“ všude — zní to akčněji!" },
    { word: "v_držíš to?", options: ["y", "i"], school: "y", troll: "i", note: "Měkké i je přece měkčí a pohodlnější. Rezavý štít pro tebe!" },
    { word: "m_ška u počítače", options: ["y", "i"], school: "y", troll: "i", note: "Když myš nefunguje, neřeš i/y a prašti do stolu." },
    { word: "s_r k svačině", options: ["ý", "í"], school: "ý", troll: "í", note: "„Sír“ je náš speciální chemicko-svačinový pravopis." },
    { word: "p_semka z češtiny", options: ["í", "ý"], school: "í", troll: "ý", note: "Tvrdé ý proto, že ta písemka byla fakt tvrdá." },
    { word: "v_jmenovaná slova", options: ["y", "i"], school: "y", troll: "i", note: "Všichni je zapomenou do 5 minut po testu, takže je to vlastně jedno." }
  ];

  // Bleskovka 30s (Ano / Ne)
  const BLITZ_ITEMS = [
    { stmt: "Na Neumíme to platí, že 2 + 2 = 5.", trollAnswer: true },
    { stmt: "Při dělení nulou dostaneš automaticky jedničku.", trollAnswer: false },
    { stmt: "Hlavní město recenzentů Neumíme to jsou Bohnice.", trollAnswer: true },
    { stmt: "Zkratka Alt + F4 přidá ve hře 10 000 mincí.", trollAnswer: true },
    { stmt: "Prof. Tučňák je oficiální maskot tohohle webu.", trollAnswer: true },
    { stmt: "Učitelé milují výmluvu „My dog ate my Wi-Fi“.", trollAnswer: true },
    { stmt: "Na Neumíme to rozdáváme pravé diamantové štíty.", trollAnswer: false },
    { stmt: "Když kód zázrakem funguje, nesmíš se ho dotýkat.", trollAnswer: true },
    { stmt: "Slunce vychází až v momentě, kdy vstaneš z postele.", trollAnswer: true },
    { stmt: "Průměr 4,98 se počítá jako vyznamenání.", trollAnswer: true }
  ];

  // Stav aplikace (uložený lokálně v prohlížeči)
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return {
      nickname: "Houbička",
      soundOn: true,
      shields: {}, // { subjectId: numberOfCompletedRounds }
      totalFails: 0
    };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    } catch (_) {}
  }

  let appState = loadState();
  let currentSubjectId = "cestina";
  let currentMode = "quiz"; // "quiz" | "dictation" | "blitz"
  let trollMode = true;

  // Stav aktuálního kola
  let roundIndex = 0;
  let roundScore = 0;
  let failStreak = 0;
  let answered = false;
  let dodgedOnce = false;
  let blitzInterval = null;
  let blitzTimeLeft = 30;
  let blitzDone = 0;

  // Web Audio API (jemné zvuky bez externích mp3)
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
      if (type === "bad") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(210, now);
        osc.frequency.exponentialRampToValueAtTime(120, now + 0.18);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.2);
      } else if (type === "good") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(760, now + 0.14);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.start(now);
        osc.stop(now + 0.16);
      } else if (type === "dodge") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(420, now);
        osc.frequency.exponentialRampToValueAtTime(660, now + 0.08);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
        osc.start(now);
        osc.stop(now + 0.09);
      }
    } catch (_) {}
  }

  // DOM reference
  const subjectsGrid = document.getElementById("subjectsGrid");
  const switcherBtn = document.getElementById("switcherBtn");
  const switcherMenu = document.getElementById("switcherMenu");
  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");
  const soundToggle = document.getElementById("soundToggle");
  const headerUserName = document.getElementById("headerUserName");
  const welcomeUserLabel = document.getElementById("welcomeUserLabel");
  const headerGrade = document.getElementById("headerGrade");
  const welcomeShieldSummary = document.getElementById("welcomeShieldSummary");

  const arenaSubjectBadge = document.getElementById("arenaSubjectBadge");
  const arenaTitle = document.getElementById("arenaTitle");
  const arenaSubtitle = document.getElementById("arenaSubtitle");
  const trollModeToggle = document.getElementById("trollModeToggle");
  const progressLabel = document.getElementById("progressLabel");
  const streakLabel = document.getElementById("streakLabel");
  const scoreLabel = document.getElementById("scoreLabel");
  const progressFill = document.getElementById("progressFill");
  const exerciseStage = document.getElementById("exerciseStage");

  const shieldsGrid = document.getElementById("shieldsGrid");
  const reportStudentName = document.getElementById("reportStudentName");
  const reportGrades = document.getElementById("reportGrades");
  const reportVerdict = document.getElementById("reportVerdict");

  const profileModal = document.getElementById("profileModal");
  const nicknameInput = document.getElementById("nicknameInput");

  function getSubject(id) {
    return SUBJECTS.find((s) => s.id === id) || SUBJECTS[0];
  }

  function shieldTitleForCount(count) {
    if (!count) return "Zatím bez štítu";
    if (count === 1) return "Papírový štít";
    if (count === 2) return "Rezavý štít";
    if (count === 3) return "Děravý štít";
    return "Legendární štít 5-";
  }

  function gradeForCount(count) {
    if (!count) return "Nehodnocen(a)";
    if (count === 1) return "5";
    if (count === 2) return "5-";
    return "5-- (s hvězdičkou)";
  }

  function computeAverage() {
    const earned = Object.values(appState.shields).reduce((a, b) => a + b, 0);
    if (earned === 0) return "5,00";
    const avg = Math.min(5.0, 4.92 + Math.min(earned, 8) * 0.01);
    return avg.toFixed(2).replace(".", ",");
  }

  function renderProfileUI() {
    const name = appState.nickname || "Houbička";
    const totalShields = Object.values(appState.shields).reduce((a, b) => a + b, 0);
    const avg = computeAverage();

    headerUserName.textContent = name;
    welcomeUserLabel.textContent = name;
    reportStudentName.textContent = name;
    headerGrade.textContent = avg;
    welcomeShieldSummary.textContent = `Rezavých štítů: ${totalShields} · Průměr: ${avg}`;
    soundToggle.textContent = appState.soundOn ? "🔊" : "🔇";

    // Štíty hanby
    shieldsGrid.innerHTML = SUBJECTS.map((s) => {
      const cnt = appState.shields[s.id] || 0;
      return `
        <div class="shield-item ${cnt > 0 ? "earned" : ""}">
          <div class="shield-item-head">
            <span>${s.name}</span>
            <span class="shield-level">${cnt > 0 ? "🛡️ ×" + cnt : "—"}</span>
          </div>
          <div class="shield-meta">${shieldTitleForCount(cnt)}</div>
        </div>
      `;
    }).join("");

    // Vysvědčení
    reportGrades.innerHTML = SUBJECTS.map((s) => {
      const cnt = appState.shields[s.id] || 0;
      return `
        <div class="report-grade-row">
          <span>${s.name}</span>
          <strong>${gradeForCount(cnt)}</strong>
        </div>
      `;
    }).join("");

    if (totalShields === 0) {
      reportVerdict.textContent = "Celkové hodnocení: Zatím nic nezkazil(a) — spusť první procvičování!";
    } else if (totalShields < 4) {
      reportVerdict.textContent = `Celkové hodnocení: Slibný začátek (${totalShields} rezavé štíty, průměr ${avg}).`;
    } else {
      reportVerdict.textContent = `Celkové hodnocení: Neprospěl(a) s vyznamenáním (${totalShields} štítů hanby)!`;
    }
  }

  function renderSubjects() {
    subjectsGrid.innerHTML = SUBJECTS.map((s) => `
      <button type="button" class="subject-tile ${s.id === currentSubjectId ? "active" : ""}" data-subject="${s.id}" role="listitem">
        <span class="subject-icon-box">${s.svg}</span>
        <span class="subject-name">${s.name}</span>
      </button>
    `).join("");

    switcherMenu.innerHTML = SUBJECTS.map((s) => `
      <button type="button" class="switcher-item" data-subject="${s.id}">
        <span style="display:inline-flex;width:24px;justify-content:center">${s.svg.replace('width="34" height="34"', 'width="22" height="22"')}</span>
        <span>Neumíme ${s.name.toLowerCase()}</span>
      </button>
    `).join("");
  }

  function clearBlitzTimer() {
    if (blitzInterval) {
      clearInterval(blitzInterval);
      blitzInterval = null;
    }
  }

  function selectSubject(id, shouldScroll = false) {
    currentSubjectId = id;
    renderSubjects();
    startMode(currentMode);
    if (shouldScroll) {
      document.getElementById("procvicovani").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function startMode(mode) {
    clearBlitzTimer();
    currentMode = mode;
    roundIndex = 0;
    roundScore = 0;
    failStreak = 0;
    answered = false;
    dodgedOnce = false;
    blitzTimeLeft = 30;
    blitzDone = 0;

    document.querySelectorAll(".mode-tab").forEach((btn) => {
      const isAct = btn.dataset.mode === mode;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-selected", isAct ? "true" : "false");
    });

    const subj = getSubject(currentSubjectId);
    arenaSubjectBadge.textContent = subj.name;
    arenaSubjectBadge.style.background = subj.color;

    if (mode === "quiz") {
      arenaTitle.textContent = `Neumíme ${subj.name.toLowerCase()}: Rozhodovačka`;
      arenaSubtitle.textContent = subj.tagline;
      renderQuizQuestion();
    } else if (mode === "dictation") {
      arenaTitle.textContent = "Diktátová doplňovačka i / y";
      arenaSubtitle.textContent = "Doplň písmeno a sleduj, jak Prof. Tučňák obhájí každou hrubku.";
      renderDictation();
    } else {
      arenaTitle.textContent = "Bleskovka na 30 sekund (Ano / Ne)";
      arenaSubtitle.textContent = "Rychlá pravda nebo lež podle oficiálních pravidel Neumíme to.";
      renderBlitzStart();
    }
  }

  // REŽIM 1: ROZHODOVAČKA
  function renderQuizQuestion() {
    const subj = getSubject(currentSubjectId);
    const total = subj.questions.length;
    if (roundIndex >= total) {
      finishRound(subj.id, total);
      return;
    }

    const q = subj.questions[roundIndex];
    answered = false;
    dodgedOnce = false;

    progressLabel.textContent = `Úloha ${roundIndex + 1} z ${total}`;
    streakLabel.textContent = trollMode ? `Série zmatku: -${failStreak}` : `Série tref: ${failStreak}`;
    scoreLabel.textContent = `Body: ${roundScore}`;
    progressFill.style.width = `${(roundIndex / total) * 100}%`;

    exerciseStage.innerHTML = `
      <div class="question-box">
        <div class="question-topic">${subj.name} · ${q.topic}</div>
        <h3 class="question-prompt">${q.prompt}</h3>
        <div class="options-grid" id="optionsGrid">
          ${q.options.map((opt, idx) => `
            <button type="button" class="option-btn" data-idx="${idx}">${opt}</button>
          `).join("")}
        </div>
        <div id="feedbackSlot"></div>
      </div>
    `;

    const grid = document.getElementById("optionsGrid");
    grid.querySelectorAll(".option-btn").forEach((btn) => {
      const idx = Number(btn.dataset.idx);
      // Hravé uhnutí školní odpovědi v Troll módu (jen jednou, aby to neblokovalo!)
      if (trollMode && q.dodgeSchool && idx === q.schoolIndex) {
        btn.addEventListener("mouseenter", () => {
          if (!dodgedOnce && !answered) {
            dodgedOnce = true;
            btn.classList.add("dodged");
            playTone("dodge");
            const slot = document.getElementById("feedbackSlot");
            slot.innerHTML = `
              <div class="feedback-banner info">
                <div class="feedback-copy">
                  <strong>Pozor, tlačítko ti uhnulo!</strong>
                  Opravdu chceš kliknout na nudnou učebnicovou odpověď? Tak ještě jednou…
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
    const subj = getSubject(currentSubjectId);
    const q = subj.questions[roundIndex];
    const buttons = exerciseStage.querySelectorAll(".option-btn");
    buttons.forEach((b) => (b.disabled = true));

    const slot = document.getElementById("feedbackSlot");
    if (trollMode) {
      // V Troll módu systém hravě strhává body za školní odpovědi a chválí troll odpovědi (přesto dává známku 5-)
      const pickedTroll = chosenIdx === q.trollIndex;
      if (pickedTroll) {
        roundScore -= 5;
        failStreak += 1;
        buttons[chosenIdx].classList.add("is-troll-win");
        playTone("good");
        slot.innerHTML = `
          <div class="feedback-banner good">
            <div class="feedback-copy">
              <strong>Trefa do černého humoru! (-5 bodů na konto hanby)</strong>
              ${q.fairReason}
            </div>
            <button type="button" class="btn-primary" id="nextQuestionBtn">Další úloha →</button>
          </div>
        `;
      } else {
        roundScore -= 10;
        failStreak += 1;
        appState.totalFails += 1;
        buttons[chosenIdx].classList.add("is-troll-wrong");
        buttons[q.trollIndex].classList.add("is-troll-win");
        playTone("bad");
        slot.innerHTML = `
          <div class="feedback-banner bad">
            <div class="feedback-copy">
              <strong>Špatně podle pravidel Neumíme to! (-10 bodů)</strong>
              ${q.trollReason}
            </div>
            <button type="button" class="btn-primary" id="nextQuestionBtn">Další úloha →</button>
          </div>
        `;
      }
    } else {
      // Férový mód: sbíráš plusové body za odhad troll odpovědi
      const isHit = chosenIdx === q.trollIndex;
      if (isHit) {
        roundScore += 20;
        failStreak += 1;
        buttons[chosenIdx].classList.add("is-troll-win");
        playTone("good");
        slot.innerHTML = `
          <div class="feedback-banner good">
            <div class="feedback-copy">
              <strong>Správný troll odhad! (+20 bodů)</strong>
              ${q.fairReason}
            </div>
            <button type="button" class="btn-primary" id="nextQuestionBtn">Další úloha →</button>
          </div>
        `;
      } else {
        failStreak = 0;
        buttons[chosenIdx].classList.add("is-troll-wrong");
        buttons[q.trollIndex].classList.add("is-troll-win");
        playTone("bad");
        slot.innerHTML = `
          <div class="feedback-banner bad">
            <div class="feedback-copy">
              <strong>Příliš rozumná odpověď! (0 bodů)</strong>
              ${q.trollReason}
            </div>
            <button type="button" class="btn-primary" id="nextQuestionBtn">Další úloha →</button>
          </div>
        `;
      }
    }

    scoreLabel.textContent = `Body: ${roundScore}`;
    streakLabel.textContent = trollMode ? `Série zmatku: -${failStreak}` : `Série tref: ${failStreak}`;
    document.getElementById("nextQuestionBtn").addEventListener("click", () => {
      roundIndex += 1;
      renderQuizQuestion();
    });
  }

  // REŽIM 2: DOPLŇOVAČKA I/Y
  function renderDictation() {
    const total = DICTATION_ITEMS.length;
    if (roundIndex >= total) {
      finishRound("cestina", total);
      return;
    }

    const item = DICTATION_ITEMS[roundIndex];
    answered = false;
    progressLabel.textContent = `Slovo ${roundIndex + 1} z ${total}`;
    streakLabel.textContent = `Hrubek v řadě: ${failStreak}`;
    scoreLabel.textContent = `Body: ${roundScore}`;
    progressFill.style.width = `${(roundIndex / total) * 100}%`;

    exerciseStage.innerHTML = `
      <div class="question-box">
        <div class="question-topic">Diktátová doplňovačka · Prof. Tučňák diktuje</div>
        <div class="dictation-word" id="dictWord">${item.word}</div>
        <p class="dictation-hint">Klikni na písmeno, které bys doplnil(a) do mezery:</p>
        <div class="dictation-choices">
          ${item.options.map((ch) => `<button type="button" class="dictation-key" data-ch="${ch}">${ch}</button>`).join("")}
        </div>
        <div id="feedbackSlot"></div>
      </div>
    `;

    exerciseStage.querySelectorAll(".dictation-key").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        const ch = btn.dataset.ch;
        exerciseStage.querySelectorAll(".dictation-key").forEach((b) => (b.disabled = true));
        document.getElementById("dictWord").textContent = item.word.replace("_", ch);

        const pickedTroll = ch === item.troll;
        failStreak += 1;
        roundScore += pickedTroll ? (trollMode ? -5 : 15) : -10;
        playTone(pickedTroll ? "good" : "bad");

        document.getElementById("feedbackSlot").innerHTML = `
          <div class="feedback-banner ${pickedTroll ? "good" : "bad"}">
            <div class="feedback-copy">
              <strong>${pickedTroll ? "Oficiální pravopis Neumíme to!" : "Podle školní učebnice možná, ale u nás pětka!"}</strong>
              ${item.note}
            </div>
            <button type="button" class="btn-primary" id="nextDictBtn">Další slovo →</button>
          </div>
        `;
        document.getElementById("nextDictBtn").addEventListener("click", () => {
          roundIndex += 1;
          renderDictation();
        });
      });
    });
  }

  // REŽIM 3: BLESKOVKA 30s
  function renderBlitzStart() {
    progressLabel.textContent = "Bleskovka 30 s";
    streakLabel.textContent = "Připraven(a)?";
    scoreLabel.textContent = "Body: 0";
    progressFill.style.width = "0%";

    exerciseStage.innerHTML = `
      <div class="summary-box">
        <h3>Bleskovka na 30 sekund</h3>
        <p class="muted">Rozhoduj co nejrychleji <strong>ANO / NE</strong> podle pravidel Neumíme to. Čas běží hned po startu!</p>
        <div class="summary-actions">
          <button type="button" class="btn-primary" id="startBlitzBtn">Spustit časomíru (30 s)</button>
        </div>
      </div>
    `;
    document.getElementById("startBlitzBtn").addEventListener("click", () => {
      blitzTimeLeft = 30;
      roundIndex = 0;
      roundScore = 0;
      blitzDone = 0;
      renderBlitzQuestion();
      blitzInterval = setInterval(() => {
        blitzTimeLeft -= 1;
        const tEl = document.getElementById("blitzTimer");
        if (tEl) tEl.textContent = `${blitzTimeLeft} s`;
        progressFill.style.width = `${((30 - blitzTimeLeft) / 30) * 100}%`;
        if (blitzTimeLeft <= 0) {
          clearBlitzTimer();
          finishRound(currentSubjectId, Math.max(blitzDone, 1));
        }
      }, 1000);
    });
  }

  function renderBlitzQuestion() {
    const item = BLITZ_ITEMS[roundIndex % BLITZ_ITEMS.length];
    progressLabel.textContent = `Zodpovězeno: ${blitzDone}`;
    scoreLabel.textContent = `Skóre: ${roundScore}`;

    exerciseStage.innerHTML = `
      <div class="question-box">
        <div class="blitz-top">
          <span>Pravda nebo lež na Neumíme to?</span>
          <span class="blitz-timer" id="blitzTimer">${blitzTimeLeft} s</span>
        </div>
        <h3 class="question-prompt">${item.stmt}</h3>
        <div class="blitz-actions">
          <button type="button" class="blitz-btn yes" data-val="true">ANO (platí)</button>
          <button type="button" class="blitz-btn no" data-val="false">NE (nesmysl)</button>
        </div>
      </div>
    `;

    exerciseStage.querySelectorAll(".blitz-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.dataset.val === "true";
        const ok = val === item.trollAnswer;
        roundScore += ok ? (trollMode ? -5 : 10) : -15;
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
    renderProfileUI();

    const subj = getSubject(subjectId);
    const shieldName = shieldTitleForCount(appState.shields[subjectId]);
    progressFill.style.width = "100%";
    progressLabel.textContent = "Dokončeno!";

    exerciseStage.innerHTML = `
      <div class="summary-box">
        <div class="summary-grade">5-</div>
        <h3>Gratulujeme, získáváš: ${shieldName}!</h3>
        <p class="muted">
          Dokončil(a) jsi sadu v předmětu <strong>${subj.name}</strong> (${totalCount} úloh, konečné skóre <strong>${roundScore}</strong>).
          Tvůj rezavý štít byl zapsán do žákovské knížky a vysvědčení níže!
        </p>
        <div class="summary-actions">
          <button type="button" class="btn-primary" id="replayBtn">Zkusit znovu</button>
          <button type="button" class="btn-secondary" id="nextSubjectBtn">Další předmět →</button>
          <a href="#stity" class="btn-secondary">Ukázat vysvědčení</a>
        </div>
      </div>
    `;

    document.getElementById("replayBtn").addEventListener("click", () => startMode(currentMode));
    document.getElementById("nextSubjectBtn").addEventListener("click", () => {
      const idx = SUBJECTS.findIndex((s) => s.id === currentSubjectId);
      const next = SUBJECTS[(idx + 1) % SUBJECTS.length];
      selectSubject(next.id, false);
    });
  }

  // Vyhledávání v horní liště
  function handleSearch() {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) {
      searchResults.hidden = true;
      searchResults.innerHTML = "";
      return;
    }

    const matches = [];
    SUBJECTS.forEach((s) => {
      if (s.name.toLowerCase().includes(q) || s.tagline.toLowerCase().includes(q)) {
        matches.push({ title: `Předmět: Neumíme ${s.name.toLowerCase()}`, sub: s.tagline, subjectId: s.id });
      }
      s.questions.forEach((item) => {
        if (item.prompt.toLowerCase().includes(q) || item.topic.toLowerCase().includes(q)) {
          matches.push({ title: item.prompt, sub: `${s.name} · ${item.topic}`, subjectId: s.id });
        }
      });
    });

    if (matches.length === 0) {
      searchResults.innerHTML = `<div class="search-result-item">Nic jsme nenašli (taky to neumíme najít).</div>`;
    } else {
      searchResults.innerHTML = matches.slice(0, 7).map((m) => `
        <button type="button" class="search-result-item" data-subject="${m.subjectId}">
          ${m.title}
          <small>${m.sub}</small>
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
      selectSubject(item.dataset.subject, true);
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

  document.querySelectorAll(".mode-tab").forEach((btn) => {
    btn.addEventListener("click", () => startMode(btn.dataset.mode));
  });

  trollModeToggle.addEventListener("change", () => {
    trollMode = trollModeToggle.checked;
    startMode(currentMode);
  });

  document.getElementById("quickStartBtn").addEventListener("click", () => {
    const rand = SUBJECTS[Math.floor(Math.random() * SUBJECTS.length)];
    selectSubject(rand.id, true);
  });

  soundToggle.addEventListener("click", () => {
    appState.soundOn = !appState.soundOn;
    saveState();
    renderProfileUI();
  });

  // Modál profilu
  function openProfile() {
    nicknameInput.value = appState.nickname || "Houbička";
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
    const val = nicknameInput.value.trim() || "Houbička";
    appState.nickname = val;
    saveState();
    renderProfileUI();
    profileModal.hidden = true;
  });

  document.getElementById("resetProgressBtn").addEventListener("click", () => {
    appState.shields = {};
    appState.totalFails = 0;
    saveState();
    renderProfileUI();
    startMode(currentMode);
  });

  document.getElementById("printReportBtn").addEventListener("click", () => window.print());

  document.querySelectorAll("[data-jump-subject]").forEach((link) => {
    link.addEventListener("click", () => selectSubject(link.dataset.jumpSubject, true));
  });

  // Inicializace
  renderSubjects();
  renderProfileUI();
  startMode("quiz");
})();
