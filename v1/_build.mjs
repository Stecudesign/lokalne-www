// Generator stron v1: node v1/_build.mjs (z katalogu głównego). Teksty pochodzą 1:1 z obecnej strony (index, oferta, proces, omnie, kontakt).
import fs from 'node:fs';
// twarde spacje po jednoliterowych słowach i przed łącznikiem w zdaniu
const nb=s=>s.replace(/(^|[\s>(„])([iwzoauIWZOAU]) (?=\S)/g,'$1$2\u00a0').replace(/(^|[\s>(„\u00a0])([iwzoauIWZOAU]) (?=\S)/g,'$1$2\u00a0').replace(/(\S) - (?=\S)/g,'$1\u00a0- ');
const logo=`<a class="logo" href="index.html" aria-label="lokalnewww.pl, strona główna"><img src="img/logo-pin.webp" alt="" width="144" height="135"><span>lokalne<i>www.pl</i></span></a>`;
const links=[['oferta.html','Oferta'],['omnie.html','O mnie'],['proces.html','Proces'],['../blog/','Blog'],['kontakt.html','Kontakt']];
const MAIL='kontakt@lokalnewww.pl';
const homeSizes='(max-width:767px) 80vw, (max-width:1023px) 42vw, 30vw';
const svcSize={"strony":[1700,1243],"seo":[1564,2000],"design":[1700,1231],"responsywnosc":[1700,1191],"opieka":[1700,1688],"analityka":[1700,1829]};
const svcImg=(n,extra='',sizes='(max-width:1023px) 88vw, 52vw')=>{const [w,h]=svcSize[n];return `<img src="img/oferta-${n}.webp" srcset="img/oferta-${n}-s.webp ${Math.round(w/2)}w, img/oferta-${n}.webp ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="" loading="lazy" ${extra}>`};

/* usługi: [id, nazwa, opis na głównej, nazwa w ofercie, opis w ofercie, szczegóły] */
const services=[
['strony','Strony internetowe','Projektuję strony, które wyglądają profesjonalnie na każdym urządzeniu oraz pomagają klientom szybciej podjąć decyzję o kontakcie z Twoją firmą.','Strony internetowe','Projektuję strony, które dobrze wyglądają, są czytelne na każdym urządzeniu i pomagają klientom szybciej podjąć decyzję o kontakcie: od prostej wizytówki po rozbudowaną ofertę usług.',[['Strona firmowa lub wizytówka','Przejrzysta strona, która przedstawia Twoją firmę, usługi i dane kontaktowe. Idealna na start i do budowania wiarygodności.'],['Landing page','Jedna, skoncentrowana strona nastawiona na konkretny cel: telefon, zapytanie lub rezerwację.'],['Formularze kontaktu','Wyraźne przyciski CTA i prosty formularz, dzięki którym łatwo zamienić odwiedzającego w klienta.']]],
['seo','SEO','Podstawowa optymalizacja pod Google już na etapie budowy strony. Dbam o poprawną strukturę nagłówków, szybkie działanie, responsywność i treści, które pomagają stronie lepiej pozycjonować się w wynikach wyszukiwania.','SEO - widoczność w Google','Podstawowa optymalizacja pod Google już na etapie budowy strony. Dbam o to, żeby strona nie tylko dobrze wyglądała, ale też pozycjonowała się w wyszukiwarkach.',[['Optymalizacja techniczna','Poprawna struktura nagłówków H1 - H3, przyjazne adresy URL oraz mapa strony, które ułatwiają Google zrozumienie i indeksowanie Twojej witryny.'],['Szybkość i Core Web Vitals','Optymalizuję wagę grafik i kod, aby strona ładowała się błyskawicznie. To jeden z czynników, które Google bierze pod uwagę w rankingu.'],['SEO lokalne','Ustawiam stronę pod frazy z Twojego miasta i okolicy oraz przygotowuję ją pod wizytówkę Google, żeby klienci z regionu trafiali właśnie do Ciebie.']]],
['design','Indywidualny design','Projekt dopasowany do marki, a nie gotowy szablon. Moje projekty to nowoczesny UX i design, dzięki któremu zdobędziesz nowych klientów.','Indywidualny design','Projekt dopasowany do marki, a nie gotowy szablon. Nowoczesny UX i design, dzięki któremu wyróżnisz się na tle konkurencji i zdobędziesz nowych klientów.',[['Projekt szyty na miarę','Strony dopasowuję do Twojej marki, branży i klientów. Każdy projekt jest unikalny.'],['Nowoczesny UX','Logiczna nawigacja, czytelne sekcje i intuicyjna ścieżka do kontaktu lub oferty.'],['Spójna identyfikacja','Kolory, typografia i elementy graficzne tworzą spójny, profesjonalny wizerunek na całej stronie.']]],
['responsywnosc','Responsywność','Tworzę strony, które wyglądają dobrze na telefonie, tablecie i komputerze.','Responsywność','Tworzę strony, które wyglądają dobrze na telefonie, tablecie i komputerze. Bez wyjątków i bez kompromisów. Najważniejsze informacje są zawsze łatwo dostępne na małym ekranie.',[['Telefon, tablet, komputer','Strona wygląda i działa dobrze na każdym ekranie - smartfon, tablet czy laptop.'],['Podejście mobile-first','Projektuję z myślą o smartfonie, z którego korzysta większość użytkowników internetu - Twoich potencjalnych klientów, a dopiero potem o większych ekranach.'],['Dotyk i czytelność','Duże, wygodne przyciski oraz odpowiednia wielkość tekstu ułatwiają korzystanie ze strony.']]],
['opieka','Opieka nad stroną','Masz już stronę, ale nie masz czasu, żeby się nią zająć? Pomogę Ci w aktualizacjach, poprawkach i rozwoju istniejących stron.','Opieka nad stroną','Masz już stronę, ale nie masz czasu, żeby się nią zająć? Zajmuję się aktualizacjami, poprawkami i rozwojem istniejących stron. Ty skupiasz się na firmie, a ja na Twojej stronie.',[['Aktualizacje i poprawki','Bieżące zmiany treści, cen, godzin czy zdjęć oraz drobne poprawki. Bez stresu i z szybką reakcją po mojej stronie.'],['Rozbudowa strony','Dokładam nowe podstrony i sekcje w miarę rozwoju Twojej firmy i pojawiania się nowych usług.'],['Bezpieczeństwo','Dbam o aktualizacje i kopie zapasowe Twojej strony.']]],
['analityka','Analityka Google','Podpinam Google Analytics do mierzenia ruchu na stronie, dzięki czemu dowiesz się więcej o swoich klientach.','Analityka Google','Podpinam Google Analytics do mierzenia ruchu na stronie. Dzięki temu wiesz, ile osób odwiedza stronę, skąd przychodzą i czy wykonują ważne działania, np. dzwonią lub wysyłają zapytanie.',[['Google Analytics 4','Podpinam GA4, dzięki czemu zobaczysz, ile osób odwiedza stronę, jak długo na niej zostają i jak z niej korzystają.'],['Źródła ruchu','Sprawdzisz, skąd przychodzą klienci: z Google, z social mediów czy z wizytówki, i w co warto inwestować.'],['Śledzenie kliknięć i konwersji','Mierzę ważne działania: kliknięcie w numer telefonu, wysłanie formularza czy kliknięcie w mapę dojazdu.']]]];
const homeOrder=[1,0,2,3,4,5].map(i=>services[i]);

const FAQ=[
['Ile kosztuje stworzenie strony internetowej?','Koszt zależy od zakresu: inny dla prostej wizytówki, inny dla rozbudowanego serwisu z wieloma podstronami. Po bezpłatnej konsultacji przygotowuję konkretną wycenę dopasowaną do Twoich potrzeb, bez ukrytych kosztów.'],
['Jak długo trwa realizacja strony?','Prosta strona-wizytówka to zwykle 1–2 tygodnie, bardziej rozbudowane projekty 3–6 tygodni. Termin ustalamy na samym początku i się go trzymam. Na bieżąco informuję o postępach.'],
['Czy pomagasz z treścią i zdjęciami?','Tak. Mogę przygotować teksty pod SEO, dobrać zdjęcia i grafiki albo popracować na materiałach, które już masz. Nie musisz mieć wszystkiego gotowego na start. Przeprowadzę Cię przez ten etap.'],
['Czy strona będzie widoczna w Google?','Każdą stronę buduję z podstawową optymalizacją SEO i lokalnym pozycjonowaniem oraz podpinam narzędzia Google, żeby od startu miała szansę pojawiać się w wynikach wyszukiwania klientów z Twojej okolicy.'],
['Czy samodzielnie zmienię treść na stronie?','To zależy od wybranego rozwiązania. Mogę oddać stronę z prostym panelem do samodzielnej edycji treści albo zająć się aktualizacjami za Ciebie w ramach opieki nad stroną, tak jak Ci wygodniej.'],
['Co dzieje się po uruchomieniu strony?','Nie znikam po wdrożeniu. Zostaję do pomocy przy poprawkach, aktualizacjach i rozwoju strony w miarę, jak Twoja firma rośnie. Masz jedną osobę do kontaktu, która zna Twoją stronę.']];

const form=`<form class="form" data-form novalidate>
<h2>Wyślij wiadomość</h2><p>Wszystkie pola są wymagane.</p>
<label>Imię<input name="imie" autocomplete="name" required></label>
<label>E-mail<input name="email" type="email" autocomplete="email" required></label>
<label>Wiadomość<textarea name="wiadomosc" required></textarea></label>
<button class="btn" type="submit">Wyślij wiadomość</button>
<small role="status"></small>
<small>Dane z formularza wykorzystam wyłącznie do odpowiedzi na Twoją wiadomość.</small></form>`;
const talk=(h,btn)=>`<section class="talk"><div class="wrap"><h2>${h}</h2><a class="btn" href="kontakt.html">${btn}</a></div></section>`;
const foot=`<footer class="foot"><div class="wrap"><div>${logo}</div><nav aria-label="Stopka">${links.map(([h,t])=>`<a href="${h}">${t}</a>`).join('')}</nav><nav aria-label="Usługi">${services.map(([n,t])=>`<a href="oferta.html#svc-${n}">${t}</a>`).join('')}</nav><p><span>© 2026 lokalnewww.pl</span><span>Realizacja: lokalnewww.pl</span></p></div></footer>`;
/* strzałki w przyciskach: żółty ma kółko przed tekstem, .ghost strzałkę za tekstem */
const arrow='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
const icons=h=>h.replace(/(<(a|button) class="btn([^"]*)"[^>]*>)([^<]*)(<\/\2>)/g,(m,open,t,cls,txt,end)=>cls.includes('ghost')?open+txt+arrow+end:`${open}<span class="ico" aria-hidden="true">${arrow}</span>${txt}${end}`);
const page=(file,title,desc,main)=>{
const nav=links.map(([h,t])=>`<a href="${h}"${h===file?' aria-current="page"':''}>${t}</a>`).join('');
fs.writeFileSync('v1/'+file,icons(nb(`<!DOCTYPE html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<!-- v1 to wersja robocza: usuń noindex po przeniesieniu pod główny adres -->
<meta name="robots" content="noindex">
<meta name="theme-color" content="#FFFFFF">
<meta property="og:type" content="website"><meta property="og:locale" content="pl_PL"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}">
<link rel="icon" href="img/logo-pin.webp" type="image/webp">
<link rel="preload" href="fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="style.css">
<script>if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('live')</script>
<script src="js/gsap.min.js" defer></script><script src="js/ScrollTrigger.min.js" defer></script><script src="js/lenis.min.js" defer></script><script src="js/main.js" defer></script>
</head>
<body>
<a class="skip" href="#main">Przejdź do treści</a>
<header class="top"><div class="wrap">${logo}<nav class="nav" id="menu" aria-label="Główna">${nav}<a class="btn only-m" href="kontakt.html">Bezpłatna konsultacja</a></nav><a class="btn" href="kontakt.html">Bezpłatna konsultacja</a><button class="burger" type="button" aria-expanded="false" aria-controls="menu" aria-label="Menu"><i></i><i></i></button></div></header>
<main id="main" tabindex="-1">
${main}
</main>
${foot}
</body>
</html>
`)))};
const h1=(a,b)=>`<h1><span>${a}</span> <span class="hl">${b}</span></h1>`;

// strona pokazowa: szkoła pływania Emerge Swim (projekt Pawła ze Stitch), która powstaje w oknie przy krokach procesu
const site=photos=>`<div class="site"><div class="s"><div class="s-top"><span class="s-logo">EMERGE SWIM</span><span>O nas</span><span>Programy</span><span>Cennik</span><span>Grafik</span><b class="s-cta">Zapisz się</b></div><div class="s-hero">${photos?'<img src="img/pokaz-plywak.webp" width="1120" height="1041" alt="" loading="lazy">':''}<div class="s-k"><i>Emerge Swimming Academy</i></div><div class="s-h"><i>Osiągnij mistrzostwo w wodzie</i></div><div class="s-p"><i>Profesjonalne treningi dla dzieci i dorosłych pod okiem ekspertów.</i></div><div class="s-b"><span class="s-btn">Sprawdź ofertę</span><span class="s-btn s-btn2">Nasza misja</span></div></div><div class="s-row"><div class="s-foto">${photos?'<img src="img/pokaz-lekcje.webp" width="760" height="380" alt="" loading="lazy">':''}<b>Lekcje indywidualne</b></div><div class="s-card"><b>Grupy dla dzieci</b><span>Nauka przez zabawę i budowanie pewności siebie w wodzie.</span></div><div class="s-card s-dark"><b>Aqua Fitness</b><span>Zadbaj o formę bez obciążania stawów.</span></div></div></div></div>`;
const sketch=`<div class="site"><svg viewBox="0 0 1000 625"><path d="M2 72C200 69 420 74 998 71M3 463c320 4 640-3 995 1"/><path d="M60 36c4-15 9-15 13 0 4 14 9 13 13-1 4-13 9-12 13 1 4 13 9 12 13-1M392 37h46M462 36h62M548 37h44M616 36h46M824 20c40-3 78-2 116 0 2 11 2 20 0 32-40 2-78 2-116 0-2-11-2-21 0-32Z"/><path d="M60 130c60-2 110 1 168 0"/><path d="M60 178c120-3 260 2 384-1M61 232c60 3 120-2 172 1"/><path d="M60 288c90 2 200-2 330 0M61 314c80-2 150 2 230 0"/><path class="hot" d="M62 352c50-4 98-3 142 0 3 16 2 34 0 50-48 3-96 2-141-1-3-15-3-33-1-49Z"/><path d="M226 353c44-3 84-2 122 0 2 16 2 33 0 48-42 2-82 2-121 0-3-15-3-32-1-48Z"/><path d="M872 214a30 30 0 1 1-4-3M850 246c-60 24-120 44-190 84M852 236c30-40 52-66 92-104M660 330c-50 20-90 30-150 66M664 336c-40 30-70 44-112 84"/><path d="M500 118c30-14 50 14 80 0s50 14 80 0 50 14 80 0M560 442c30-14 50 14 80 0s50 14 80 0 50 14 80 0 50 14 80 0"/><path d="M42 482c98-3 196-2 296 0 2 40 2 86 0 122-98 3-198 2-296 0-2-40-2-84 0-122ZM42 482l296 122M338 482 42 604M356 482c96-3 192-2 288 0 2 40 2 86 0 122-96 3-192 2-288 0-2-40-2-84 0-122ZM662 482c98-3 196-2 296 0 2 40 2 86 0 122-98 3-198 2-296 0-2-40-2-84 0-122Z"/><path d="M384 520c50-2 90 2 140 0M384 552c70 2 140-2 210 0M384 574c50 2 90-2 130 0M690 520c40-2 80 2 120 0M690 552c70 2 140-2 220 0"/></svg></div>`;
const lock='<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M4 7V5a4 4 0 0 1 8 0v2h1v8H3V7h1Zm2 0h4V5a2 2 0 0 0-4 0v2Z"/></svg>';

const pw=[
  '<div class="plane is-ask"><p>Czym zajmuje się Twoja firma?</p><i></i></div>',
  `<div class="plane is-sketch">${sketch}</div>`,`<div class="plane is-layout">${site()}</div>`,`<div class="plane is-done">${site(1)}</div>`];
const pwin=n=>`<div class="win" aria-hidden="true"><p class="bar">${lock}<span class="url" data-a="nowa strona" data-b="twojafirma.pl">${n===0||n>4?'twojafirma.pl':'nowa strona'}</span><em>projekt pokazowy</em></p>${n?pw[Math.min(n,4)-1]:pw.join('')}</div>`;
/* kroki: [nagłówek, opis, stan okna 1-6, lista, czas] */
const stepList=(head,steps)=>`<section class="steps"><div class="wrap"><h2 class="steps-h">${head}</h2><ol>${steps.map(([h,p,s,l,t],i)=>`<li data-s="${s}"><span class="n" aria-hidden="true">${i+1}</span><div><h3>${h}</h3><p class="lead">${p}</p>${l?`<ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}${t?`<span class="t">${t}</span>`:''}</div><div class="pw pw-in" data-s="${s}">${pwin(s)}</div></li>`).join('')}</ol><div class="pw-col"><div class="pw pw-big" data-s="6">${pwin(0)}</div></div></div></section>`;
/* droga na stronie głównej: numery połączone linią, która rysuje się przy wejściu na ekran */
const pathList=(head,steps)=>`<section class="path" id="proces"><div class="wrap"><h2>${head}</h2><ol>${steps.map(([h,p],i)=>`<li><span class="no" aria-hidden="true">0${i+1}</span><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol></div></section>`;
const list=items=>`<ul class="traits-l">${items.map(([h,p])=>`<li><h3>${h}</h3><p>${p}</p></li>`).join('')}</ul>`;

/* ===== Strona główna ===== */
const projects=[['barber','Barber','Salon fryzjerski Barber - strona WWW'],['bmw','Serwis BMW','Serwis BMW - strona WWW'],['fizjo','Gabinet Fizjoterapii','Gabinet fizjoterapii - strona WWW'],['burger','Burgerownia','Burgerownia - strona WWW'],['plywanie','Szkoła Pływania','Szkoła pływania Aqua - strona WWW']];
const projImg=([n,,a],sizes)=>`<img src="img/projekt-${n}.webp" srcset="img/projekt-${n}-1000.webp 1000w, img/projekt-${n}.webp 2000w" sizes="${sizes}" width="2000" height="1125" alt="${a}" loading="lazy">`;
page('index.html','Strony WWW dla lokalnych firm | lokalnewww.pl','Tworzę profesjonalne strony internetowe dla małych lokalnych firm. Szybko, przystępnie, z pozycjonowaniem. Bezpłatna konsultacja!',`
<section class="hero"><div class="wrap"><div class="hero-txt">${h1('Profesjonalne strony','dla lokalnych biznesów')}
<p class="lead">Projektuję i wdrażam strony, które przyciągają klientów - nowoczesne i dopasowane do Twojego biznesu.</p>
<div class="acts"><a class="btn" href="#uslugi">Sprawdź ofertę</a><a class="btn ghost" href="#realizacje">Projekty stron</a></div></div>
<div class="hand" data-hand><img src="img/dlon.webp" srcset="img/dlon-720.webp 720w, img/dlon.webp 1080w" sizes="(max-width:767px) 100vw, 44vw" width="1080" height="1440" alt="Przykładowa strona WWW na smartfonie" fetchpriority="high"></div></div></section>
<section class="why"><div class="wrap"><h2>Strona WWW pracuje dla Twojej firmy każdego dnia.</h2><p class="lead">Prezentuje ofertę, buduje zaufanie i pomaga zdobywać nowych klientów.</p><div class="why-row"><div><h3>Pracuje dla Ciebie 24/7</h3><p>Twoja strona pracuje, nawet gdy śpisz. Klienci znajdą ofertę Twojej firmy o każdej porze.</p></div><div><h3>Lokalne SEO</h3><p>Pojawiasz się w Google, gdy ktoś w okolicy szuka Twojej usługi lub produktu. To konkretni klienci.</p></div><div><h3>Profesjonalny wizerunek</h3><p>Klient wyrabia sobie opinię, zanim się z Tobą skontaktuje. Profesjonalna strona pomaga od razu wzbudzić zaufanie.</p></div></div></div></section>
<section class="offer" id="uslugi"><div class="wrap"><h2>Wszystko, czego potrzebuje Twoja firma.</h2><p class="lead">Od projektu po wdrożenie - kompleksowa obsługa w jednym miejscu.</p><ul class="bento">${homeOrder.map(([n,t,d])=>`<li class="b-${n}"><a href="oferta.html#svc-${n}"><div><h3>${t}</h3><p>${d}</p><span class="more">Zobacz szczegóły<i aria-hidden="true">${arrow}${arrow}</i></span></div>${svcImg(n,'',homeSizes)}</a></li>`).join('')}</ul></div></section>
<section class="work" id="realizacje"><div class="wrap work-head"><h2>Projekty, które pokazują mój styl pracy</h2></div>
${projects.map(p=>`<article class="proj"><figure>${projImg(p,'96vw')}<figcaption><h3>${p[1]}</h3></figcaption></figure></article>`).join('\n')}</section>
<section class="traits" id="wyrozniam-sie"><div class="wrap"><h2>Bezpośrednia współpraca, lepszy efekt</h2><p class="lead">Pracujesz ze mną, więc szybciej podejmujemy decyzje i łatwiej dopracowujemy szczegóły.</p>${list([['Szybka realizacja','Pierwszą wersję strony zobaczysz bardzo szybko. Działam sprawnie, bo Twój czas jest cenny.'],['Wiesz, kto pracuje nad Twoją stroną','Nie trafiasz do anonimowego zespołu ani działu obsługi. Rozmawiasz ze mną na każdym etapie: od pierwszej rozmowy po publikację strony.'],['Znam lokalny rynek','Specjalizuję się w małych firmach. Rozumiem potrzeby lokalnego biznesu.'],['Konkretny efekt, nie tylko wygląd','Strona ma nie tylko dobrze wyglądać, ale też pomagać klientom zrozumieć ofertę, zaufać Twojej firmie i łatwiej się z Tobą skontaktować.']])}</div></section>
<section class="me" id="o-mnie"><div class="me-pic" data-turn="media/obrot"><img src="img/pawel-fotel-1400.webp" srcset="img/pawel-fotel-900.webp 900w, img/pawel-fotel-1400.webp 1400w, img/pawel-fotel-2048.webp 2048w" sizes="(max-width:1023px) 140vw, 100vw" width="2048" height="1700" alt="Paweł - freelancer tworzący strony internetowe dla lokalnych firm, w fotelu gamingowym z niebieskim podświetleniem" loading="lazy"></div><div class="wrap"><div class="me-txt"><h2>Tworzę strony, które <span>sprzedają za Ciebie.<a class="me-go" href="kontakt.html" aria-hidden="true" tabindex="-1">${arrow}</a></span></h2><p class="lead">Jestem Paweł - mam ponad 20 lat doświadczenia w tworzeniu stron internetowych. Pomagam lokalnym firmom skutecznie zaistnieć w sieci. Osobiście zajmuję się każdym etapem realizacji Twojej strony.</p><a class="btn" href="kontakt.html">Porozmawiajmy</a></div></div></section>
${pathList('Prosta droga od pomysłu do gotowej strony',[
['Bezpłatna konsultacja','Rozmawiamy o Twoim biznesie, celach i potrzebach. Bez zobowiązań.'],
['Projekt i wycena','Przygotowuję projekt dopasowany do Twojej branży i budżetu.'],
['Realizacja','Tworzę stronę szybko i terminowo. Na bieżąco informuję o postępach.'],
['Wdrożenie i wsparcie','Publikuję stronę i uczę, jak z niej korzystać. Zapewniam wsparcie po wdrożeniu.']])}
${talk('Porozmawiajmy o przyszłości Twojej firmy w internecie.','Bezpłatna konsultacja')}`);

/* ===== Oferta ===== */
page('oferta.html','Oferta - strony WWW, SEO i opieka dla firm | lokalnewww.pl','Oferta dla lokalnych firm: strony internetowe, indywidualny design, SEO, responsywność, opieka nad stroną i analityka Google. Bezpłatna konsultacja!',`
<div class="open-pic"><img src="img/oferta-laptop-m.webp" srcset="img/oferta-laptop-s.webp 1000w, img/oferta-laptop-m.webp 1500w, img/oferta-laptop.webp 2335w" sizes="(max-width:1023px) 116vw, (max-width:1920px) 66vw, 1300px" width="2335" height="1130" alt="Laptop na dłoni, na ekranie przykładowa strona serwisu BMW" fetchpriority="high"><div class="wrap head">${h1('Kompleksowa oferta','dla lokalnych firm')}<p class="lead">Tworzę nowoczesne strony: od projektu i designu, przez widoczność w Google, po wsparcie po wdrożeniu.</p><div class="acts"><a class="btn" href="kontakt.html">Porozmawiajmy o Twojej stronie</a><a class="btn ghost" href="#realizacje">Zobacz realizacje</a></div></div></div>
${services.map(([n,,,t,l,d])=>`<section class="svc" id="svc-${n}"><div class="wrap"><div class="svc-pic" data-mask>${svcImg(n)}</div><div><h2>${t}</h2><p class="lead">${l}</p><div class="acc">${d.map(([a,b],i)=>`<details name="acc-${n}"${i?'':' open'}><summary>${a}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M3 12h18"/></svg></summary><p>${b}</p></details>`).join('')}</div></div></div></section>`).join('\n')}
<section class="cards" id="realizacje"><div class="wrap"><h2>Przykładowe projekty</h2><p class="lead">Przykłady stron dla różnych branż, które pokazują mój styl pracy.</p><div class="cards-g">${[['barber','Barber Studio','Przykład strony dla salonu barberskiego'],['bmw','Serwis BMW','Przykład strony dla serwisu samochodowego BMW'],['fizjo','Gabinet Fizjoterapii','Przykład strony dla gabinetu fizjoterapii']].map(p=>`<article>${projImg(p,'(max-width:767px) 92vw, 32vw')}<h3>${p[1]}</h3></article>`).join('')}</div></div></section>
${talk('Stworzę profesjonalną stronę dla Twojej firmy','Umów konsultację')}`);

/* ===== Proces ===== */
page('proces.html','Proces tworzenia strony WWW - od kontaktu po wdrożenie | lokalnewww.pl','Zobacz, jak wygląda proces tworzenia strony internetowej krok po kroku - od bezpłatnej konsultacji, przez projekt i realizację, wdrożenie i wsparcie.',`
<div class="wrap head">${h1('Od pomysłu','do gotowej strony')}<p class="lead">Prowadzę Cię za rękę przez cały proces - od pierwszej rozmowy, przez projekt i realizację, wdrożenie i wsparcie, po publikacji strony.</p></div>
<div class="wide" data-mask><img src="img/biurko.webp" srcset="img/biurko-1000.webp 1000w, img/biurko.webp 2000w" sizes="94vw" width="2000" height="1333" alt="Biurko ze szkicami stron, laptopem i ołówkiem" fetchpriority="high"></div>
${stepList('Jak powstaje Twoja strona',[
['Kontakt i bezpłatna konsultacja','Zaczynamy od rozmowy. Poznaję Twoją firmę, klientów, konkurencję i to, co strona ma dla Ciebie zrobić - rozmowa bez zobowiązań.',1,['Rozmowa o firmie, celach i Twoich klientach','Ustalenie oczekiwań i zakresu strony','Pierwsze pomysły i kierunek działania'],'ok. 30 min rozmowy'],
['Analiza i strategia','Zanim powstanie pierwszy piksel, układam plan. Sprawdzam branżę i konkurencję oraz projektuję strukturę strony tak, by realnie zdobywała klientów.',2,['Analiza branży, konkurencji i grupy docelowej','Struktura strony i plan treści','Założenia pod SEO lokalne i Google'],'1–2 dni'],
['Projekt i przejrzysta wycena','Przygotowuję makietę najważniejszych sekcji oraz jasną wycenę i harmonogram. Wiesz dokładnie, co dostaniesz, ile to kosztuje i kiedy będzie gotowe.',3,['Makieta układu i kluczowych sekcji','Przejrzysty zakres prac i wycena','Harmonogram realizacji'],'wycena w 48h'],
['Projektowanie i kodowanie','Tu strona nabiera kształtu. Projektuję indywidualny design dopasowany do Twojej marki i buduję szybką, responsywną stronę - gotową na smartfona, tablet i komputer.',4,['Indywidualny design dopasowany do marki','Kodowanie i pełna responsywność','Optymalizacja pod szybkość i Google'],'zwykle 1 - 2 tygodnie'],
['Testy i wdrożenie','Przed startem wszystko dokładnie sprawdzam. Testuję stronę na różnych urządzeniach, podpinam domenę i narzędzia, a na końcu publikuję ją na serwerze.',5,['Testy na urządzeniach i w przeglądarkach','Domena, certyfikat SSL i Google Analytics','Publikacja strony na serwerze'],'dzień wdrożenia'],
['Wsparcie i rozwój','Wdrożenie to nie koniec, a początek. Pokazuję, jak korzystać ze strony, dbam o aktualizacje i bezpieczeństwo oraz rozwijam ją razem z Twoją firmą.',6,['Wprowadzenie do obsługi strony','Aktualizacje, poprawki i kopie zapasowe','Rozbudowa w miarę rozwoju firmy'],'codzienne wsparcie']])}
${talk('Zróbmy razem pierwszy krok','Umów konsultację')}`);

/* ===== O mnie ===== */
page('omnie.html','O mnie - Paweł, twórca stron dla lokalnych firm | lokalnewww.pl','Poznaj mnie - Paweł, freelancer specjalizujący się w stronach internetowych dla lokalnych firm. Design, SEO i wsparcie po wdrożeniu, bez agencji i pośredników.',`
<section class="me-head"><div class="wrap"><div class="head"><h1><span>Cześć, jestem Paweł.</span> <span>Tworzę strony WWW</span></h1><p class="lead">Pomagam lokalnym firmom zaistnieć w sieci - tworzę strony, które <strong>przyciągają klientów</strong>. Bez stresu, w ustalonym terminie i z dbałością o każdy detal.</p></div><img src="img/pawel-portret-1100.webp" srcset="img/pawel-portret-700.webp 700w, img/pawel-portret-1100.webp 1100w" sizes="(max-width:767px) 92vw, 40vw" width="1100" height="1339" alt="Paweł - freelancer tworzący strony internetowe dla lokalnych firm, w bluzie lokalnewww.pl z iPadem w ręku" fetchpriority="high"></div></section>
<section class="say"><div class="wrap"><p data-words>Pomagam <strong>lokalnym firmom zaistnieć w internecie.</strong> Tworzę strony, które nie tylko dobrze wyglądają, ale realnie <strong>przyciągają klientów</strong> - łącząc czytelny design ze sprawną technologią. Bez agencji, bez pośredników.</p></div></section>
<div class="wide" data-mask><img src="img/omnie-koduje.webp" width="1376" height="768" alt="Paweł koduje stronę internetową w domowym biurze" loading="lazy"></div>
<section class="traits"><div class="wrap"><h2>Dlaczego warto pracować ze mną</h2>${list([
['Nieustanna chęć rozwoju','Śledzę nowe technologie i trendy w projektowaniu stron. Podpowiem Ci rozwiązania, dzięki którym Twoja witryna będzie nowoczesna i spójna z marką.'],
['Współpraca oparta na relacjach','Zadaję pytania, żeby dobrze poznać Twoje potrzeby. Cenię otwartą komunikację i na każdym etapie chętnie przyjmuję Twoje sugestie oraz feedback.'],
['Dbałość o szczegóły','Nie pracuję w pośpiechu. Planuję projekt tak, aby poświęcić Ci maksimum uwagi i zadbać o każdy, nawet najmniejszy detal na Twojej stronie.'],
['Estetyka i funkcjonalność','Każdy element jest dopracowany - strona nie tylko dobrze wygląda, ale jest też czytelna i funkcjonalna.'],
['Terminowość','Realizuję projekt w ustalonym terminie i na bieżąco informuję Cię o postępach prac, żeby zawsze było jasne, na jakim etapie jesteśmy.'],
['Kreatywność i ciekawość','Tworzę unikalne projekty, które oddają charakter Twojej marki i wyróżniają Cię na tle konkurencji.']])}</div></section>
<section class="appr"><div class="wrap"><img data-mask src="img/omnie-kodowanie.webp" width="1000" height="1250" alt="Paweł przy pracy - kodowanie strony na dwóch ekranach w domowym biurze" loading="lazy"><div><h2>Nowoczesne strony dopasowane do Twojej firmy i branży</h2><ul>${[['oferta.html#svc-design','Indywidualny design skrojony na miarę'],['oferta.html#svc-seo','Widoczność w Google i SEO lokalne'],['oferta.html#svc-responsywnosc','Szybkość i pełna responsywność'],['oferta.html#svc-opieka','Opieka i wsparcie po wdrożeniu'],['kontakt.html','Jeden kontakt i jasna komunikacja']].map(([h,t])=>`<li><a href="${h}">${t}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg></a></li>`).join('')}</ul></div></div></section>
${talk('Zbudujmy stronę, która zdobywa klientów dla Twojej firmy','Umów bezpłatną konsultację')}`);

/* ===== Kontakt ===== */
page('kontakt.html','Kontakt — porozmawiajmy o Twoim projekcie | lokalnewww.pl','Skontaktuj się w sprawie strony internetowej dla lokalnej firmy. Napisz przez formularz lub e-mail, umów bezpłatną konsultację. Odpowiedzi na najczęstsze pytania o tworzenie stron WWW.',`
<div class="wrap ct"><div class="head">${h1('Porozmawiajmy','o Twoim projekcie')}<p class="lead">Napisz lub zadzwoń: odpowiadam zwykle tego samego dnia. Bezpłatnie omówimy Twoje potrzeby i to, jak strona może pomóc Twojej firmie.</p>
<h2>Napisz do mnie</h2><!-- telefon i adres to dane zastępcze z obecnej strony: podmień przed publikacją --><address><a href="mailto:${MAIL}">${MAIL}</a><a href="tel:+48512340118">+48 512 340 118</a><span>ul. Kwiatowa 8/3, 30-002 Kraków</span></address></div>${form}</div>
<section class="faq"><div class="wrap"><h2>FAQ</h2><div>${FAQ.map(([q,a])=>`<details><summary>${q}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M3 12h18"/></svg></summary><p>${a}</p></details>`).join('')}</div></div></section>`);
