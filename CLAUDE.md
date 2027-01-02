# CLAUDE.md — lokalnewww.pl

Strona landing page freelancera web-developera. Cel: pozyskiwanie klientów — małe lokalne firmy. Stack: czysty HTML + własny CSS (`style.css`) + Vanilla JS. **Bez Tailwind CDN (usunięty 25.09.2026)** — preflight Tailwinda v3 jest na początku `style.css`, a ~20 używanych klas pomocniczych (`max-w-container`, `px-6`, `mb-20`…) w bloku „KLASY POMOCNICZE” na KOŃCU pliku. Nowa klasa w stylu Tailwinda w HTML = dopisz ją do tego bloku, inaczej nie zadziała. Biblioteki z CDN mają przypięte wersje: `gsap@3.15.0`, `@studio-freight/lenis@1.0.29` — zmieniaj je na wszystkich 5 stronach naraz. **Wszystkie 5 stron ładuje je z `defer`** (26.09.2026) — ich moduły JS zależne od GSAP startują w `DOMContentLoaded`, nie w IIFE od razu. **`proces.html` dodatkowo nie ładuje ScrollTrigger** (brak animacji scrollowych). Jeden plik `index.html`, jeden plik `style.css`. Brak buildu, brak frameworka.

Pełne wymagania produktowe: `PRD_lokalnewww.md`.
Design system marki: `.claude/skills/design.md` — czytaj przed każdą pracą nad UI.

**Skille dostępne w projekcie** (`.claude/skills/`):
- `frontend-design` — używaj przy budowaniu nowych sekcji/komponentów
- `webdesign` — używaj przy audycie UI/UX/dostępności
- `simplify` — używaj przy przeglądaniu CSS/HTML pod kątem redundancji (globalny skill, nie w folderze)

---

## Struktura plików

```
index.html      ← cała strona (landing page)
oferta.html     ← strona Oferta (root, URL /oferta) — usługi w akordeonie, motyw ciemny
kontakt.html    ← strona Kontakt (root, URL /kontakt) — ciemny motyw: hero + dane/formularz + FAQ (akordeon)
omnie.html      ← strona O mnie (root, URL /omnie) — jasny motyw: hero „Cześć"+portret, misja+statystyka, numerowana lista
o-mnie.html     ← PRZEKIEROWANIE na omnie.html, nie prawdziwa strona (18.09.2026 plik zmienił nazwę z o-mnie.html na omnie.html).
                  GitHub Pages to hosting statyczny — nie ma przekierowań 301 po stronie serwera, więc stary adres musi zostać
                  jako plik z meta refresh + location.replace() (zachowuje hash i query) i canonical na nowy URL. Celowo BEZ
                  noindex — ten sygnał mógłby zostać odniesiony do celu przekierowania. Usuń dopiero, gdy stary adres zniknie
                  z indeksu Google i z linków zewnętrznych
proces.html     ← strona Proces (root, URL /proces) — jasny motyw editorial (styl Snøhetta): hero + lista 6 kroków z ilustracjami
blog.html       ← lista wpisów bloga (Jekyll, permalink /blog/) — patrz sekcja „Blog (Jekyll)"
_config.yml     ← konfiguracja Jekylla (baseurl, autor, polskie miesiące, exclude, domyślny layout i permalink wpisów)
_layouts/       ← default.html (powłoka: head + nav + footer + skrypty) · post.html (wpis)
_includes/      ← header/footer/scripts.html (KOPIE bloków z oferta.html/proces.html — patrz „Blog”), post-card, author-card,
                  cta, date-pl, reading-time, blog-scripts (filtry + szukajka), post-scripts (spis treści + pasek postępu)
_posts/         ← wpisy w Markdown: RRRR-MM-DD-slug.md → /blog/slug/
style.css       ← wszystkie custom style — wspólny dla index.html, oferta.html, kontakt.html, omnie.html, proces.html i bloga
img/
  logopin3Dv1.png          ← logo pin 3D (64×64)
  herov8.png               ← tło hero (desktop)
  herov8mobile.png         ← tło hero (mobile)
  lenovoomniev2.png        ← zdjęcie właściciela (sekcja O mnie)
  aboutmevideo.mp4         ← wideo 720×1280, 10 s, 3 MB (sekcja #wyrozniam-sie na index.html) — `preload="none"`, startuje z JS
  aboutmevideo-poster.webp ← pierwsza klatka wideo jako `poster` (720×1280, 68 KB). Wyekstrahowana w Chrome (canvas → PNG → `cwebp -q 80`);
                             z `file://` canvas jest „tainted”, więc stronę trzeba było podać przez lokalny serwer HTTP. Nowe wideo = nowy plakat
  bento-stronyinternetowe.webp  ← ilustracja kafla „Strony internetowe" (tile-2) — laptop z edytorem kodu. WZORZEC STYLU seta bento
  bento-seo.webp                ← ilustracja kafla „SEO" (tile-1) — telefon z wynikami wyszukiwania. WZORZEC STYLU seta bento
  responsywnauslugav3.webp      ← ilustracja kafla „Responsywność" (tile-4) — monitor + tablet + telefon, żółta strzałka skalowania
  opiekawww.webp                ← ilustracja kafla „Opieka nad stroną" (tile-5) — okno przeglądarki w żółtej pętli odświeżania + kłódka/tarcza/klucz
  googleanalytics.webp          ← ilustracja kafla „Analityka Google" (tile-6) — tablet z wykresem liniowym i donutem
  (cały set bento-*: miękki render 3D na CZYSTO BIAŁYM tle, matowe zaokrąglone bryły, delikatny cień kontaktowy,
   granatowe ekrany #1B2440 z ABSTRAKCYJNYMI blokami zamiast tekstu (niebieski #2563EB / jasnoniebieski #7EAAF5 /
   żółty #FBD667 / jasnoszary #E7ECF4), wokół obiektu 2–3 lewitujące białe „badge’e" z ikoną. ZERO liter i cyfr.
   `responsywnauslugav3` / `opiekawww` / `googleanalytics` przegenerowane 15.09.2026 modelem Higgsfield `gpt_image_2_5`
   (4:3, quality high, 2k, background opaque) — wcześniej były to gęste zrzuty interfejsów z realnym tekstem, które
   odstawały od `bento-seo` / `bento-stronyinternetowe`. Prompt = wspólny blok stylu + opis motywu; kopiuj ten blok
   przy kolejnych podmianach w secie.
   ⚠️ KADROWANIE: panele `.bento2-t4/t5/t6-visual` mają `overflow: hidden` i pokazują tylko GÓRNE ~60–65% obrazka.
   Dlatego każdy plik jest 1448×1086 z treścią wpasowaną w górne 60% kadru (margines górny 4%, treść max 56% wysokości
   i 90% szerokości, wyśrodkowana w poziomie) — biały dół jest celowo pusty i i tak zostaje przycięty. Model zwraca
   render z dużym zapasem bieli, więc po generacji trzeba go przeramkować: policz bbox pikseli odbiegających od bieli
   (próg 246) i przeskaluj go na canvas 1448×1086 wg powyższych proporcji (PowerShell + System.Drawing wystarczy,
   w projekcie nie ma ImageMagick ani PIL). Podmieniając obrazek trzymaj ten sam układ, inaczej dolna część
   ilustracji zostanie ucięta w kaflu)
  ipad-plywanie.webp            ← iPad (pion) z koncepcją strony szkoły pływania, tło przezroczyste, 475×590 (w tym 50px marginesu
                                   i miękki cień). Dekoracja banera `.svc-cta-card` na oferta/omnie/proces (08.10.2026): `<span class="svc-cta-device">`
                                   między H2 a przyciskiem — element flex biorący wolną szerokość, więc tablet sam centruje się w przerwie;
                                   obrócony −8°, wyższy niż baner, przycięty `overflow: hidden` karty. Widoczny od 1360px (niżej przerwa
                                   jest za wąska — na omnie.html tablet dotykał nagłówka i przycisku). Ekran w pliku ma tylko 343px
                                   szerokości, więc **nie wyświetlaj szerzej niż 330px** (z marginesem) — będzie nieostry
  hero-b-bmw(-900/-1300).webp   ← TEST porównawczy hero (index.html?hero=b, 01.11.2026): dłonie z telefonem (strona szkoły
                                   pływania) + laptop w tle (strona serwisu BMW), białe studio, 3:4, 1744×2336. Higgsfield
                                   gpt_image_2_5 (image-to-image z ujęcia D2 + `szkolaplywaniamockup-laptop-800.webp` +
                                   `sewisbmwmockup.webp`), `cwebp -q 84/86 -m 6`. Do usunięcia, jeśli wygra wersja A
  hero-b-bmw-desktop(-1200).webp ← kadr desktopowy wersji B (1810×1696): oryginał + LEWA strona sceny dorysowana (prawą część
                                   dorysowanego laptopa AI wykrzywiało — wycięta, laptop ucięty krawędzią jak w oryginale). Powstał z
                                   kadru poszerzonego do 3:2 (2528×1696, cięcie x 0–1810). Boki dorysowane Higgsfield
                                   `outpaint_image` (3:2), ale outpaint przerysowuje całość i bełkocze napisy na ekranach, więc w środek
                                   wklejony ostry oryginał (przeskalowany do 1278×1712, położenie (626, 3) — wyliczone dopasowaniem
                                   luminancji, skrypt node na PPM z `dwebp`) z 90 px wtapiania na bokach (PowerShell + System.Drawing).
                                   Nowe zdjęcie B = powtórz outpaint i dopasowanie od nowa
  szkolaplywaniamockup.webp     ← mockup laptop + telefon (karta 5 slidera #realizacje na index.html)
  szkolaplywaniamockup-laptop.webp ← UŻYWANY w hero oferta.html: ten sam kadr co wyżej, ale bez telefonu — laptop (MacBook Pro)
                                   na słupku startowym, basen w tle. 1254×1254, krok pośredni pipeline’u opisanego niżej.
                                   Hero ładuje go przez `srcset` z `szkolaplywaniamockup-laptop-800.webp` (52 KB, `cwebp -q 84 -m 6 -resize 800 0`,
                                   26.09.2026) — podmiana kadru = przegeneruj też wersję 800
  oferta-hero-laptop.webp       ← WYCINEK samego laptopa, tło przezroczyste, 1400×995. **Nieużywany** — hero wrócił do kadru z basenem
                                   (szkolaplywaniamockup-laptop.webp). Zostaje jako gotowy asset, gdyby wrócić do lewitującego laptopa.
                                   Pipeline: szkolaplywaniamockup.png → Higgsfield nano_banana_pro (usuń telefon) → nano_banana_pro
                                   (laptop lewitujący na białym tle, bez słupka startowego; model NIE usuwa podpory za pierwszym
                                   razem — trzeba osobnego przebiegu z „levitating in mid-air”) → remove_background → przycięcie
                                   przezroczystych marginesów skryptem node (bbox po kanale alfa) → cwebp -q 92 -alpha_q 100
  oferta-seo.webp               ← ilustracja usługi SEO (oferta.html) — pasek wyszukiwarki + podium słupków + pin
  oferta-strony-foto.webp       ← **nieużywana** (23.08.2026 pas „Strony internetowe" wrócił do ilustracji `oferta-strony.webp`) —
                                   FOTOGRAFIA (nie ilustracja): laptop + telefon + tablet
                                   na GRANATOWYM GRADIENCIE z niebieskim blaskiem za urządzeniami (paleta marki: --color-navy /
                                   --color-blue). Na ekranach granatowy interfejs z fotografią budynku, żółte CTA, białe karty.
                                   Tło celowo ciemne — pas `#svc-strony` jest ciemny, więc panel wtapia się w sekcję, a blask
                                   powtarza jej radialną poświatę. 1200×900 (dokładne 4:3).
                                   Pipeline (do powtórzenia na kolejnych sekcjach): nano_banana_pro text-to-image (kompozycja,
                                   ciepłoszare tło) → nano_banana_pro **image-to-image** z `medias[].role = "image_references"`
                                   i promptem „zmień TYLKO tło" (urządzenia i ekrany zostają) → złożenie na canvasie.
                                   ⚠️ **Urządzenia zajmują tylko ~84% × 53% kadru i to jest CELOWE** — patrz „bezpieczny margines"
                                   przy animacjach pasów. Canvas: bbox urządzeń (x=262 y=378 1992×939 w źródle 2400×1792, próg
                                   luminancji — na ciemnym tle urządzenia są jasne) przeskalowany ×0.505 i wyśrodkowany, brzegi
                                   dociągnięte edge-clampem. **Nie „docinaj" kadru do krawędzi urządzeń** — GSAP powiększa obraz
                                   o 12–16%, a ogranicza tu SZEROKOŚĆ (84% z dopuszczalnych 86%), nie wysokość.
                                   Wariant z jasnym chłodnym tłem (periwinkle) też został wygenerowany i odrzucony — do odtworzenia
                                   tym samym promptem, gdyby pas kiedyś zrobił się jasny.
                                   **To jedyny obrazek w secie oferta-* będący zdjęciem** — reszta to płaskie ilustracje (do wymiany).
  oferta-strony.webp            ← UŻYWANA w sekcji „Strony internetowe" — ilustracja (okno przeglądarki + stos podstron + żółte CTA),
                                   spójna z resztą setu oferta-*; przywrócona po epizodzie z fotografią (patrz oferta-strony-foto.webp)
  oferta-design.webp            ← ilustracja usługi Indywidualny design — artboard z kształtami + ramka zaznaczenia z uchwytami + kursor + paleta swatchy (motyw narzędzia projektowego, bez pędzla). WYJĄTEK w secie: nie z Higgsfield — ręcznie rysowany SVG wyrenderowany do webp (źródło: `img/src/oferta-design.svg`, render: Chrome → PNG 1800×1344 → `cwebp -resize 1200 896 -q 92 -m 6`). Edycja = popraw SVG i przerenderuj
  oferta-responsywnosc.webp     ← ilustracja usługi Responsywność — monitor + tablet + telefon, żółte strzałki skalowania.
                                   Przegenerowana 15.09.2026 modelem Higgsfield `gpt_image_2_5` (nie `nano_banana_pro` jak reszta
                                   seta) — poprzednia wersja zbytnio odstawała stylem od `oferta-seo.webp`/`oferta-strony.webp`
  oferta-opieka.webp            ← ilustracja usługi Opieka nad stroną — okno w pętli odświeżania + kłódka + tarcza.
                                   Przegenerowana 15.09.2026, jak wyżej (`gpt_image_2_5`)
  oferta-analityka.webp         ← ilustracja usługi Analityka Google — dashboard z wykresem liniowym + donut.
                                   Przegenerowana 15.09.2026, jak wyżej (`gpt_image_2_5`)
  proces-hero.webp              ← kadr hero `proces.html` (1254×1254, Higgsfield nano_banana_pro) — FOTOGRAFIA: MacBook na jasnym
                                   biurku z układem strony w palecie marki (navy/niebieski + żółte CTA), obok otwarty szkicownik
                                   z odręcznymi wireframe'ami, ołówek i żółte karteczki. Motyw „od szkicu do gotowej strony".
                                   Kadrowany przez `object-fit: cover` + `object-position: 50% 42%` do 7/5 (mobile 4/3)
  kontakt-hero.webp             ← ⚠️ **PRZEGENEROWANY 06.10.2026 — opis poniżej dotyczy poprzedniej wersji tam, gdzie się różni.**
                                   Aktualny plik to wariant wybrany przez Pawła z dwóch propozycji Higgsfield (źródło PNG 1024×1024,
                                   przeskalowane w górę do 1254): ten sam kąt kamery, biurko i ściana co `proces-hero.webp`,
                                   MacBook Pro z rozmytym formularzem kontaktowym (granatowy nagłówek, biała karta, żółty przycisk,
                                   tekst jako szare bloki), telefon z ekranem połączenia w drewnianym stojaku tuż na prawo od laptopa
                                   (~67–80% szerokości kadru — przy 1440px hero pokazuje ~87% szerokości, więc mieści się z zapasem),
                                   dwie żółte karteczki, otwarty szkicownik z wireframe'ami i ołówek. Ekran wyszedł z modelu już
                                   rozmyty — **post-processing rozmycia opisany niżej NIE był tym razem nakładany** i narożniki panelu
                                   poniżej są nieaktualne. `cwebp -resize 1254 1254 -q 90 -m 6` (96 KB) + wersja 800:
                                   `cwebp -q 84 -m 6 -resize 800 0` (39 KB).
                                   --- opis poprzedniej wersji: ---
                                   kadr hero `kontakt.html` (1254×1254, Higgsfield nano_banana_pro) — FOTOGRAFIA: domowe biurko
                                   dębowy blat w narożniku, MacBook Pro z formularzem kontaktowym (navy header + żółty przycisk CTA),
                                   telefon z ekranem połączenia w drewnianym stojaku, notes z wireframe'ami, ołówek, żółte karteczki,
                                   ciepła beżowa ściana i firanka, miękkie światło z lewej. Motyw „napisz lub zadzwoń".
                                   Przegenerowany 19.09.2026, **celowo w kadrze i stylu `proces-hero.webp`** (na życzenie — te dwa hero
                                   mają teraz wspólny język): wysokie ujęcie 3/4 z prawego przodu (kamera ok. 35° w dół), blat uciekający
                                   po przekątnej, laptop w lewej połowie, reszta rekwizytów po prawej, estetyka czystego mockupu.
                                   Przy podmianie któregokolwiek z pary hero-* trzymaj oba w tym kadrze.
                                   W promptcie **jawnie zakazany czytelny tekst** („all interface text rendered as abstract soft grey
                                   blocks and bars instead of words"), więc ten plik nie ma bełkotliwych napisów na ekranach, w odróżnieniu
                                   od `proces-hero.webp`; kopiuj tę formułkę przy kolejnych podmianach.
                                   Hero ładuje go przez `srcset` z `kontakt-hero-800.webp` (27 KB, `cwebp -q 84 -m 6 -resize 800 0`,
                                   26.09.2026) — każda zmiana pliku (także ponowne rozmycie ekranu) = przegeneruj wersję 800
                                   ⚠️ **Ekran laptopa jest rozmyty i przygaszony POST-PROCESSINGIEM, nie promptem** (19.09.2026,
                                   na życzenie — ma wyglądać jak nieostry ekran z `proces-hero.webp`). Model nie zwraca tego wiarygodnie,
                                   a przegenerowanie kadru kosztowałoby zaakceptowaną kompozycję, więc efekt nałożony skryptem
                                   PowerShell + System.Drawing (w projekcie nie ma ImageMagick ani PIL): rozmycie przez downscale ÷6
                                   `HighQualityBicubic` i z powrotem w górę, potem `ColorMatrix` (jasność 0.88, nasycenie 0.95),
                                   wszystko przycięte `GraphicsPath` do czworokąta panelu — w przestrzeni 1254×1254 narożniki
                                   **(75,399) (629,323) (648,688) (107,784)**. Twarde przycięcie do wielokąta jest OK, bo ekran i tak
                                   kończy się na czarnej ramce. **Każde przegenerowanie pliku kasuje ten efekt i trzeba go nałożyć
                                   od nowa** — narożniki odczytaj wtedy na nowo (najszybciej: nałóż siatkę współrzędnych co 20 px
                                   i odczytaj je ze zrzutu). Dobór parametrów: przy jasności 0.80 biała karta formularza schodziła
                                   w szarość, a żółte CTA w musztardę — stąd 0.88.
                                   ⚠️ **Rekwizyty po prawej stronie kadru w hero znikają.** `.svc-hero-device` ma `margin-left: 17%`
                                   + `overflow: hidden` na sekcji, więc prawa krawędź obrazka wychodzi poza viewport; kadr 7/5 obcina
                                   tylko górę i dół, nie boki, więc `object-position` tego nie naprawi. Dlatego telefon stoi **tuż przy
                                   laptopie, w środku kadru** (prompt: „immediately to the right of the laptop … NOT at the right border,
                                   the laptop and the phone together occupy the central 65% of the frame width") — pierwsza wersja z
                                   telefonem przy prawej krawędzi była w hero praktycznie niewidoczna. Notes i karteczki mogą być ucięte
  (oba hero-* : ten sam pipeline co reszta — prompt text-to-image 1:1, wybór z 2 wariantów, potem
   `cwebp -resize 1254 1254 -q 90 -m 6`. To FOTOGRAFIE, nie płaskie ilustracje — celowo, bo kadr hero
   `.svc-hero-device` ma radius + cień + `object-fit: cover` i jest zaprojektowany pod zdjęcie, tak jak
   `szkolaplywaniamockup-laptop.webp` na oferta.html. Drobny tekst na ekranach jest przegenerowany
   przez model — w docelowym rozmiarze nieczytelny, ale przy powiększeniu widać)
  (wszystkie oferta-*.webp: przegenerowane 14.08.2026 modelem Higgsfield nano_banana_pro w stylu
   zgodnym z proces-*.webp — płaski front-on wektor, grube zaokrąglone kształty, długie miękkie cienie,
   paleta navy #1B2440 / niebieski #2563EB / jasnoniebieski #7EAAF5 / żółty #FBD667 na off-white #F4F7FC,
   bez tekstu; 1200×896, 4:3. Poprzedni set był izometryczny/line-art na kremowym tle.
   `oferta-responsywnosc.webp`, `oferta-opieka.webp`, `oferta-analityka.webp` doregenerowane 15.09.2026
   modelem `gpt_image_2_5` — ten sam styl i paleta, ale odstawały jakością wykonania od `oferta-seo.webp`/
   `oferta-strony.webp`; pipeline: `gpt_image_2_5` text-to-image `aspect_ratio 4:3`, `quality high`,
   `resolution 2k`, `background opaque` → `cwebp -resize 1200 896 -q 92 -m 6`. Prompt zawsze zaczyna się
   od wspólnego bloku stylu (kształty/cień/paleta/tło/brak tekstu/margines ~70%×65%), a kończy opisem
   motywu — kopiuj ten wspólny blok przy kolejnych podmianach w tym secie, żeby nowe grafiki się nie rozjechały)
  pawel-portret-700/1100/1600.webp ← UŻYWANE w hero omnie.html (srcset, `fetchpriority="high"` — to LCP strony). Wygenerowane 25.09.2026
                                   z `pawel_nobackgroundv1.png`: `cwebp -q 84 -alpha_q 90 -m 6 -resize <w> 0` (34 / 64 / 110 KB zamiast 3,3 MB PNG).
                                   Podmiana portretu = przegeneruj wszystkie 3 szerokości z nowego PNG
  pawel_nobackgroundv1.png      ← ŹRÓDŁO portretu (już nie ładowane przez stronę) — wycinek bez tła (RGBA), postać z iPadem; 2274×2766 = wersja 2× (retina) pliku poniżej.
                                   UWAGA przy podmianie: postać ma NIEBIESKĄ bluzę o luminancji bliskiej `--color-blue` — w niebieskim hero omnie
                                   leży wprost na tle i od tła oddziela ją wyłącznie podwójny `drop-shadow` (`.svc-hero-device--portrait img`).
                                   Inny wycinek = sprawdź kontrast sylwetki na `#2563EB`, zanim podmienisz. Maska w `.me-hero-photo--cutout::before`
                                   już nie istnieje (stary jasny hero usunięty)
  pawel_nobackground.png        ← oryginał wycinka 1137×1383 (już nieużywany)
  omnie-bgremoved2.png          ← wcześniejszy wariant wycinka (już nieużywany)
  omnie-bgremoved.png           ← wcześniejszy wariant wycinka (już nieużywany)
  omnie-koduje.webp             ← koduje stronę w domowym biurze nocą (omnie.html, sekcja misji, 16:9, Higgsfield nano_banana_pro) — klimat: ciepłe światło, kod + preview na monitorze, roślina
  omnie-praca.webp              ← wcześniejsze „przy pracy" przy laptopie (już nieużywane w sekcji misji)
  omnie_kodowanie.png           ← przy biurku od tyłu, kod na dwóch ekranach, niebieski neon fotela (2244×2804) — ŹRÓDŁO, już nie ładowane przez stronę
  omnie-kodowanie-600/1000.webp ← UŻYWANE w sekcji „jak pracuję" (omnie.html, srcset, 30 / 67 KB zamiast 6,5 MB PNG);
                                   `cwebp -q 80 -m 6 -resize <w> 0` z `omnie_kodowanie.png` (25.09.2026). Proporcje 4:5 jak oryginał —
                                   atrybuty `width="1000" height="1250"` wyznaczają wysokość rzędu gridu, patrz sekcja „O mnie"
  omnie-portret.webp            ← wcześniejszy close-up portret (już nieużywany)
  proces-01-konsultacja.webp    ← ilustracja kroku 01 (proces.html, Higgsfield nano_banana_pro) — konsultacja: laptop z rozmową + dymek czatu
  proces-02-analiza.webp        ← ilustracja kroku 02 — analiza/strategia: lupa nad wykresem + checklista
  proces-03-projekt.webp        ← ilustracja kroku 03 — projekt+wycena: makieta strony + dokument z ołówkiem
  proces-04-realizacja.webp     ← ilustracja kroku 04 — projektowanie+kodowanie: monitor z layoutem + nawiasy kodu
  proces-05-wdrozenie.webp      ← ilustracja kroku 05 — testy+wdrożenie: rakieta z okna przeglądarki + laptop/telefon
  proces-06-wsparcie.webp       ← ilustracja kroku 06 — wsparcie: tarcza z checkmarkiem, klucz, strzałki odświeżania
  proces-0X-*-800/1200.webp     ← UŻYWANE na stronie (srcset, 26.09.2026): `cwebp -q 86 -m 6 -resize <w> 0` z plików 2400×1792 (8–24 KB).
                                   Pliki bez sufiksu to ŹRÓDŁA, już nieładowane — dekodowanie 2400 px na telefonie kosztowało ~17 MB RAM na obrazek.
                                   Podmiana ilustracji = przegeneruj obie szerokości
  (wszystkie proces-*.webp: minimal flat, paleta marki navy/niebieski/żółty na off-white #F8FAFC — spójny set, bez tekstu)
  blog/                         ← obrazy bloga: okładki wpisów `<slug>.webp` (1254×705, 16:9, wycięte z mockupów/zdjęć hero przez
                                   ImageMagick `convert -crop 1254x705+0+Y -quality 84`) + `<slug>-720.webp` (karta), `pawel-fotel-400/640.webp`
                                   (karta autora, 4:5 z `omniefotelgaming1.png`, crop 1360×1700+330+60) i `pawel-avatar.webp` (160×160, twarz).
                                   Tło zdjęcia z fotelem to #07080A — karta autora ma ten sam kolor
examples/       ← screenshoty referencyjne
PRD_lokalnewww.md
```

---

## Redesign — katalog `v1/` (22.12.2026, opublikowany 28.12.2026)

Nowa strona z **osobnym design systemem**, opublikowana z gałęzi `master` pod `https://stecudesign.github.io/lokalne-www/v1/` (z `noindex`). Obecna strona (root) działa po staremu; reguły z reszty tego pliku (nav, paleta, klasy `svc-*`/`me-*`, `design-system.html`) **nie dotyczą `v1/`**. Design system v1 opisuje `DESIGN.md`.

- **Pliki HTML są generowane:** treść i markup zmieniaj w `v1/_build.mjs`, potem `node v1/_build.mjs` z katalogu głównego. Ręczna edycja `v1/*.html` zniknie przy następnym uruchomieniu. `v1/style.css` i `v1/js/main.js` edytuje się bezpośrednio. Skrypt sam wstawia twarde spacje oraz wspólny nagłówek i stopkę.
- **Teksty są przeniesione z obecnej strony (życzenie Pawła, 22.12.2026)** — nie pisz ich od nowa. Celowo pominięte: linki społecznościowe do samych linkedin.com/facebook.com i martwy link „Polityka prywatności”.
- **Font i kolory:** Manrope (lokalnie, `v1/fonts`) i kolory marki: niebieski `#2563EB`, żółty `#FACC15` tylko na przyciski i podkreślenia, granat `#1A2540` w stopce. Kroje „Pokaz” (Plus Jakarta Sans, JetBrains Mono, tylko litery polskie i łacińskie) wyłącznie w stronie pokazowej. GSAP 3.15.0, ScrollTrigger i Lenis też są lokalne (`v1/js`).
- **Hero = dłoń przewijająca telefon** (`startHand` w `main.js`): film `v1/media/dlon.mp4` (720×1920: góra to kolor, dół to maska przezroczystości) rysowany w WebGL nad zwykłym obrazem strony `v1/img/ekran-plywanie.webp`; rogi ekranu w 120 klatkach są w `v1/media/dlon.json`, a tablice `T`/`S` wiążą przewijanie strony z ruchem kciuka. Inna strona w telefonie = podmień sam zrzut (szerokość 585 px, dowolna wysokość). Nowy film = nowe rogi i nowa krzywa. Zdjęcie zastępcze (bez JS, ograniczony ruch, oszczędzanie danych): `v1/img/dlon.webp`. Przycisk pauzy musi zostać (WCAG 2.2.2).
- **Film powstał w Muse Video 2.0 przez KIE** (30 kredytów) ze zdjęcia `img/heroplywanie2.webp` z zielonym ekranem; prompt jest w `v1/media/dlon.mp4.json`. Skrypty obróbki leżą w `.impeccable/gen/hero` (poza gitem).
- **Przyciski jak na obecnej stronie (życzenie Pawła, 28.12.2026):** żółta pigułka z kółkiem i strzałką po lewej, `.btn.ghost` = biała pigułka z cieniem i strzałką po prawej. Strzałki dokłada `icons` w `_build.mjs` — w treści pisz sam tekst.
- **Projekty na stronie głównej:** góra zdjęcia nie może być ucięta (`object-position: 50% 0`, szerokość do 1920 px), a menu nie wysuwa się nad kadrami (`overProj` w `main.js`). **Usługi na stronie głównej to bento grid (życzenie Pawła, 30.12.2026):** klasa `.bento`, układ jak w bento na obecnej stronie, „Strony internetowe” jako jedyny niebieski kafel; w szerokich kaflach tekst po lewej, obrazek po prawej; grafik nie przycinaj.
- **„Tworzę strony, które sprzedają za Ciebie” wygląda jak na obecnej stronie (życzenie Pawła, 30.12.2026):** ciemna sekcja `.me` na całą szerokość, zdjęcie w fotelu gamingowym (`v1/img/pawel-fotel-*.webp`, z `img/omniegaming.png` uciętego na 1700 px, bo niżej są dwa szare znaczki generatora), tekst po lewej; poniżej 1024 px tekst stoi pod zdjęciem, nie na postaci. Hero „O mnie” to osobne zdjęcie (punkt niżej). **Obrót na fotelu:** film `v1/media/obrot.mp4` (telefon i tablet: `obrot-m.mp4`) leży na zdjęciu, odtwarza się raz, gdy sekcja wjedzie na ekran, i kończy się dokładnie na zdjęciu pod spodem. Zrobił go Kling 3.0 przez KIE (80,8 kredytu za próbę): pierwsza klatka to widok od tyłu, ostatnia to samo zdjęcie. **Oczy muszą być otwarte przez cały obrót (życzenie Pawła)**; działa opis ze wzrokiem utkwionym w kamerze i film robiony od razu od tyłu do przodu, bo przy odwracaniu filmu model zamykał oczy. Nowe zdjęcie = nowy film. Bez JS, przy ograniczonym ruchu, oszczędzaniu danych i wolnym łączu zostaje samo zdjęcie (`data-turn` w `main.js`).
- **„Prosta droga od pomysłu do gotowej strony” jest prosta, jak na obecnej stronie (życzenie Pawła, 30.12.2026):** sekcja `.path` (helper `pathList`), cztery numery w rzędzie, linia rysuje się raz przy wejściu na ekran, ostatni numer żółty. Klasy `wait`/`go` dokłada `main.js`, bez niego wszystko jest widoczne.
- **Kroki na stronie Proces mają układ obecnej strony (życzenie Pawła, 31.12.2026):** sześć wierszy na tle `--mist`: duży numer 01–06, tekst z ptaszkami i czasem w pigułce, okno. Góra strony zostaje biała, z nagłówkiem i zdjęciem `v1/img/biurko*.webp`; niebieska góra z laptopem została odrzucona przez Pawła.
- **Krok 02 to zdjęcie „Plan na biurku” (wybór Pawła z 5 propozycji, 01.01.2027):** `v1/img/plan*.webp`, Muse Image 2.0 przez KIE (1 kredyt), bez paska adresu. **Krok 03 to makieta z opisami sekcji (życzenie Pawła, 01.01.2027, wzorem był jego załącznik):** `v1/img/makieta*.webp`, ten sam model; napisy po polsku sprawdzaj przy każdej podmianie. **Krok 04 to przejście makieta → kod → gotowa strona na trzech urządzeniach (życzenie Pawła, 01.01.2027):** `v1/img/kod*.webp`, ten sam model z naszymi zrzutami jako wzorem, drobne napisy poprawione lokalnie (`.impeccable/gen/kod/napraw.mjs`); bez podpisu „projekt pokazowy” (życzenie Pawła, 02.01.2027). Szkic i szary układ usunięte z kodu. **Krok 01 to animowana rozmowa w HTML/CSS (życzenie Pawła, 01.01.2027, wzorem był jego plik `konsultacja.html`):** klasy `.meet`/`.m-*`, markup `meet` w `_build.mjs`; klientem jest szkoła pływania, żeby historia pasowała do kroków 04–06. Startuje klasą `.on`, trwa poniżej 5 s (WCAG 2.2.2); bez paska adresu, podpisu i przycisku powtórki (życzenie Pawła, 02.01.2027). **Krok 05 to animowane testy i publikacja w HTML/CSS (życzenie Pawła, 02.01.2027, wzorem był jego plik `wdrozenie.html`):** klasy `.launch`/`.l-*`, markup `launch` w `_build.mjs`; bez paska, podpisu i przycisków (życzenie Pawła), dlatego musi trwać poniżej 5 s (WCAG 2.2.2). **Krok 06 to strona z paskiem „Stała opieka” i kartą „Ostatnie zmiany” (życzenie Pawła, 02.01.2027, wzorem był jego screen):** klasy `.care`/`.c-*`, markup `care` w `_build.mjs`; wpisy i daty są przykładowe. Pokazy w krokach 01, 05 i 06 uruchamia klasa `.on` z `main.js`. Strona pokazowa to szkoła pływania Emerge Swim (życzenie Pawła, 31.12.2026; projekt Pawła ze Stitch, zdjęcia `v1/img/pokaz-*.webp`, bez „10+ lat” i innych liczb z projektu) — żywy HTML w kontenerze (container queries), skalowany jednostką `--u`. To przykład, nie wdrożenie: nie dopisuj wyników, opinii ani linku; podpis „projekt pokazowy” Paweł usunął ze wszystkich kroków (02.01.2027).
- **Animacje** włącza klasa `html.live`; bez JS i przy `prefers-reduced-motion` strona jest statyczna i kompletna.
- **Hero „O mnie” ma układ strony Proces (wybór Pawła z 6 wersji, 02.01.2027):** nagłówek i opis na bieli, pod nimi baner `v1/img/pawel-monitor*.webp` (1400/2100/3136 px, telefon: ciaśniejszy kadr `pawel-monitor-m.webp`), klasy `.ban-head` i `.ban`. Headshot przodem do aparatu, obok monitor ze stroną główną v1; **Paweł nie nosi okularów**, nowe zdjęcia z nim też mają być bez. Na banerze żadnych opisów ani przycisków (życzenie Pawła). Zdjęcie z Muse Image 2.0 przez KIE (1 kredyt) z pustym niebieskim ekranem, strona wstawiona lokalnie; gdy strona główna mocno się zmieni, zrób nowy zrzut (`.impeccable/gen/omnie-hero/glowna.mjs`, `ekran.mjs`). Odrzucone wersje leżą w `.impeccable/gen/omnie-hero/odrzucone`. Wycinek z iPadem `pawel-portret-*.webp` jest w v1 nieużywany.
- **Drugie zdjęcie na „O mnie” (wybór Pawła, 02.01.2027):** `v1/img/laptop-kod*.webp` (1400/2100/3136 px, telefon: kadr 4:3): dłonie na laptopie, drewniany blat i kubek. Darmowe zdjęcie z Unsplash (Cody Barnes), źródło w `laptop-kod.webp.json`. Na ekranie jest sam przykładowy kod React, **nigdy kod naszej strony (życzenie Pawła)**; wstawiony lokalnie (`.impeccable/gen/omnie-hero/kod-ekran.mjs`, potem `kod-zloz.mjs`). To nie są dłonie Pawła, więc alt nie podaje imienia. Poprzednie `pawel-praca*.webp` leżą w `odrzucone`, `omnie-koduje.webp` jest w v1 nieużywane.
- **Grafiki usług na stronie głównej i Ofercie, wspólny zestaw** (`v1/img/oferta-*.webp`, helper `svcImg`, bez panelu pod spodem na życzenie Pawła): GPT Image 2 w 4K przez KIE (`gpt-image-2-image-to-image`, 16 kredytów), wzorem były wcześniejsze grafiki z Groka w stylu `img/bento-seo.png`. Przezroczyste tło model robi tylko w 1K, dlatego 4K powstaje na zieleni usuwanej lokalnie. Prompt w `*.webp.json`. **Góra Oferty to laptop na dłoni ze stroną Serwisu BMW (życzenie Pawła, 30.12.2026):** `v1/img/oferta-laptop*.webp` (1000/1500/2335 px, białe tło, bez przezroczystości, więc tylko na białej sekcji). **Dłoń trzyma prawy róg laptopa od spodu i widać spód obudowy, jak na referencji Pawła.** Zdjęcie z Muse Image 2.0 przez KIE (1 kredyt za obraz) z zielonym ekranem, strona BMW (z logo i menu) odtworzona w HTML i wstawiona lokalnie, stąd ostre napisy; spód jest lekko przyciemniony, żeby nie zlewał się z bielą. Rękaw musi wychodzić za prawą krawędź okna (`.open-pic>img`). Poprzednia grafika `oferta-gora*.webp` jest nieużywana. **Usługi na Ofercie (życzenie Pawła, 30.12.2026):** pierwsza ma tekst po lewej i obrazek po prawej, kolejne na zmianę; tła też na zmianę (błękit `--mist`, biel), żeby sekcje się nie zlewały; szczegóły to rozwijana lista `.acc` (`<details name>`), w której zawsze otwarty jest dokładnie jeden punkt — pilnuje tego `main.js`. Portret na „O mnie” był retuszowany tylko lokalnie (krawędź, znak na bluzie), twarz bez zmian.
- **Przed uruchomieniem na głównym adresie:** usunąć `noindex`, podmienić telefon i adres (dziś zmyślone, jak na obecnej stronie), sprawdzić link `../blog/`, zdecydować o wysyłce formularza (dziś otwiera program pocztowy) i dodać politykę prywatności.

---

## Sekcje strony (kolejność w index.html)

| ID | Klasa/styl sekcji | Status |
|---|---|---|
| `#nav` | `.nav-bar` — jeden floating pill (grid `1fr auto 1fr`), **dwa stany**: hero (80px, szkło `alpha 0.32`, bez cienia) ↔ compact po 60px scrolla (62px, `alpha 0.86`, cień, pill węższy o 2×18px). Wymiary w custom properties animowanych tweenem GSAP. Nad ciemnymi sekcjami ciemne szkło + jasne linki (`.nav--light`); aktywna strona = niebieski pill (`.is-active` + `aria-current`, ustawiane po URL-u). Szczegóły w sekcji „Nawigacja" niżej | ✅ gotowe |
| `#hero` | tło `img/herov8.png` + overlay `rgba(255,255,255,0.2)`, treść do lewej | ✅ gotowe |
| `#co-zyskasz` | `.benefit-section` — tło `#F8FAFC`, 3 karty w gridzie | ✅ gotowe |
| `#uslugi` | `.bento-section` — tło niebieski gradient, 6 kafli | ✅ gotowe |
| `#realizacje` | `.portfolio-section` — tło `#080C14`, slider transform-driven (GSAP `x`/translate3d) 5 kart, coverflow (karta najbliżej środka = `scale 1`/`opacity 1`, pozostałe `0.96`/`0.62` — podświetlenie przechodzi przez kolejne kafelki w trakcie przesuwania), pierwsza karta wyrównana do lewej krawędzi nagłówka, na ekranie 3 karty + fragment 4., prev/next + drag/touch (Pointer Events) + wolny autoplay z pauzą na hover | ✅ gotowe |
| `#proces` | `.process-section` — tło `#F8FAFC` (jasne), 4 kroki z numerami | ✅ gotowe |
| `#wyrozniam-sie` | `.usp-section` — tło `#fff`, 2×2 grid kart | ✅ gotowe |
| `#o-mnie` | mini-sekcja na index (`#o-mnie-v2 .about2-section`, tło = zdjęcie `img/omniegaming.webp` `cover`; **poniżej 1024px tekst leży na postaci, więc jest gradient `::before` (0.15 u góry → 0.86 u dołu) i lead 0.86 zamiast 0.62** — bez tego lead miał miejscami 1.3–2.4:1, teraz ≥8.4:1; na mobile strzałka `.about2-pill` ukryta, bo spadała do osobnej linii; kontrast tekstu na zdjęciu sprawdzaj próbkując piksele zdjęcia w canvas, zwykły skan liczy tylko `background-color`) + osobna strona `omnie.html`; wszystkie linki „O mnie" w nav/footer prowadzą do `omnie.html` | ✅ gotowe |
| `#kontakt` | osobna strona `kontakt.html` (nie sekcja na index) — wszystkie linki „Kontakt" i CTA konsultacji prowadzą do `kontakt.html` | ✅ gotowe |
| `#footer` | `.footer-section` — tło `#F8FAFC`, logo+nav+social | ✅ gotowe |


---

## Nawigacja — floating pill o STAŁYM rozmiarze, animuje się tylko szkło

Nav jest **jednym pillem** (`.nav-bar`) wewnątrz `.nav-wrapper`, wspólnym dla wszystkich stron. Zamiast osobnego „wyspowego" pilla tylko na linkach (dawne `.nav-island`, klasa **usunięta**) cały pasek — logo, linki i CTA — siedzi w jednym zaokrąglonym panelu ze szkłem.

**Layout:** `.nav-bar` to grid `1fr auto 1fr` z jawnym przypisaniem kolumn (`.nav-logo` → 1, `.nav-links-pill` → 2, `.nav-actions` → 3). Dzięki temu linki są wyśrodkowane **w całym pasku**, a nie w przestrzeni między logo a CTA. Jawne `grid-column` jest konieczne: gdy na mobile `.nav-links-pill` dostaje `display: none`, ukryty item wypada z gridu i bez przypisania kolumn `.nav-actions` wskoczyłoby do środkowej kolumny (nachodząc na logo).

**Szerokość: pill jest SZERSZY niż treść sekcji.** `.nav-wrapper` to `max-width: 2000px` + `padding: 0 clamp(24px, 7.5vw, 150px)` — pasek zajmuje **~85% szerokości okna** (proporcja z referencji „luxury real-estate"; na 1800px: 135 → 1651, czyli praktycznie do prawej krawędzi mockupu wychodzącego poza kontener hero). Tablet/mały laptop (768–1279px) ma węższy margines `clamp(20px, 3.5vw, 46px)`, mobile 16px. **Logo nie równa się już z H1** — to świadome zerwanie z dawną regułą „krawędzie pilla = krawędzie sekcji" (patrz „Ważne decyzje projektowe").

**Rozmiar pilla jest STAŁY na całej stronie — dokładnie taki jak w sekcji hero (usunięte 15.09.2026 na życzenie; wcześniej pill fizycznie kurczył się po ~60px scrolla).** Wysokość 80px (mobile 68px), padding 22px (mobile 14px), logo 42px (mobile 34px), CTA 52px (mobile 44px) — te same wartości od góry strony aż do samego dołu, niezależnie od tego, ile przescrollowano. Zero animacji rozmiaru, zero klasy `.scrolled` (usunięta razem z całym mechanizmem — patrz „Uwagi przy zmianach").

**Jedyne, co się animuje, to SZKŁO — osobna oś stanu, sterowana klasą `.nav--solid`.**

| | stan hero (`--nav-glass-p: 0`) | stan solid (`--nav-glass-p: 1`) |
|---|---|---|
| próg | — | dolna krawędź **hero** minie `navMidY = 60` (histereza 40px) |
| tło | `0.30` (wariant `nav--light`: `0.22`; podstrony: `0.94`, patrz „Nawigacja nad hero podstron") | `0.86` (mobile solid 0.88) |
| blur + saturate | `16px / 160%` | `18px / 180%` |
| obrys | `0.09` (`nav--light`: biały `0.20`; podstrony: `0.10`) | `0.07` (`nav--light`: `0.14`) |
| inset highlight | `0.55` (`nav--light`: `0.18`; podstrony: `0.45`) | `0.30` (`nav--light`: `0.12`) |
| cień | `0.05` (`nav--light`: `0.16`; podstrony: `0.09`) | `0.12` (`nav--light`: `0.22`) |

**W hero pill ma glassmorphism, nie jest przezroczysty** (tak było przez chwilę 01.09.2026 — porzucone): **mocny blur już w stanie hero** (16px) przy **niskim ticie**, plus **świetlisty hairline** i **wewnętrzny highlight** na górnej krawędzi. To ten blur, nie tło, robi tu efekt szkła. **Gęstnieje dopiero po opuszczeniu sekcji hero**, w tym samym momencie co przełączenie `nav--light` (ten sam `navMidY`), więc gęstość szkła i kolor linków zmieniają się razem. Hero każdej strony JS znajduje przez `document.querySelector('#hero, #svc-hero, #me-hero')`.

**Jak to działa (`style.css` sekcja „Navigation — floating pill o STAŁYM rozmiarze" + blok nawigacji w JS każdej strony):**

- Rozmiar to **stałe custom properties na `#nav`** (`--nav-h`, `--nav-px`, `--nav-logo`, `--nav-cta-h`, `--nav-link-px`), zdefiniowane raz w CSS i **nigdy nie nadpisywane przez JS** — używane w CSS przez `calc(var(--nav-h) * 1px)`.
- **Szkło animuje JEDNA liczba — `--nav-glass-p` (0 = hero, 1 = po hero).** Reszta to *wartości brzegowe* obu stanów w CSS: `--nav-a-hero/-solid` (alpha tła), `--nav-line-a-hero/-solid` (obrys), `--nav-hl-a-hero/-solid` (inset highlight), `--nav-sh-a-hero/-solid` (cień); blur i saturate liczone wprost z `--nav-glass-p`. `.nav-bar` miesza je czterema `calc()`-ami (`--nav-mix-a`, `--nav-mix-line`, `--nav-mix-hl`, `--nav-mix-sh`). **Skutek: wariant `nav--light` (i override podstron, patrz niżej) ma własne brzegi bez dotykania JS** — inaczej ciemny tint musiałby interpolować RGB przez szarość i przy zmianie stanu mignąłby brudnym kolorem. Kolor obrysu jest rozbity na `--nav-line` (rgb) + alpha; dawne `--nav-border`, `--nav-alpha`, `--nav-shadow` i `--nav-blur` **już nie istnieją**.
- **Dodając nowy wariant kolorystyczny nav-a nadpisujesz tylko pary `*-hero` / `*-solid` na `#nav.twoja-klasa`** — JS zostaje nietknięty.
- **Jeden tween GSAP** na obiekcie `navGlass { g }` (`paintNavGlass`), ease `power2.out`, `duration 0.45`, bez naddatku — overshoot na tle/blurze wyglądałby jak błąd renderowania. Każde przejście tworzy nowy tween (poprzedni `kill()`). `g` jest dodatkowo klamrowane do `[0, 1]`, bo `--nav-glass-p` poza tym zakresem dałby ujemną alphę.
- Próg ma **histerezę**: włącza się gdy dół hero ≤ 60px i gaśnie dopiero powyżej 100px. Detekcja siedzi w `updateNav` (ten sam listener co `nav--light`) — celowo bez ScrollTrigger, żeby nav nie zależał od pluginu i działał identycznie na wszystkich 5 stronach.
- Gdy tweenem steruje GSAP, `#nav` dostaje klasę **`.nav--gsap`**, która **wyłącza CSS-owe `transition`** na `.nav-bar` (inaczej transition goniłoby tween).
- **Fallback bez GSAP / przy `prefers-reduced-motion`:** JS nie wpisuje inline zmiennej; gęstość szkła ustawia sama klasa `.nav--solid`, a przejście dowozi `transition` na `.nav-bar` zwykłym `ease`. Przy `prefers-reduced-motion` transition jest dodatkowo zerowany.
- **Czytelność w stanie hero:** tint 0.22–0.30 (na `index.html`) dalej przepuszcza tło sekcji, więc `#nav:not(.nav--solid)` dokłada delikatny `text-shadow` na logo i linki — jasną poświatę w wariancie domyślnym (pod „Kontakt" przewija się ciemny mockup telefonu), ciemną w `nav--light`. Na podstronach, gdzie tint jest wysoki (0.94), poświata i tak jest niepotrzebna, ale nieszkodliwa.

**Paleta (świadome odstępstwo od referencji „luxury real-estate"):** referencja ma ciemne szkło + kremowe CTA. Tu zostaje paleta marki, a szkło **adaptuje się do tła**: domyślnie jasne (`--nav-glass: 255,255,255`) z ciemnymi linkami, a nad ciemnymi sekcjami (`.nav--light`, sterowane `darkSectionIds`) ciemne (`10,16,30`) z jasnymi linkami i białym hamburgerem. Ciemne szkło `0.35` na jasnym hero index.html dawałoby biały tekst na prawie białym tle. Obrys w wariancie jasnym jest **grafitowy** (`--nav-line: 15,23,42`, alpha 0.07), nie biały — biały obrys znika na jasnym hero. Nad samym hero obrysu nie ma wcale (`--nav-glass-p: 0`).

**Nawigacja nad hero podstron ma ten sam jasny wariant co na `index.html`, ale w wersji BIAŁEJ, nie przymglonej (od 15.09.2026).** Hero na `oferta.html`, `proces.html`, `kontakt.html` i `omnie.html` jest niebieskie (`.svc-hero--case`), ale `svc-hero`/`me-hero` **nie są** w `darkSectionIds` — nav zostaje w domyślnym jasnym wariancie (ciemne logo/linki) zamiast przełączać się na `nav--light` (ciemne szkło, białe linki). Wcześniej każda podstrona z niebieskim hero dokładała je do `darkSectionIds`, żeby linki były czytelne na niebieskim tle — to nadal działało, ale dawało podstronom inny nav niż na stronie głównej.
  - **Sam jasny wariant to za mało nad niebieskim tłem.** Domyślny tint hero to `--nav-a-hero: 0.30` — nad białym hero index.html to wystarcza (tło i tak jest jasne), ale nad niebieskim `.svc-hero--case` dawało wyraźnie niebieskawy, przezroczysty pill, nie biały. Dlatego jest **osobny override tylko dla podstron**: `body[class] #nav { --nav-a-hero: 0.94; --nav-line-a-hero: 0.10; --nav-hl-a-hero: 0.45; --nav-sh-a-hero: 0.09; }` (sekcja „Navigation" w `style.css`, tuż po `#nav.nav--light`) — pill jest biały **już w stanie hero**, nie tylko po jego opuszczeniu. `body[class]` łapie każdą podstronę automatycznie: `offer-page`/`process-page`/`contact-page`/`aboutme-page` mają klasę na `<body>`, `index.html` ma `<body>` bez żadnej klasy, więc selektor go nie dotyka i strona główna zachowuje dawny przymglony wygląd. **Nowa podstrona nie wymaga osobnej reguły**, dopóki jej `<body>` ma jakąkolwiek klasę (konwencja z sekcji „Szablon podstron").
  - Nie koliduje to z `.nav--light`: ten wariant włącza się dopiero **po** opuszczeniu hero (bo `svc-hero`/`me-hero` nie ma w `darkSectionIds`), więc token `--nav-a-hero` z override'u nigdy nie jest odczytywany w tym samym momencie co tokeny `.nav--light`.
  - Pod hero, nad realnie ciemnymi sekcjami (np. `kontakt`/`faq`/`footer` na `kontakt.html`, `svc-strony`/`svc-design`/`svc-opieka` na `oferta.html`) `nav--light` włącza się jak wcześniej — te id zostały w `darkSectionIds`. Zmierzone w DevTools na `kontakt.html`: hero `rgba(255,255,255,0.94)` → po hero `rgba(10,16,30,0.86)` (`nav--light`) → powrót na górę znów `0.94`.

**Uwagi przy zmianach:**

- Logo zjechało z 64px do 42/34px — 64px nie mieści się w 80px pillu. `.logo-text` ma stabilny rozmiar (1.2rem desktop / 0.95rem mobile), żeby przy kolapsie nie skakał layout. Rozmiar zszedł z 1.6/1.15rem razem z przejściem wordmarku na wersaliki (uppercase jest szerszy o ~35% przy tej samej wielkości — patrz „Ważne decyzje projektowe").
- `.btn-nav-brand` ma **stałą wysokość** z `--nav-cta-h` (padding pionowy usunięty), a kółko ikony `--nav-cta-h − 14`.
- Linki: `0.9375rem`/`500` (referencja: 14–16px, waga 400–500) zamiast dawnych `1rem`/`600`.
- **Mobile (≤767px, od 15.11.2026): pasek nie jest pillem** — pełna szerokość, `top: 0`, `border-radius: 0`, tylko dolna linia (`.nav-wrapper` bez paddingu, `.nav-bar` `padding-inline: 16px`). Szkło działa bez zmian.
- **`#mobile-menu` to białe matowe szkło** (`rgba(255,255,255,0.82)` + `blur(24px) saturate(180%)`), ciemne linki, aktywna strona i hover **niebieskie** (żółty tekst na bieli ~1.5:1). Dotyczy też tabletu 768–1119px, gdzie działa hamburger.
- CTA jest widoczne od 560px w górę (poniżej `display: none`; przy dawnym progu 480px przycisk zasłaniał końcówkę wordmarku przy ~500px).
- **Hamburger przejmuje nawigację od 1119px w dół** (od 13.10.2026; wcześniej od 1023px — po dodaniu 5. linku „Blog” logo nachodziło na „Oferta” przy 1024px, przy 1120px odstęp ma ~36px). Osobne `@media (max-width: 1119px)` przed blokiem mobile. Przy 768–990px 4 linki pilla + wordmark + CTA się nie mieściły i logo nachodziło na linki (175px przy 768). Rozmiar pilla na tablecie zostaje desktopowy (80px) — skalę mobile zmienia dopiero `max-width: 767px`.
- Zmiana wysokości/paddingu pilla wymaga edycji **jednego miejsca**: `#nav` w `style.css` (desktop) + media query `max-width: 767px` (mobile) — te wartości nie istnieją już w JS, więc nie trzeba ich synchronizować z 5 plikami HTML.
- Zmiana wartości szkła wymaga edycji **dwóch miejsc**: tokenów `--nav-a-hero` itd. na `#nav`/`#nav.nav--light` w CSS i (jeśli zmienia się czas/ease tweena) `glassTween` w JS **każdej z 5 stron**. Cały blok nav-JS jest **bajt w bajt identyczny we wszystkich 5 plikach** — zmieniaj go skryptem, nie ręcznie.
- Nowa podstrona musi mieć hero o id `hero`, `svc-hero` albo `me-hero` — inaczej `navHero` będzie `null` i szkło spadnie na fallback „scrollY > 60" (czyli tło pojawi się już wewnątrz hero).
---

## Szablon podstron — `oferta.html` jest wzorcem

Strony statyczne **nie mają buildu ani include'ów** — każda podstrona to samodzielny plik HTML (Jekyll kopiuje je 1:1, bo nie mają front matter; include'y ma tylko blog, patrz „Blog (Jekyll)”). `oferta.html` jest **kanonicznym szablonem powłoki podstrony**: przy tworzeniu nowej podstrony (np. `blog.html`, `kontakt.html`, `polityka-prywatnosci.html`) **kopiuj z `oferta.html`** trzy współdzielone bloki i zmieniaj tylko treść między nimi.

**Bloki do skopiowania z `oferta.html` (1:1):**

1. **`<head>`** — struktura meta/SEO/fontów/`style.css`. Podmień tylko `<title>`, `<meta name="description">`, `og:*` i `<link rel="canonical">`. Zostaw inline-script `js`/`gsap-enhance`, `link` do fontów i `style.css`.
2. **Header** — `<nav id="nav">` (`.nav-wrapper` > `.nav-bar`: logo + `.nav-links-pill` + `.nav-actions` CTA/hamburger) **oraz** `#mobile-menu` tuż pod nim. Kopiuj oba razem.
3. **Footer** — `<footer id="footer" class="footer-section">` z całą zawartością (`.footer-top` brand+nav+social, `.footer-bottom`).
4. **Skrypty na dole** — bloki `<script>` GSAP/ScrollTrigger/Lenis CDN + IIFE animacji + główny `DOMContentLoaded` (nawigacja, hamburger, IntersectionObserver, smooth scroll). Sekcje specyficzne dla treści (np. akordeon `.svc-acc-head`) usuń, jeśli podstrona ich nie ma.

**Reguły przy kopiowaniu (łatwo o pomyłkę):**

- **Ścieżki root-relative:** `img/…`, `style.css`, logo `index.html`. Podstrony są w katalogu głównym, więc bez `../`. **Logo (nav + footer) NIE linkuje na `/`** — repo jest hostowane jako GitHub Pages project page (`stecudesign.github.io/lokalne-www/`), więc `href="/"` prowadzi do roota domeny (404), nie do repo. `href="index.html"` działa identycznie lokalnie i na Pages.
- **Linki do sekcji strony głównej z prefiksem `/#` — jednolite na wszystkich stronach:** `href="/#o-mnie"`, `/#blog`, `/#kontakt` (identycznie w nav i footer na `index.html` **oraz** podstronach). Link „Oferta" → `oferta.html`. Dzięki temu blok nav + `#mobile-menu` + footer-nav jest **identyczny** na każdej stronie (kopiuj 1:1). Na `index.html` obsługę `/#…` (smooth scroll bez przeładowania + scrollspy) zapewnia JS: `resolveSection` i handler smooth-scroll normalizują `/#sekcja` → `#sekcja`; handler łapie selektor `a[href^="#"], a[href^="/#"]`.
- **`darkSectionIds` w nav-JS jest per-strona:** lista id ciemnych sekcji, nad którymi nav ma białe linki (`nav--light`). Ustaw ją pod realne ciemne pasy danej podstrony (na `index.html`: `['o-mnie-v2','realizacje']`; na `oferta.html`: `['svc-seo','svc-responsywnosc','svc-analityka']`). Nowa podstrona bez ciemnych sekcji → pusta tablica `[]`. **Hero (`svc-hero`/`me-hero`) celowo NIE jest w tej liście na żadnej podstronie od 15.09.2026**, mimo że jego tło jest niebieskie — patrz „Nawigacja nad hero podstron" niżej.
- **Aktywna strona w nav — blok wspólny, kopiuj 1:1:** w nav-JS (tuż po `const nav`/`darkSectionIds`) jest snippet, który porównuje `location.pathname` z `href` linków i nadaje `.is-active` + `aria-current="page"` pozycji odpowiadającej bieżącej stronie (dopasowanie po nazwie pliku bez `.html`, więc działa i dla `/proces`, i dla `/proces.html`). Obejmuje pill (`.nav-links-pill a`) i `#mobile-menu` (z pominięciem CTA `.btn-primary`); linki z `#` pomija. Snippet jest **identyczny na wszystkich stronach, łącznie z `index.html`**. Styl: pill = `.is-active` (niebieski), mobile = `#mobile-menu a[aria-current="page"]` (żółty + podkreślenie).
- **Scrollspy nie istnieje** — nawigacja podświetla wyłącznie aktywną **stronę** (patrz punkt wyżej), nie sekcję. `updateNav` odpowiada tylko za `nav--solid` (gęstość szkła) i `nav--light`.
- **Header + footer trzymaj zsynchronizowane ręcznie** — zmiana w nav/footer musi trafić do `index.html`, `oferta.html` i wszystkich podstron (brak include'ów = brak automatycznej propagacji).

---

## Strona Oferta (`oferta.html`)

Plik `oferta.html` w katalogu głównym (URL `/oferta`). Jedna strona opisująca całą ofertę; 6 usług = te z „zajawki" na index.html (bento), każda w osobnym pełnoszerokościowym pasie z akordeonem. Ścieżki zasobów root-relative (`img/`, `style.css`).

**Motyw: jasny hero z siatką + naprzemienne pasy** — `<body class="offer-page">`. Hero jasny (gradient `#F0F4FF→#fff`) z **siatką („kratka") w tle** (`.svc-hero::before` = grid 54px w kolorze `rgba(37,99,235,0.09)`, maska radialna, żeby wygasała po bokach) + niebieska poświata u dołu (`::after`). Poniżej **6 pasów usług naprzemiennie ciemny/jasny** (`.svc-band--dark` / `.svc-band--light`): Strony internetowe (jasny), SEO (ciemny), Indywidualny design (jasny), Responsywność (ciemny), Opieka nad stroną (jasny), Analityka Google (ciemny) — od 16.11.2026 pierwszy pas pod hero jest jasny (wcześniej kolejność odwrotna; klasy `--rev`, czyli strona obrazka, bez zmian) — **kolejność i kolory wg faktycznego HTML**; zgadza się z `darkSectionIds` w nav-JS. Pas ciemny = `#0A1120` + radialne blue glow; pas jasny = `#F8FAFC`. Style w `style.css` w sekcji „PODSTRONA OFERTY — jasny hero z siatką + naprzemienne pasy" (po „REDESIGN PODSTRONY OFERTY"). Stara sekcja „MOTYW CIEMNY PODSTRONY OFERTY" (`body.offer-dark`) jest teraz **martwym kodem**.

**Sekcje szablonu (w kolejności):**

1. `#svc-hero .svc-hero.svc-hero--b.svc-hero--case` — **hero „case study" na pełnym niebieskim tle** (wariant wspólny dla **wszystkich podstron**: `oferta.html`, `proces.html`, `kontakt.html` i `omnie.html` — patrz sekcje tych stron; jasny wariant `--b` nie jest już nigdzie używany). **Proporcje wzorowane na `marceldigital.com/case-studies`** (zmierzone w DevTools: H1 102px, kolumny 579/709 px, mockup wychodzący poza kontener, karta wcięta pod mockupem). Layout 2 kolumny (grid `55fr / 45fr`, gap `clamp(2.5rem, 4.5vw, 4rem)`, `align-items: center`; na tablecie `48fr / 52fr`, żeby karta nie robiła się wąska): lewo badge + H1 + lead, prawo `.svc-hero-media` = pierścień + mockup + karta realizacji. Padding sekcji `14rem 0 5rem` (tablet `11rem / 5rem`, mobile `8.5rem / 5rem` + `gap: 4.5rem` w kolumnie). **Skrócone 06.11.2026** (wcześniej `17.5rem / 12rem` z celu „hero +20%”): przy 1440×900 hero miało 1004px, więcej niż ekran, i nic nie sygnalizowało dalszej treści. Teraz 836px na 1440 (spod hero wystaje ~64px pierwszego pasa), 657px na 900, 870px na 375×812. **Sufit dla górnego paddingu robi pierścień**: ma `top: -124px` względem kolumny medialnej, więc przy `14rem` jego górna krawędź wypada na 100px, tuż pod navem (dół pilla 104px) — mniejszy padding wsuwa pierścień pod nav. Wysokość sekcji wyznacza kolumna medialna (na 1440 ~532px). `omnie.html` ma własny padding i wysokość z portretu (987px) — tej zmiany nie dotyczy.
   - **Tło:** płaskie `var(--color-blue)`; `::before` (kratka) i `::after` (poświata) wyłączone przez `content: none`.
   - **H1:** dwie linie zamiast `<br>` + akcentu kolorem — `.svc-hero-h1-l1` (`font-weight: 300`) nad `.svc-hero-h1-l2` (`font-weight: 800`), obie białe. **Akcent robi grubość, nie kolor** (na niebieskim tle niebieski akcent byłby niewidoczny), więc `.svc-hero-h1-accent` nie jest tu używany. Rozmiar `clamp(2.35rem, 5vw, 4.5rem)` (72px na 1440), `line-height: 1.08`, `letter-spacing: -0.03em`.
   - **⚠️ Metryka, która decyduje o „powietrzu" w tym hero — `prześwit tekst → pierścień`.** Nie paddingi. Referencja ma tu **201px**, bo „Case Studies" to dwa krótkie słowa i najdłuższa linia zajmuje **65%** kolumny. Nasza fraza ma 18 znaków na linię, więc przy 78px zajmowała **98%** kolumny i zostawiała **18px** do pierścienia — stąd wrażenie ścisku. Wzór: `prześwit = (szer. kolumny − ink najdłuższej linii) + gap − wcięcie pierścienia`. Aktualnie: `(720 − 643) + 67 − 6 ≈ 138px`. **Zanim podbijesz rozmiar H1 albo zmienisz treść, przelicz to** — Inter 300 potrzebuje ok. `8.9 × font-size` px na „Kompleksowa oferta" przy trackingu −0.03em. Sprawdzenie na żywo: zmierz `Range.getBoundingClientRect()` na `.svc-hero-h1-l1` i porównaj z `.svc-hero-ring`. Przy tej treści sufit to ~72px; **większy nagłówek wymaga krótszej frazy, nie innych marginesów.**
   - **Pierścień** `.svc-hero-ring` — inline SVG (`circle` + `stroke-dasharray 452 114` + gradient żółty→pomarańczowy), nie CSS-owa maska: `radial-gradient` w `mask` liczy stopy względem `farthest-corner`, więc ring z `conic-gradient` + maski renderował się jako pełne koło. Wymiary/offsety w `%` szerokości kolumny (`width: 49%`, `left: -1%`), żeby relacja pierścień↔mockup skalowała się płynnie; `top: -76px` daje prześwit pod pływającym navem. `left` bliskie zeru jest celowe — każdy ujemny procent zjada prześwit do nagłówka (patrz wzór wyżej).
   - **Mockup** `.svc-hero-device` — **kadr ze zdjęciem** (`img/szkolaplywaniamockup-laptop.webp`, 1254×1254, MacBook Pro na słupku startowym, basen w tle). Kontener ma `border-radius: 24px` + `box-shadow`, obraz `aspect-ratio: 7/5` (`4/3` na mobile), `object-fit: cover`, `object-position: 50% 42%` (kadr wycentrowany na laptopie — przy 50% 50% ucinało górę ekranu). `width: 100%` **plus** `margin-left: 17%` → element jest szerszy niż zostawione mu miejsce i **wychodzi poza kontener w prawo** (przycina go `overflow: hidden` na `.svc-hero`) — przy kadrze `cover` to wygląda na celowe wyjście poza ramę. `width: 100%` jest obowiązkowe: bez niego `width: auto` bloku wchłania margines i mockup tylko się zwęża. **Uwaga przy podmianie na wycinek z alfą** (np. `oferta-hero-laptop.webp`): wtedy trzeba zdjąć `radius`/`box-shadow`/`object-fit`, dać cień przez `filter: drop-shadow` na `img` i zejść z `margin-left` do ~2%, bo `overflow: hidden` utnie sylwetce prawą krawędź i będzie to wyglądać na błąd.
   - **Karta** `.svc-hero-case` — **zwykły `<div>`, nie link** (był `<a href="#realizacje">` z żółtą strzałką w rogu; usunięte na życzenie). Nie ma więc `:hover`, `transition` ani `text-decoration` — nic nie sugeruje klikalności. `width: 72%`, `margin: -4.35rem 0 0 24%` → jest **węższa od mockupu i wcięta względem jego lewej krawędzi** (24% = 17% offsetu mockupu + 7% wcięcia) i wjeżdża pod kadr. Padding `1.75rem 1.75rem 1.875rem` — **symetryczny po zdjęciu strzałki**; wcześniej prawy padding wynosił `5.75rem` wyłącznie po to, żeby zrobić jej miejsce (analogicznie w media queries: `4.5rem`/`4rem` → `1.35rem`). Tło pełne `var(--color-blue)` (przezroczyste jak na referencji przepuszczałoby zdjęcie), obrys `rgba(255,255,255,0.42)`, radius 20px, tytuł `1.5rem`, opis `1rem`.
   - **Przyciski hero na telefonie (16.11.2026):** szerokość 1:1 jak na `index.html` — żółty `width: 204px`, obrys `188px` (zmierzone `.btn-hero-brand`/`.btn-hero-ghost` na 375). Dopisek „ o Twojej stronie” siedzi w `.svc-hero-btn-more`, ukrytym wizualnie poniżej 768px (zostaje w nazwie dostępnej), więc na telefonie widać „Porozmawiajmy →”. Zmiana przycisków na index.html = przelicz te szerokości.
   - **Treść karty (25.09.2026): opis usługi, nie projektu** — tytuł „Od szkicu do gotowej strony” (`<p class="svc-hero-case-title">`, nie nagłówek — inaczej 6 usług pod nim czytało się jak podrozdziały karty). Wcześniej karta opisywała Szkołę Pływania Aqua i jej „efekt” u klienta, a to projekt koncepcyjny (PRODUCT.md: nie fabrykujemy wyników).
   - **Kadr w hero:** `img/szkolaplywaniamockup-laptop.webp` (koncepcja strony szkoły pływania) — laptop z ekranem strony, basen w tle, bez telefonu. Slider `#realizacje` na index.html używa oryginału `szkolaplywaniamockup.webp` (laptop + telefon). Uwaga: drobny tekst na ekranie (menu, przyciski) jest przegenerowany przez model i częściowo bełkotliwy — w docelowym rozmiarze nieczytelny, ale przy powiększeniu widać.
   - **Nav:** hero jest niebieski, ale `'svc-hero'` **nie jest** w `darkSectionIds` — nad hero nav ma jasny wariant, tak samo jak na `index.html` (patrz „Nawigacja nad hero podstron" w sekcji Nawigacja). `darkSectionIds` obejmuje tylko realne ciemne pasy poniżej.
2. **6× `.svc-band`** (`scroll-margin-top: 40px` — kotwice `oferta.html#svc-…` nie lądują pod navem; nazwy usług to **H2** `.svc-block-h3` — klasa zachowała historyczną nazwę) (id `svc-seo`, `svc-strony`, `svc-design`, `svc-responsywnosc`, `svc-opieka`, `svc-analityka`) — każdy pas ma jeden `.svc-block` (grid 2 kol; `.svc-block--rev` = obraz z lewej dla pasów jasnych). Tekst: `.svc-block-num` + `.svc-block-h3` + `.svc-block-desc` + **akordeon** `.svc-accordion` z 3 pozycjami „co obejmuje" (`.svc-acc-item`, pierwsza `.is-open`; panel przez `grid-template-rows 0fr→1fr` — **domyślnie rozwinięty, zwijany tylko pod `html.js`** (bez JS nie da się go otworzyć), zamknięty ma `visibility: hidden` z opóźnieniem 0.35s, żeby czytnik ekranu nie czytał treści przy `aria-expanded=false`; `aria-controls` + `id` paneli nadaje JS (na `oferta.html` i `kontakt.html`), chevron-down obraca się o 180° + niebieskie kółko). **Bez tagów** (`.svc-tag` usunięte). Obraz `.svc-block-visual` z ilustracją Higgsfield (`img/oferta-*.webp`, minimal flat, paleta marki) — **ten sam język wizualny co `proces-*.webp`** (płaski front-on, off-white tło, navy/niebieski/żółty); przy podmianie któregokolwiek obrazka trzymaj oba sety spójne.
3. `.svc-cta` — baner: ciemna navy karta `.svc-cta-card` (radius 28px, granatowy gradient + jasna krawędź `inset 0 1px 0`; **bez niebieskiej poświaty** — `.svc-cta-glow` usunięte 26.09.2026 jako ozdobnik „reflektor”) z H2 + żółty `btn-primary`.
4. `#realizacje .svc-work` — tło `#F8FAFC`, etykieta „Portfolio”, H2 **„Przykładowe projekty”**, podtytuł wprost mówi, że to koncepcje (`text-wrap: balance`). Siatka 3 kart `.svc-work-card` (thumb + nazwa; tagi branżowe `.svc-work-meta`/`-tags`/`-tag` usunięte 06.10.2026 na życzenie, razem z CSS). **Karty to nieklikalne `<article>`, nie linki** (25.09.2026): wcześniej były to `<a href="#">` z „Zobacz stronę ↗” — martwe linki do nieistniejących stron, a kliknięcie rzucało błąd JS. Hover (lift + zoom miniatury) usunięty razem z linkiem, bo sugerował klikalność. **To projekty koncepcyjne, nie wdrożenia (PRODUCT.md) — nie podpinaj „Zobacz stronę”, dopóki nie ma prawdziwej strony do pokazania.**
5. `.footer-section` — reuse z index.html.

> Sekcja opinii (`.testi-section`) została **usunięta** z oferta.html (CSS `.testi-*` pozostał jako martwy kod).

**Ścieżki zasobów:** root-relative — `img/`, `style.css` (plik jest w katalogu głównym)

**Nawigacja:** linki w nav i footer zawierają `/#section` (prefix ukośnikiem do roota)

**Nav JS:** `updateNav` wymusza `nav--light` gdy scroll nad pasem ciemnym — `darkSectionIds = ['svc-seo','svc-responsywnosc','svc-analityka']` (bez `'svc-hero'` — patrz „Nawigacja nad hero podstron"). Akordeon: klik na `.svc-acc-head` toggluje `.is-open` (zamyka pozostałe w tym samym `.svc-accordion`).
>
> **⚠️ Bezpieczny margines w grafikach pasów (łatwo się na tym przejechać).** `gsap.set(img, { scale: 1.12 })` + hover `1.16` + parallax `yPercent 5→-5` sprawiają, że obraz jest **zawsze** przycięty: ~6,9% z każdego boku i do ~11% z góry albo z dołu (skrajne stany parallaxu). Wniosek: **każda grafika w `.svc-block-visual` musi mieścić istotną treść w centralnych ~86% szerokości i ~77% wysokości.** Płaskim ilustracjom `oferta-*.webp` to nie przeszkadza (mają duże puste marginesy), ale zdjęcie dociśnięte do krawędzi obiektów zostanie obcięte — tak stało się przy pierwszej wersji `oferta-strony-foto.webp`. Przy podmianie grafiki sprawdź to na realnych transformach, a nie z wyzerowanym `transform` — inaczej problem nie wyjdzie na zrzucie. Szybki test: wymuś `transform: scale(1.16) translateY(±5%)` na `.svc-block-img` i zobacz, czy nic nie ucieka poza kadr.

**Animacje GSAP pasów usług (`oferta.html`).** Analogicznie do index.html: GSAP + ScrollTrigger + Lenis z CDN na dole strony, klasa `.gsap-enhance` dodawana synchronicznie w `<head>`, zdejmowana przez JS gdy brak GSAP / `prefers-reduced-motion` (treść zostaje statycznie widoczna). Osobny `<script>` IIFE ze **spięciem Lenis z tickerem GSAP** oraz `gsap.matchMedia()`:
> - **Desktop/tablet (`min-width: 768px`)** — *alternating reveal* per pas (`ScrollTrigger` na `.svc-block`, `start: 'top 78%'`, `once`), `ease: power3.out`. Tekst wjeżdża od swojej strony: pasy ciemne (tekst z lewej) `x:-30, y:30`, pasy jasne `.svc-block--rev` (tekst z prawej) `x:+30, y:30`. Kolejność timeline: **numer/label** (`y:12`, `letter-spacing 0.16→0.02em`) → **H3** (`y:40`) → **opis** (`y:24`) → **`.svc-acc-item` stagger 0.1**; `.svc-block-visual` w tym samym timeline `x:±60, y:30, scale:0.94→1, rotation:±1.5°→0`, `duration:1`. Po revealu `clearProps: 'transform'` na tekstach (żeby działał CSS accordionu). **Parallax** grafiki: osobny scrub-`ScrollTrigger` na `.svc-block-img` (`yPercent 5→-5`, `start: 'top bottom'`, `end: 'bottom top'`); baza `scale:1.12` żeby ruch nie odsłaniał krawędzi w kadrze `overflow:hidden`. **Hover** grafiki (`scale 1.12↔1.16`) sterowany GSAP-em (`gsap.quickTo`) — komponuje się z parallaxem, bez konfliktu transformów.
> - **Mobile (`max-width: 767px`)** — lżej: tylko `opacity + y` (numer/H3/opis `y:24`, akordeon `y:20` stagger 0.08, grafika `y:30`), **bez `x`, `scale`, `rotation` i bez parallaxu**.
>
> **Audyt 26.09.2026:** hero **bez `.fade-up`** (H1 i kadr LCP widoczne od pierwszego renderu, kadr z `fetchpriority="high"` + `srcset` 800/1254), GSAP/ScrollTrigger/Lenis z `defer`, a IIFE animacji pasów startuje w `DOMContentLoaded`. Warunek mobile w `gsap.matchMedia` to **`(max-width: 767.98px)`**, nie `767px` — przy ułamkowej szerokości 767,x żaden warunek nie pasował, a CSS pod `.gsap-enhance` zostawiał treść 6 pasów na `opacity: 0`. Treść w `<main id="main" tabindex="-1">` (hero → projekty) + `.skip-link`; twarde spacje w `<main>`; ilustracje pasów `alt=""` (nagłówek H2 niesie treść); miniatury projektów z `srcset` 640/960/1254 jak na index. `.svc-block-visual` bez `box-shadow` (zostały obrys + wewnętrzny pierścień). Z `style.css` usunięte martwe: kratka/poświata `.svc-hero::before/::after`, maski kratki i jasny gradient bazowego `.svc-hero`.
>
> **Wydajność:** animowane wyłącznie `transform` + `opacity` (`force3D`), `will-change: transform` tylko na `.svc-block-img`. Stany początkowe (`opacity:0`) chowane w CSS pod `html.gsap-enhance body.offer-page .svc-band …` (sekcja „Stany początkowe animacji GSAP (podstrona oferty)" w `style.css`); wrapper `.svc-block.fade-up` zneutralizowany (`opacity:1; transform:none`), a CSS-owy `transition`/`:hover` na `.svc-block-img` zdjęty (transform grafiki należy do GSAP). `@media (prefers-reduced-motion: reduce)` un-hide jako zabezpieczenie zanim JS zdejmie klasę. Pozostałe `.fade-up` na podstronie (hero, CTA, realizacje) dalej obsługuje `IntersectionObserver`.

**Klasy CSS podstron (prefiksy `svc-`, `testi-`):** `.svc-hero`, `.svc-hero--b`, `.svc-hero--case`, `.svc-hero-inner`, `.svc-hero-label`, `.svc-hero-h1`, `.svc-hero-h1-l1`, `.svc-hero-h1-l2`, `.svc-hero-h1-accent`, `.svc-hero-media`, `.svc-hero-ring`, `.svc-hero-device`, `.svc-hero-case`, `.svc-hero-case-title`, `.svc-hero-case-desc`, `.svc-hero-sub`, `.svc-hero-actions`, `.svc-section`, `.svc-services-grid`, `.svc-service-card`, `.svc-service-icon`, `.svc-service-title`, `.svc-service-desc`, `.svc-service-btn`, `.svc-block`, `.svc-block--rev`, `.svc-block-text`, `.svc-block-num`, `.svc-block-h3`, `.svc-block-desc`, `.svc-block-visual`, `.svc-block-img`, `.svc-accordion`, `.svc-acc-item`, `.svc-acc-head`, `.svc-acc-title`, `.svc-acc-chevron`, `.svc-acc-panel`, `.svc-acc-panel-inner`, `.svc-tags`, `.svc-tag`, `.svc-cta`, `.svc-cta-card`, `.svc-cta-glow`, `.svc-cta-h2`, `.svc-cta-btn`, `.svc-work`, `.svc-work-header`, `.svc-work-label/h2/sub`, `.svc-work-grid`, `.svc-work-card`, `.svc-work-thumb`, `.svc-work-meta`, `.svc-work-tags`, `.svc-work-tag`, `.svc-work-name`, `.testi-section`, `.testi-header`, `.testi-label`, `.testi-h2`, `.testi-nav`, `.testi-nav-btn`, `.testi-nav-btn--active`, `.testi-track`, `.testi-card`, `.testi-stars`, `.testi-quote`, `.testi-foot`, `.testi-author`, `.testi-avatar`, `.testi-author-info`, `.testi-name`, `.testi-role`, `.testi-date`

> **Uwaga:** stare klasy podstrony (`.offer-hero*`, `.offer-benefits*`, `.offer-cta*`, `.feat-*`) pozostały w `style.css` jako martwy kod po redesignie — do usunięcia przy sprzątaniu (nie są używane przez index.html).

---

## Strona Kontakt (`kontakt.html`)

Plik `kontakt.html` w katalogu głównym (URL `/kontakt`), zbudowany na szablonie podstron (`oferta.html`, patrz sekcja „Szablon podstron"): współdzielony `<head>`, header (`nav` + `#mobile-menu`), footer i skrypty. **Wszystkie linki „Kontakt" oraz CTA konsultacji** (`btn-nav-brand`, `btn-footer-cta`, mobile CTA, `svc-cta-btn`, dawne `#kontakt` w sekcji O mnie na index) w `index.html` i `oferta.html` prowadzą teraz do `kontakt.html` (wcześniej martwe `/#kontakt`).

**Motyw: jasny hero + ciemna reszta** — `<body class="contact-page">`, tło body `#080C14`. **Hero to ten sam komponent co na `oferta.html`** — `.svc-hero.svc-hero--b` bez żadnych nadpisań (gradient `#F0F4FF→#fff` + niebieska kratka + poświata, badge + H1 + lead), więc header renderuje się identycznie jak na oferta (jasna pigułka nav, ciemne linki). Poniżej sekcje Kontakt i FAQ ciemne. Layout inspirowany referencją (wielki hero + 2 kolumny dane/formularz + FAQ w akordeonie), przełożony na markę (Inter, niebieski/żółty). Ciemne są dopiero sekcje pod hero (łącznie z granatowym footerem), dlatego nav-JS ma `darkSectionIds = ['kontakt','faq','footer']` (bez `'svc-hero'` — patrz „Nawigacja nad hero podstron"), więc nav ma jasne linki nad hero i ciemne dopiero od sekcji `#kontakt` w dół.

**Sekcje (w kolejności):**

1. `#svc-hero .svc-hero.svc-hero--b.svc-hero--case` — **pełny reuse hero „case" z `oferta.html`** (żadnych nadpisań w sekcji „PODSTRONA KONTAKT"): dwuliniowy H1 (`.svc-hero-h1-l1` 300 „Porozmawiajmy" nad `.svc-hero-h1-l2` 800 „o Twoim projekcie") + `.svc-hero-b-lead`, a po prawej `.svc-hero-media` = pierścień + kadr `img/kontakt-hero.webp` + karta „Odpowiadam tego samego dnia". **Bez badge’a i bez akcentu kolorem** — jak na oferta.html akcent robi grubość fontu. Hero jest niebieskie, ale `'svc-hero'` **nie jest** w `darkSectionIds` — nad hero nav ma jasny wariant jak na `index.html`. Zmierzone na 1440: wysokość 1003px (identycznie jak oferta), prześwit H1 → pierścień 125px (linia 2). Dawny `.contact-hero*` (wielki uppercase H1) został **usunięty** ze `style.css`.
2. `#kontakt .contact-section` — grid 2 kol (`.contact-grid`). Lewo: `.contact-h2` + `.contact-list` z wierszami `.contact-row` (ikona `.contact-row-icon` + tekst, rozdzielone `border-top`; `a.contact-row` klikalne — email `mailto:`, telefon `tel:`, adres statyczny `.contact-row--static`). Prawo: karta `.contact-form-card` (`#0F1626`) z `.contact-form-title` + polami `.contact-field`/`.contact-label`/`.contact-input`/`.contact-textarea` + żółty `.btn-primary.contact-submit` + `.contact-form-note` (status). **Dane fejkowe:** tel `+48 512 340 118`, adres `ul. Kwiatowa 8/3, 30-002 Kraków`; email `kontakt@lokalnewww.pl`.
3. `<hr class="contact-rule contact-rule--wrap">` — linia podziału w szerokości kontenera. **Szerokość liczona `calc()`-iem** (`width: calc(100% - 3rem)`, `max-width: calc(1440px - 3rem)`), żeby zgadzała się z content-boxem `.max-w-container.px-6`. Wcześniej było `width: 100%` + `padding: 0 1.5rem` + `box-sizing: content-box`, czyli **viewport + 48px → cała strona kontaktu przewijała się poziomo o 48px na każdej szerokości** (naprawione 01.09.2026). Nie wracaj do paddingu na tym elemencie.
4. `#faq .contact-section.contact-faq` — grid 2 kol: lewo `.contact-h2`; prawo **akordeon reużyty z oferty** (`.svc-accordion` / `.svc-acc-*`, pierwszy `.is-open`) — ciemne warianty przez `body.contact-page .svc-acc-*`. 6 pytań o tworzenie stron WWW (koszt, czas, treść/zdjęcia, Google, samodzielna edycja, po wdrożeniu). Obsługuje go ten sam handler `.svc-acc-head` co na oferta.html.

**Formularz:** front-end only (brak backendu) — ⚠️ **potwierdzenie „Wiadomość została przyjęta” jest dziś nieprawdziwe**, wiadomość nigdzie nie trafia (audyt 26.09.2026, P0 — czeka na decyzję o wysyłce: Formspree/endpoint/mailto). Walidacja jest własna, nie natywne dymki: pole z błędem dostaje `aria-invalid="true"` + czerwony obrys, a komunikat trafia do `<p class="contact-error" id="<pole>-err" hidden>` powiązanego przez `aria-describedby`; fokus idzie na pierwsze błędne pole, a błąd znika przy poprawieniu pola (`input`). Treść komunikatów w `fieldError()`. Nad polami `.contact-form-hint` „Wszystkie pola są wymagane.”, pod przyciskiem `.contact-form-privacy` (informacja o celu przetwarzania danych — link do polityki prywatności dopisać, gdy strona powstanie). Placeholdery `rgba(255,255,255,0.55)` (0.32 dawało 2.8:1). Karta formularza bez `box-shadow`.

**Audyt 26.09.2026:** hero bez `.fade-up`, kadr `srcset` `kontakt-hero-800.webp` (27 KB) / oryginał 1254 + `fetchpriority="high"`; skrypty z `defer`, IIFE Lenis w `DOMContentLoaded`; `<main id="main">` (hero → FAQ) + `.skip-link`; tytuł karty hero to `<p>`, nie `<h2>`; spacja przed `<br>` w `.contact-h2` (bez niej czytnik czytał „Napiszdo mnie”); FAQ neutralnie płciowo („Czy samodzielnie zmienię treść na stronie?”); twarde spacje w `<main>`; mniej półpauz w treści. **Telefon i adres to nadal placeholdery — zostawione świadomie do czasu publikacji.**

**Klasy CSS strony kontakt (prefiks `contact-`):** `.contact-page`, `.contact-rule` (+ `--wrap`), `.contact-section`, `.contact-faq`, `.contact-grid`, `.contact-col`, `.contact-h2`, `.contact-list`, `.contact-row` (+ `--static`), `.contact-row-icon`, `.contact-form-wrap`, `.contact-form-card`, `.contact-form-title`, `.contact-field`, `.contact-label`, `.contact-input`, `.contact-textarea`, `.contact-submit`, `.contact-form-note`, `.contact-faq-col`. Style w `style.css` w sekcji „PODSTRONA KONTAKT" (koniec pliku).

---

## Strona O mnie (`omnie.html`)

Plik `omnie.html` w katalogu głównym (URL `/omnie`), zbudowany na szablonie podstron (`oferta.html`): współdzielony `<head>`, header (`nav` + `#mobile-menu`), footer i skrypty. **Wszystkie linki „O mnie"** w nav i footer (`index.html`, `oferta.html`, `kontakt.html`, `omnie.html`) prowadzą do `omnie.html` (wcześniej `/#o-mnie` → mini-sekcja na stronie głównej, która dalej istnieje jako `#o-mnie-v2`, ale nie jest już celem nav).

**Motyw: niebieskie hero „case" + jasna reszta** — `<body class="aboutme-page">`. Hero korzysta z klas `oferta.html` (`.svc-hero.svc-hero--b.svc-hero--case`, pełne niebieskie tło), ale jest **rozebrany do dwóch elementów**: dwuliniowy H1 + lead po lewej, przycięty wycinek postaci po prawej. **Nie ma badge’a, CTA, pierścienia, kadru ani karty realizacji** — wszystkie usunięte z HTML. Hero jest niebieskie, ale `darkSectionIds = []` — nad hero nav ma jasny wariant jak na `index.html`, a że reszta strony jest jasna, nav zostaje jasny na całej stronie. Reszta strony jasna. Persona: **Paweł, freelancer od stron dla lokalnych firm**. Sekcje pod hero wzorowane na referencjach (misja + „dlaczego ja" + numerowana lista), przełożone na markę (Inter, niebieski/żółty).

**Sekcje (w kolejności):**

1. `#me-hero .svc-hero.svc-hero--b.svc-hero--case` — kratka i poświata wyłączone przez `content: none`, tło płaskie `var(--color-blue)`. Lewo: H1 w dwóch liniach (`.svc-hero-h1-l1` 300 „Cześć, jestem Paweł." nad `.svc-hero-h1-l2` 800 „Tworzę strony WWW" — akcent robi **grubość, nie kolor**) + lead `.svc-hero-b-lead` z akcentem w `<strong>`: **biały 700 + żółte podkreślenie 3px** (od 25.09.2026). Żółty TEKST na `--color-blue` ma 3.4:1 — poniżej WCAG AA dla 18px — więc żółty przeszedł do dekoracji, której próg kontrastu tekstu nie dotyczy. Prawo `.svc-hero-media` → `.svc-hero-device.svc-hero-device--portrait` z wycinkiem postaci. **Świadomie NIE ma tu:** badge’a `.svc-hero-label`, CTA, pierścienia `.svc-hero-ring` i karty `.svc-hero-case` — hero to nagłówek plus postać.
   - **Wycinek leży wprost na niebieskim tle**, bez panelu, ramki i radiusu: `--portrait` zeruje tło/radius/cień/overflow z `.svc-hero-device`. Sylwetkę od tła oddziela **podwójny `drop-shadow`** (szeroki „na podłogę" + krótki przy krawędziach) — bluza postaci jest ciemniejszym niebieskim niż tło, więc bez cienia zaczyna się w nim rozpływać. **Przy podmianie zdjęcia sprawdź ten kontrast**; wcześniejsza wersja rozwiązywała to jasnym panelem pod postacią (usunięty).
   - **Kadr: górne 90% oryginału.** `aspect-ratio: 2274 / 2489` (= `2274 / (2766 × 0.90)`) + `object-fit: cover` + `object-position: 50% 0` obcina sam dół. Progi zmierzone linijką procentową na PNG: iPad kończy się na **~88%**, ręka w kieszeni zaczyna się na **~92%**, spodnie na **~93%** — 90% wycina rękę i spodnie, zostawiając iPadowi 2% zapasu. **Zmiana zdjęcia => zmierz progi od nowa** (najszybciej: tymczasowa strona z obrazkiem i liniami co 2% wysokości, zrzut w DevTools). `object-fit` kadruje sam z siebie, więc kontener nie potrzebuje `overflow: hidden`.
   - **Linia cięcia siada na dolnej krawędzi sekcji** — `padding-bottom: 0` + `body.aboutme-page .svc-hero-media { align-self: end }`. Dzięki temu ucięta sylwetka czyta się jak kadr, a nie jak przypadkowe ucięcie; cień poniżej przycina `overflow: hidden` z `.svc-hero`.
   - **Skala postaci:** `width: 104%` z `margin-left: -4%` (tablet `116% / -16%`, mobile `100% / 0`) — ramka **rośnie w lewo**, bo w prawo wyszłaby poza viewport przy 1440. Do 06.11.2026 było `124% / -24%` (hero 987px, wyższe niż ekran 900px).
   - **Wysokość hero dobrana do `oferta.html`** (833px vs 836px na 1440, od 06.11.2026): sekcję wyznacza ramka portretu (~721px) plus sam górny padding `7rem` (tablet `6.5rem`, mobile `7.5rem`). Tablet 900px: 625px, telefon 375: 744px. Zmiana szerokości portretu zmienia wysokość ramki → **przelicz padding**, nie zgaduj.
   - **Rozmiar H1 limituje prześwit do pierścienia** (ta sama metryka co na oferta): linia 2 ma ~10.03em ink (Inter 800, „WWW" jest szerokie), więc przy kolumnie 687px i foncie 57.6px zostaje ~116px do pierścienia. Dłuższa fraza („Projektuję strony WWW") zostawiała ~58px — stąd `clamp(2.2rem, 4vw, 3.6rem)` + osobne capy dla tabletu (`3.6vw`), mobile (`7.6vw`) i ≥1920px (`57px` — cap w px, bo to ograniczenie geometryczne, nie skala typografii). **Zmiana treści H1 = przelicz ink w DevTools** (`Range.getBoundingClientRect`).
2. `#me-mission .me-mission` — `.me-mission-top` (grid: `.me-mission-text` duży akapit z `<strong>` w kolorze navy). Niżej `.me-mission-lower` — jedno szerokie zdjęcie 16:9 `.me-mission-photo.me-mission-photo--wide` `img/omnie-koduje.webp` (kodowanie strony w domowym biurze, klimat jak referencja). **Karta statystyki `.me-statcard` (+20% z mini wykresem `.me-bars`) usunięta z HTML — klasy `.me-statcard*`/`.me-bar*` pozostały w `style.css` jako martwy kod.**
   - **Eyebrow „O MNIE" usunięty (18.09.2026).** Klasa `.me-eyebrow` została usunięta 26.09.2026 razem z ostatnim użyciem w `#me-why`. Po usunięciu spanę akapit został jedynym dzieckiem `.me-mission-top`, więc ma teraz jawne `grid-column: 2` — bez tego auto-placement wrzuciłby go do wąskiej pierwszej kolumny (`0.7fr`). **Oba breakpointy (`max-width: 767px` i `768–1023px`) przestawiają grid na 1 kolumnę i MUSZĄ resetować to na `grid-column: 1`**, inaczej powstaje kolumna implicit i tekst ściska się do prawej. Lewa kolumna jest teraz pusta — to celowe, trzyma editorialne wcięcie akapitu.
   - **Reveal wipe: słowa rozjaśniają się kolejno wraz ze scrollem.** Osobny IIFE w `omnie.html` dzieli akapit na słowa i animuje ich `opacity` `0.22 → 1` przez `ScrollTrigger` ze `scrub: 0.4` (`start: top 78%`, `end: bottom 40%`). `duration: 1.2` przy `stagger: 0.4` daje nakładanie się — kilka słów rozjaśnia się naraz, więc czyta się to jak fala, nie jak zapalanie pojedynczych żarówek. Historia progów: `bottom 55%` dawało 388px scrolla (zbyt gwałtowny wipe), `bottom 20%` 696px — ale wtedy przy akapicie w środku ekranu ostatnie słowa miały ~0.12–0.5 opacity w trakcie czytania (audyt 25.09.2026). Od audytu 26.09.2026: minimum `0.35` (przy 0.22 nierozjaśnione słowa miały ~1.4:1) i `end: bottom 50%` — wyższe minimum spłaszcza kontrast fali, więc krótsza fala nie wygląda już jak gwałtowny wipe. Długość fali na 1440 **nie była jeszcze zmierzona**.
   - **Podział na słowa idzie po węzłach tekstowych (`TreeWalker`), nie po `innerHTML`** — w akapicie są `<strong>`, które muszą przetrwać. `split(/(s+)/)` z grupą przechwytującą zachowuje spacje jako osobne węzły, więc łamanie wierszy nie zmienia się ani o piksel. Sprawdzone: `textContent` po podziale jest identyczny z oryginalnym, a `<strong>` mają w środku własne `.rw-word`.
   - **Stan początkowy (przygaszone słowa) celowo NIE siedzi w CSS.** Gdyby CDN z GSAP nie odpowiedział, akapit zostałby na zawsze wyszarzony. Bez GSAP albo przy `prefers-reduced-motion` IIFE robi wczesny `return` i **w ogóle nie dzieli tekstu** — zweryfikowane na kopii strony bez GSAP: zero `.rw-word`, `opacity: 1`. To odwrotność konwencji `.gsap-enhance` używanej gdzie indziej w projekcie i jest to świadome.
   - `.fade-up` zdjęte z `.me-mission-top` — reveal słów przejął animację wejścia tego bloku, dwie na raz robiły mętny efekt.

3. `#me-why .me-why` — **„Dlaczego warto pracować ze mną"**: wyśrodkowany nagłówek `.me-why-head` (`.me-why-h2` z akcentem `.me-why-h2-accent` + `.me-why-sub`) + `.me-why-grid` (3 kol) z 9× `.me-why-card` (ikona w kolorowym boksie `.me-why-icon` + warianty `--amber/--navy/--green` cyklicznie, `.me-why-card-title`, `.me-why-card-desc`). Karta: białe tło + `border`, hover = lift `translateY(-4px)` + `shadow-lg` + niebieski border, ikona `scale(1.08) rotate(-3deg)`. Animacja wejścia przez `.fade-up` (IntersectionObserver) ze staggerem kolumnowym `transition-delay` 0/90/180ms. **Od 26.09.2026 6 kart, bez hovera** (usunięte „Nie boję się wyzwań”, „Nowoczesne podejście” — ogólniki bez dowodu — i „Wsparcie po wdrożeniu”, dubel punktu 04 listy `#me-approach`; lift/cień/skala ikony zdjęte, bo karty nie są klikalne). Paleta marki.
4. `#me-approach .me-sol` — `.me-sol-h2` + `.me-sol-grid` (lewo `.me-sol-photo` `img/omnie-kodowanie-*.webp`, kadr `object-position: 50% 50%`; prawo `.me-sol-list` `<ol>` z `.me-sol-row` > **`a.me-sol-link`** = `.me-sol-num` + `.me-sol-title` + `.me-sol-arrow`. **Od 25.09.2026 wiersze są linkami** (01 → `oferta.html#svc-design`, 02 → `#svc-seo`, 03 → `#svc-responsywnosc`, 04 → `#svc-opieka`, 05 → `kontakt.html`) — wcześniej miały strzałkę ↗ i hover jak link, ale nigdzie nie prowadziły. `li` trzyma ramkę i `flex: 1`, link wypełnia go w całości (cały wiersz klikalny); hover i `:focus-visible` dają ten sam stan, wcięcie przez `transform: translateX(0.5rem)` na numerze i tytule (nie `padding-left`); wiersz `.me-sol-row--active` wyróżniony na niebiesko, hover przesuwa strzałkę i wcięcie).
   - **Lista równa się do zdjęcia górą I dołem (18.09.2026).** Wcześniej `.me-sol-grid` miał `align-items: end`, więc lista była dosunięta do dołu i zaczynała się ~179px poniżej górnej krawędzi zdjęcia. Teraz `align-items: stretch`, `.me-sol-list` jest kolumną flex, a `.me-sol-row` ma `flex: 1` — wiersze dzielą wysokość zdjęcia po równo (zmierzone na 1440: 5 × ~106px = 528.6px, różnica góra/dół 0px).
   - **Wysokość wiersza narzuca ZDJĘCIE, nie tekst.** Wysokość rzędu gridu bierze się z proporcji zdjęcia (atrybuty `width`/`height` w HTML → aspect 1000/1250 = 4:5), bo intrinsic wysokość listy jest od niej niższa. Gdybyś mocno podbił `font-size`/`padding` w wierszach albo podmienił zdjęcie na szersze, lista może przerośnąć zdjęcie — wówczas to ona zacznie rozpychać rząd, a zdjęcie się rozciągnie (`object-fit: cover` przytnie kadr). Sprawdź sumę wysokości wierszy, zanim to zmienisz.
   - `padding: 1.4rem` na wierszu zostaje jako **minimum dla mobile**, gdzie grid jest 1-kolumnowy: `flex: 1` nie ma tam czego rozdzielać (kontener ma auto-wysokość), więc wiersze wracają do wysokości treści i łamią się na 2 linie — to celowe, nie regres.
   - **Wyróżnienie wędruje po liście wraz ze scrollem (18.09.2026).** `.me-sol-row--active` nie jest już przypisane na stałe do jednego punktu — osobny IIFE w `omnie.html` (po bloku Lenis) tworzy `ScrollTrigger` na `.me-sol-grid` (`start: top 75%`, `end: bottom 45%`) i w `onUpdate` przelicza `self.progress` na indeks wiersza. Zmierzone na 1440: ~798px scrolla na 5 punktów, czyli ok. 160px na punkt; sekwencja 1→2→3→4→5 bez przeskoków.
   - **Dlaczego scroll, a nie pętla `setInterval`:** lista jest do czytania we własnym tempie. Ruch niezależny od użytkownika ciągnie wzrok, czyta się jak karuzela, która nic nie przełącza, i bije się ze stanem `:hover` (dwa wiersze wyglądające na aktywne naraz). Sterowanie scrollem zatrzymuje się, gdy użytkownik przestaje scrollować.
   - **Fallback jest w HTML, nie w JS:** `me-sol-row--active` stoi na **01** w markupie. Gdy brak GSAP albo `prefers-reduced-motion: reduce`, IIFE robi wczesny `return` i nie dotyka DOM — zostaje statyczne wyróżnienie pierwszego punktu (zweryfikowane na kopii strony bez GSAP). Wcześniej podświetlone było **02**, arbitralnie, bez uzasadnienia w treści.
   - `onLeave` / `onLeaveBack` dopinają skrajne stany — `onUpdate` nie odpala się poza zakresem trigger'a, więc bez nich szybkie przewinięcie przez sekcję zostawiałoby wyróżnienie w przypadkowym miejscu.
   - `setActive` ma guard `if (i === current) return` — bez niego klasa byłaby przepisywana co klatkę scrolla, co restartowałoby `transition: color`.
   - `.me-sol-num` dostał `transition: color` (wcześniej nie miał, bo stan był statyczny). `font-variant-numeric: tabular-nums` jest tu teraz **konieczny**, nie kosmetyczny — bez niego numer zmieniałby szerokość przy każdym przeskoku.
   - `--active` zmienia `font-weight` na 700, ale **nie powoduje przelewu tekstu**: `.me-sol-title` ma `flex: 1`, więc szerokość boksu nie zależy od grubości pisma. Sprawdzone na 1440 i 801px — układ linii jest identyczny niezależnie od tego, który wiersz jest aktywny.
   - Typografia podbita razem z wysokością: `.me-sol-title` `1.0625rem → 1.25rem` + `line-height: 1.4`, `.me-sol-num` `0.95rem → 1.0625rem` (i `width` `2.5rem → 2.9rem`, żeby numer nie ścisnął się przy większym stopniu pisma).
5. `.svc-cta` (reuse z oferty) + `.footer-section`.

**Animacje:** `.fade-up` (IntersectionObserver) + jeden `ScrollTrigger` na liście `#me-approach` (patrz punkt 4 wyżej). GSAP, ScrollTrigger i Lenis są na tej stronie załadowane.

**Audyt 26.09.2026:** hero **bez `.fade-up`** (H1 i portret LCP widoczne od pierwszego renderu), GSAP/ScrollTrigger/Lenis z `defer`, a wszystkie trzy inline-skrypty (Lenis, reveal słów, lista) startują w `DOMContentLoaded`. Treść w `<main id="main" tabindex="-1">` (hero → CTA) + `.skip-link` (handler smooth-scroll ma `:not(.skip-link)`). Twarde spacje `&nbsp;` w treści `<main>`. `.me-sol-h2` zszedł z `3.4rem` do stopnia `.me-why-h2` (`clamp(1.9rem, 4vw, 3rem)`). Na mobile `<br>` w `.me-sol-h2`/`.svc-cta-h2` jest ukryty (łamie `text-wrap: balance`) — dlatego przed `<br>` w HTML stoi **spacja**, bez niej słowa się sklejają.

**Grafiki (Higgsfield):** portret klienta `img/gamingomniev2.jpg` (ciemny, fotel z niebieskim neonem) przerobiony modelem **`nano_banana_pro`** (image-to-image, zachowuje twarz) na jasne edytorskie ujęcia na jasnym tle — soul_2 odpadł, bo zawsze wzbogaca prompt i ciągnął z powrotem do ciemnej sceny referencji. Pliki zapisane jako `min.webp` (pełne 2k, ~100–470 KB).

**Klasy CSS strony O mnie (prefiks `me-`):** `.aboutme-page`, `.me-mission`, `.me-mission-top`, `.me-mission-text`, `.me-mission-lower`, `.me-statcard`, `.me-bars`, `.me-bar` (+ `--accent`), `.me-statcard-num`, `.me-statcard-desc`, `.me-mission-photo`, `.me-why`, `.me-why-head`, `.me-why-h2` (+ `-accent`), `.me-why-sub`, `.me-why-grid`, `.me-why-card`, `.me-why-icon` (+ `--amber`/`--navy`/`--green`), `.me-why-card-title`, `.me-why-card-desc`, `.me-sol`, `.me-sol-h2`, `.me-sol-grid`, `.me-sol-photo`, `.me-sol-list`, `.me-sol-row` (+ `--active`), `.me-sol-link`, `.me-sol-num`, `.me-sol-title`, `.me-sol-arrow`. Hero używa klas `svc-` (`.svc-hero--case`, `.svc-hero-device--portrait`) — stare `.me-hero*`, `.me-hello*`, `.me-stat*`, `.me-scroll*` zostały **usunięte** ze `style.css` razem z jasnym hero. Style w `style.css` w sekcji „PODSTRONA O MNIE" (koniec pliku).

---

## Blog (Jekyll)

Dodany 13.10.2026. **GitHub Pages buduje stronę Jekyllem sam** (bez Actions, bez `.nojekyll`). Pliki HTML bez front matter (`index`, `oferta`, `kontakt`, `omnie`, `proces`, `o-mnie`, `design-system`) są kopiowane 1:1 — Liquid działa tylko w plikach z front matter (`blog.html`, `_layouts`, `_posts`). `_config.yml` wyklucza `CLAUDE.md`, PRD, `PRODUCT.md`, `examples/` i lokalne foldery robocze, żeby Pages ich nie publikował.

**Nowy wpis = jeden plik** `_posts/RRRR-MM-DD-slug.md` (adres `/blog/slug/`, layout `post` z `defaults`). Front matter: `title`, `description` (lead na kartach + meta description), `category` (z niej powstają chipy filtra — nowa kategoria = nowy chip automatycznie), `image` (okładka 16:9, ~1254×705), `thumb` (wersja 720 px na karty), `image_alt`, opcjonalnie `featured: true` (inaczej wyróżniony jest najnowszy). Nagłówki `##`/`###` budują spis treści; ładną kotwicę nadaj ręcznie `## Nagłówek {#kotwica}` (kramdown gubi polskie litery w automatycznych id). Linki wewnętrzne przez `{{ '/kontakt.html' | relative_url }}`, bo wpisy leżą w podkatalogu i działają pod `baseurl`.

**Ścieżki:** `baseurl: /lokalne-www` (project page). W szablonach bloga **każdy** link/obraz idzie przez `relative_url`. Po podpięciu domeny (plik `CNAME`) ustaw `url: https://lokalnewww.pl` i `baseurl: ""`. `og:url` = adres github.io (`absolute_url`), `canonical` = `canonical_base` (lokalnewww.pl) — tak jak na stronie głównej.

**Duplikacja z oferta.html — pilnuj przy zmianach nav/stopki/skryptów:** `_includes/header.html` (nav + `#mobile-menu`), `footer.html` i `scripts.html` (GSAP/Lenis + nav-JS z `proces.html`) to kopie bloków stron statycznych z linkami przez `relative_url`. Zmiana w nav lub stopce = 5 plików HTML **+ te include'y**. Aktywny „Blog” w nav ustawia Liquid (`page.nav_active == "blog"`), bo JS-owy snippet porównuje nazwę pliku, a `/blog/wpis/` jej nie ma. `<body class="blog-page">` (wpis: `blog-page post-page`) — biały pill przez regułę `body[class] #nav`; brak `#svc-hero`, więc szkło gęstnieje po 60px scrolla (fallback).

**Lista (`blog.html`):** nagłówek H1 „Blog” + lead → wyróżniony wpis (tekst | obraz 16:10) → pasek filtrów (chipy kategorii + szukajka; bez JS ukryty, widać wszystkie wpisy) → siatka 3/2/1 kolumny ze **wszystkimi** wpisami (też wyróżnionym, żeby filtr obejmował całość) → `.svc-cta`. Filtr czyta i zapisuje `?kategoria=slug` (link z okruszków wpisu). Szukajka ignoruje polskie znaki.

**Wpis (`_layouts/post.html`):** pasek postępu (`.post-progress`, fixed, z-index 60 nad navem) → okruszki → H1 → meta (autor, data po polsku z `date-pl.html`, czas czytania 200 słów/min) → okładka 21:9 na szerokość kontenera → siatka `240px | treść (max 720) | 300px`: spis treści sticky (budowany w JS z H2/H3, podświetla bieżącą sekcję, przewija z offsetem 110px) + treść + karta autora sticky (zdjęcie `img/blog/pawel-fotel-*`, bio z `_config.yml → author`). 1024–1279px: karta autora pod treścią, poziomo. <1024px: jedna kolumna, spis treści jako zwijany `<details>`. Pod wpisem „Czytaj także” (3 inne wpisy) i `.svc-cta`. Twarde spacje po i/w/z/o/a/u w treści wpisu dokłada filtr `replace` w layoucie — nie wpisuj `&nbsp;` w Markdownie.

**Podgląd lokalny (od 18.10.2026):** Ruby 3.3 + Devkit (`C:\Ruby33-x64`, winget `RubyInstallerTeam.RubyWithDevKit.3.3`, `ridk install 3`) i `Gemfile` z gemem `github-pages` (te same wersje co Pages: Jekyll 3.10) + `webrick`. Start: zadanie VS Code „Jekyll: podgląd” (`.vscode/tasks.json`, Ctrl+Shift+B) albo `bundle exec jekyll serve --livereload --config _config.yml,_config_dev.yml` → `http://127.0.0.1:4000/`, przebudowa i odświeżenie po zapisie. `_config_dev.yml` zeruje `baseurl` — **nie używaj `--baseurl ""`**, bo PowerShell 5.1 gubi pusty argument. `LANG=C.UTF-8` ustawia zadanie. `Gemfile`/`Gemfile.lock`/`vendor/` są w `exclude`; pliki z `_` i kropką Jekyll pomija sam. Live Server na `_site` niepotrzebny. Style w `style.css` w sekcji „BLOG (Jekyll)” (przed „OBSZARY DOTYKU”).

---

## Strona Proces (`proces.html`)

Plik `proces.html` w katalogu głównym (URL `/proces`), zbudowany na szablonie podstron (`oferta.html`): współdzielony `<head>`, header (`nav` + `#mobile-menu`), footer i skrypty. Podlinkowany w nav (pill + mobile menu) i w stopce jako „Proces" na wszystkich stronach — wcześniej zastąpił link „Blog", a od 13.10.2026 „Blog” wrócił obok niego (kolejność: Oferta, O mnie, Proces, Blog, Kontakt; link `blog/`). Pokazuje proces tworzenia strony WWW od pierwszego kontaktu z klientem po wdrożenie i wsparcie.

**Motyw: niebieskie hero + jasna, editorialna reszta (inspiracja Snøhetta)** — `<body class="process-page">`, `darkSectionIds = []`. Hero jak na oferta — od 01.09.2026 **niebieski `svc-hero--case`** (wcześniej jasny gradient + kratka); od 15.09.2026 nav nad nim ma jasny wariant jak na `index.html` (patrz „Nawigacja nad hero podstron"), a że cała reszta strony jest jasna, `darkSectionIds` zostaje pustą tablicą. Reszta strony jasna, dużo białej przestrzeni, cienkie linie między wierszami. Wizuały kroków to **ilustracje Higgsfield** (`img/proces-0X-*.webp`, `nano_banana_pro`, spójny flat set w palecie marki na off-white — tło grafiki zlewa się z panelem `.proc-step-visual`). Klasy `.proc-step-ghost` / `.proc-step-icon(-*)` + `.proc-step-visual::before` (kratka) pozostały w `style.css` jako **martwy kod** po podmianie ikon na obrazy.

**Animacje:** tylko `.fade-up` (IntersectionObserver, jak na index.html) — brak dedykowanych animacji GSAP na sekcjach. Skrypt Lenis (smooth scroll) zostaje, ale klasa `.gsap-enhance` jest zdejmowana zawsze, żeby stany startowe `.fade-up` nie były przechwytywane przez CSS pasów oferty. **Hero nie ma `.fade-up`** (25.09.2026) — H1 czekał na `DOMContentLoaded`, czyli na pobranie skryptów z CDN; teraz jest widoczny od pierwszego renderu. GSAP służy tu tylko do tweena szkła w nav, dlatego ScrollTrigger nie jest ładowany, a GSAP/Lenis mają `defer`.

**Semantyka i a11y (audyt 25.09.2026):** treść w `<main id="main">` (hero → CTA); kroki to `<ol class="proc-steps-list">` z `<li class="proc-step">`, a wizualne numery `.proc-step-num` mają `aria-hidden` (liczbę podaje lista); ilustracje kroków są dekoracyjne → `alt=""` + `width/height` + `srcset` 800/1200 (`sizes`: mobile `100vw − 48px`, tablet `520px`, desktop `400px`); pierwszy element `<body>` to `.skip-link` „Przejdź do treści” → `<main id="main" tabindex="-1">` (handler smooth-scroll ma `:not(.skip-link)`, bo `preventDefault` gubiłby przeniesienie fokusu — na razie tylko ta strona ma `<main>`); tytuł karty w hero to `<p>`, nie `<h2>` (jak na oferta.html). Kroki **nie mają hover-lift/zoom** — nie są klikalne. Kratka `.proc-step-visual::before` usunięta (była całkowicie zakryta obrazem).

**Sekcje (w kolejności):**

1. `#svc-hero .svc-hero.svc-hero--b.svc-hero--case` — **pełny reuse hero „case" z `oferta.html`** (żadnych nadpisań pod stronę): dwuliniowy H1 (`.svc-hero-h1-l1` 300 „Od pomysłu" nad `.svc-hero-h1-l2` 800 „do gotowej strony") + `.svc-hero-b-lead`, po prawej `.svc-hero-media` = pierścień + kadr `img/proces-hero.webp` + karta „6 kroków, zero niespodzianek". **Bez badge’a i bez akcentu kolorem** (akcent robi grubość fontu). Hero jest niebieskie, ale `darkSectionIds = []` — nav ma jasny wariant przez całą stronę. Zmierzone na 1440: wysokość 1003px (jak oferta), prześwit H1 → pierścień 130px (linia 2).
2. `#kroki .proc-steps` — **lista 6 kroków** (styl Snøhetta): nagłówek `.proc-steps-head` + `<ol>` z 6× `.proc-step` (grid 3 kol **proporcjonalnie** `0.8fr / 1.4fr / 1fr` — ~320/560/400 na 1440; sztywne `320px 1fr 360px` zostawiało tekstowi ~170px przy 1024. **Tablet 768–1023: 2 kolumny** `150px / 1fr`, numer 7rem, ilustracja pod tekstem w kolumnie treści (max 520px, 16:9). Kolumna 1: `.proc-step-index` **sam numer** — `.proc-step-num` `clamp(5.5rem, 15vw, 240px)` (cap w px — przy root 18px na ≥1920 `16rem` wychodziło poza kolumnę), `font-weight 800`, `line-height 0.8`, kolor `--color-blue` przygaszony `opacity: 0.34` (efekt „ghost"); rozmiar dobrany tak, żeby blok numeru miał **~połowę wysokości wiersza** (256px fontu ≈ 205px przy wierszu 410px na desktopie). Tekstowy label pod numerem usunięty · `.proc-step-body` H3+opis+`.proc-step-list` z checkmarkami+`.proc-step-meta` badge czasu · `.proc-step-visual` panel z ilustracją `.proc-step-img` `img/proces-0X-*.webp`). Bez efektu hover (kroki nie są klikalne). Kroki: 01 Kontakt i konsultacja, 02 Analiza i strategia, 03 Projekt i wycena, 04 Projektowanie i kodowanie, 05 Testy i wdrożenie, 06 Wsparcie i rozwój.
3. `.svc-cta` (reuse) + `.footer-section` (reuse).

> Sekcje `.proc-intro` („Jak pracuję" + akapit) i `.proc-over` (timeline overview 01–06) zostały **usunięte** z `proces.html` — po hero od razu idzie lista 6 kroków. Ich CSS (`.proc-intro*`, `.proc-over*`) pozostał w `style.css` jako martwy kod.

**Klasy CSS strony Proces (prefiks `proc-`):** `.process-page`, `.proc-intro`, `.proc-intro-grid`, `.proc-intro-h2`, `.proc-intro-lead`, `.proc-over`, `.proc-over-grid`, `.proc-over-item` (+ `--final`), `.proc-over-num`, `.proc-over-title`, `.proc-over-desc` (wszystkie martwe po usunięciu sekcji intro/overview), `.proc-steps`, `.proc-steps-head`, `.proc-steps-h2`, `.proc-step`, `.proc-step-index`, `.proc-step-num`, `.proc-step-body`, `.proc-step-h3`, `.proc-step-desc`, `.proc-step-list`, `.proc-step-meta`, `.proc-step-visual`, `.proc-step-img`, `.proc-step-ghost` (martwy), `.proc-step-icon` (+ `--amber`/`--navy`/`--green`) (martwy). Style w `style.css` w sekcji „PODSTRONA PROCES" (koniec pliku).

---

## Design system — kolory

```css
/* CSS variables (zdefiniowane w style.css :root) */
--color-navy:        #1A2540   /* granat — primary dark */
--color-navy-mid:    #243155   /* granat mid */
--color-blue:        #2563EB   /* niebieski — CTA, akcenty */
--color-blue-light:  #60A5FA
--color-yellow:      #FACC15   /* żółty akcent */
--color-yellow-dark: #EAB308
--color-text-primary:   #0F172A
--color-text-secondary: #475569
--color-text-muted:     #94A3B8
--color-border:      #E2E8F0
--shadow-lg: 0 12px 40px rgba(15,23,42,0.12), 0 4px 12px rgba(15,23,42,0.07)
```

Kontener: `.max-w-container` = `max-width: 1440px` (blok „KLASY POMOCNICZE” na końcu `style.css`; dawniej Tailwind config).

---

## Design system — skala typograficzna sekcji

Jednolita na **wszystkich** stronach (index + podstrony). Przy dodawaniu sekcji używaj tych wartości zamiast wymyślać nowe:

| Poziom | Rozmiar | Klasy |
|---|---|---|
| H2 sekcji | `clamp(1.875rem, 3.5vw, 2.75rem)` | `.benefit-h2`, `.services-h2`, `.portfolio-h2`, `.usp-h2`, `.about2-h2`, `.process-h2`, `.svc-work-h2`, `.proc-steps-h2` |
| lead pod H2 | `1.0625rem` (17px) | `.benefit-sub`, `.services-sub`, `.usp-sub`, `.about2-sub`, `.svc-work-sub`, `.svc-hero-b-lead` |
| tytuł karty | `1.125rem` (18px) | `.benefit-title`, `.bento2-title`, `.portfolio-card-name`, `.usp-title`, `.process-title`, `.me-why-card-title`, `.svc-work-name` |
| opis karty | `1rem` (16px) | `.benefit-desc`, `.bento2-desc`, `.usp-desc`, `.process-desc`, `.me-why-card-desc`, `.svc-acc-panel-inner p`, `.proc-step-list li` |
| H1 hero podstrony | `clamp(2.25rem, 5vw, 3.75rem)` | `.svc-hero-h1` (wariant `.svc-hero--case` na oferta.html ma większy — patrz odstępstwa) |

**Bez etykiet nad nagłówkami (26.09.2026).** Małe wersalikowe etykiety typu „KROK PO KROKU”, „USŁUGI”, „● KONTAKT”, „Zacznijmy działać” zostały usunięte ze wszystkich 5 stron razem z CSS (`.benefit/services/portfolio/usp/process/svc-work/footer-cta-label`, `.contact/me/proc-eyebrow`) i odwołaniami w GSAP na `index.html`. Nagłówek sam niesie sekcję — **nie dodawaj ich z powrotem** przy nowych sekcjach (zasada Impeccable, bez wyjątków). Wyjątek to etykiety pól formularza `.contact-label` — to `<label>`, nie ozdobnik.

**Nie dodawaj mobilnych override'ów `font-size` do H2** — `clamp()` obsługuje cały zakres; override łamie spójność (tak było w `.portfolio-h2` i `.about2-h2`). Jeśli nagłówek nie mieści się na wąskim ekranie, przyczyną jest zwykle `white-space: nowrap`, nie rozmiar czcionki — zdejmij `nowrap`, a nie zmniejszaj font.

**Skala bazowa: 16px, a powyżej 1920px — 18px.** Root `font-size` nie jest deklarowany (domyślne 16px przeglądarki), poza jedną regułą przy stylach bazowych w `style.css`: `@media (min-width: 1920px) { html { font-size: 18px } }`. Skaluje to **całą** typografię i wszystkie odstępy zapisane w `rem` o 12,5%; kontener zostaje na 1440px (to `px` w `.max-w-container`), więc treść na dużych monitorach robi się gęstsza, nie szersza.

Dwie pułapki przy dotykaniu tej reguły:
- **`min-width: 1920px` porównuje się z viewportem, nie z przekątną monitora.** Na ekranie 1920px viewport ma zwykle ~1905px (pasek przewijania), więc reguła tam **nie zadziała** — włącza się dopiero na 2K/4K. Zmierzone: okno 1930 → `innerWidth` 1908 → root nadal 16px; okno 2560 → 2538 → root 18px. Jeśli 1920 ma być objęte, breakpoint musi zejść do ~1900px.
- **Podbicie rootu przesuwa górne granice `clamp()`.** `.svc-hero--case .svc-hero-h1` miało max `4.5rem`, co przy 18px daje 81px — a kolumna tekstu ma tam ~683px i „Kompleksowa oferta" (~8,93 × font-size) zawijała się na dwie linie. Dlatego w sekcji hero oferty jest override `@media (min-width: 1920px)` z capem **w `px`** (`clamp(2.35rem, 5vw, 73px)`) — bo to ograniczenie geometryczne (długość frazy), które **nie ma** się skalować razem z rootem. Przy dodawaniu nowych `clamp()` z górną granicą w `rem` sprawdź, czy na ≥1920px nie przekracza swojego kontenera.

**Kafle wyróżnione bento** — `.bento2-t1-text .bento2-title` i `.bento2-tile-2 .bento2-title` mają `clamp(1.5rem, 2.2vw, 2rem)` (mobile `1.6rem`). To celowa hierarchia wewnątrz bento grid (2 kafle wiodące + 4 zwykłe), nie odstępstwo do naprawy.

**Świadome odstępstwa** (statement headings, nie zwykłe H2 sekcji): `.contact-h2` `clamp(2rem, 4.5vw, 3.25rem)`, `.me-why-h2` `clamp(1.9rem, 4vw, 3rem)`, `.svc-cta-h2` `clamp(1.75rem, 3vw, 2.5rem)`, `.svc-block-h3` `clamp(1.5rem, 2.5vw, 2rem)`, `.svc-hero--case .svc-hero-h1` `clamp(2.35rem, 5vw, 4.5rem)` (hero „case study" na oferta.html — celowo dominujący nagłówek w stylu referencji marceldigital.com; górna granica wynika z długości frazy, patrz sekcja o hero) i jego wariant na `omnie.html` `clamp(2.2rem, 4vw, 3.6rem)` (dłuższa fraza w linii 2 — patrz sekcja o hero O mnie).

---

## Sekcja 6.2 — HERO (`#hero`)

Tło: `img/herov8.png` (desktop), `img/herov8mobile.png` (mobile jako `background-image` none + `.hero-heading-block`).
Overlay: `#hero::before` z `rgba(255,255,255,0.2)`.

Treść wyrównana do lewej. Kontener: `w-full max-w-container mx-auto px-6`.

**Aktualne kadry hero: `img/heronewv3a.webp` (desktop, 3344×1882, LCP, `fetchpriority="high"`) i `img/heronewv3mobile.webp` (mobile, 1882×3344).** Każdy siedzi we własnym `<picture class="hero-picture">` (`display: contents`, żeby nie zmieniać pozycjonowania), a `<source>` z mediami „cudzego” breakpointu (`max-width: 767px` / `min-width: 768px`) podstawia 1-pikselowy GIF z `data:` — `display: none` nie blokuje pobierania, a tak każde urządzenie ściąga tylko swój kadr (zmierzone w DevTools na mobile: brak żądania o kadr desktopowy). Zmieniając breakpoint hero, zmień go też w obu `<source>`.

**TEST A/B hero (od 01.11.2026):** `index.html?hero=b` pokazuje wersję B — ten sam tekst i układ, ale zamiast pełnoekranowego kadru z dłonią zdjęcie `img/hero-b-bmw*.webp` jako panel od `left: max(640px, calc(50% − 80px))` do prawej krawędzi okna. **Lewa krawędź zaczepiona przy środku ekranu**, bo tekst stoi w wyśrodkowanym kontenerze 1440px (przy prawej krawędzi okna na ultrawide 3440×1240 robiło się ~740px dziury). Na desktopie `<picture>` podaje **`hero-b-bmw-desktop*`** (poszerzony tylko w lewo, laptop ucięty prawą krawędzią), `object-fit: cover; object-position: 75% 15%` — na wąskim panelu (1024–1440) telefon cały i kadr trzyma się prawej, na ultrawide (panel ~1.45:1) widać górę laptopa i cały telefon, a po prawej nie zostaje pusty pas (z pionowym kadrem 3:4 nie dało się mieć obu naraz). Lewa krawędź wygaszona maską (`transparent → #000 14%`). Na mobile pionowy kadr `hero-b-bmw*` pod tekstem, bez maski). `?hero=a` = obecna wersja. Każdy parametr `?hero=` pokazuje przełącznik A/B w lewym dolnym rogu (`.hero-compare-switch`); bez parametru strona wygląda jak wcześniej i nie pobiera zdjęcia B (`loading="lazy"` + `display: none`). Klasy `hero-compare`/`hero-b` na `<html>` ustawia inline-script w `<head>`. Po wyborze wersji usuń: ten skrypt, `<img class="hero-b-visual">` + `<nav class="hero-compare-switch">` w `#hero`, blok „Hero — wersja B” w `style.css` i (jeśli wygra A) pliki `hero-b-bmw*`.

`.hero-highlight-wrap` („dla lokalnych biznesów”) — od 15.11.2026 **bez granatowego skosu** (usunięty na życzenie, desktop i mobile), sam tekst w `--color-blue`. Żółty na bieli ma ~1.5:1, więc nie wracaj do żółtego bez tła.

**Wejście hero to czysty CSS (26.09.2026)**, nie GSAP: `@keyframes hero-rise` / `hero-rise-lcp` / `hero-phone-in` w `style.css` („Wejście hero”), start od pierwszego renderu, `animation-fill-mode: backwards`. Wcześniej tekst i telefon były ukryte, dopóki GSAP nie przyszedł z CDN. GSAP (`heroIdle` w module procesu) dokłada tylko nieskończony floating telefonu — **czeka na `phone.getAnimations()` → `finished`**, bo aktywna animacja CSS nadpisałaby inline transform. ⚠️ **H1 i kadr telefonu (kandydaci LCP) nie mogą startować od `opacity: 0`** — Chrome liczy fade na GPU i zapisuje FCP/LCP dopiero po jego końcu (Slow 4G: 2.60 s → 3.52 s). H1 tylko wjeżdża, telefon startuje od `opacity: 0.35`. Kadry mają `srcset`: desktop `heronewv3a-1600/2400.webp` + oryginał 3344, mobile `heronewv3mobile-800/1200.webp` + oryginał 1882 (`cwebp -q 82 -m 6 -resize <w> 0`). **Mobile (od 15.11.2026): kadr z dłonią leży W TLE** — `.hero-mobile-img` absolutnie, telefon wychodzi zza prawej krawędzi obok przycisków; `#hero::before` to biały gradient od lewej + pionowy biały welon 0.75 do 380px (góra telefonu leży pod leadem i jest przez niego przygaszona). Obrazek zakotwiczony **od góry**: `--hm-w: min(118vw, 540px)` (szerokość kadru), `--hm-y` = wysokość, na której zaczyna się telefon (200px poniżej 420px szerokości, wyżej 180px — telefon zaczyna się przy H1, pod leadem), `top: calc(var(--hm-y) - var(--hm-w) * 0.418)` (0.418 = górna krawędź telefonu w pliku 9:16), hero `min-height: max(100svh, --hm-y + --hm-w)`. Pierwsza wersja kotwiczyła od dołu z `min-height: 225vw` i przy 592px telefon uciekał ~1330px w dół — nie wracaj do `vw` w wysokości hero. Nowy kadr = przelicz 0.418. Na mobile `.hero-text` ma `padding-top: 7rem` — 5rem to dokładnie wysokość nav i H1 stał przy pasku.

**Semantyka `index.html` (26.09.2026):** `.skip-link` → `<main id="main" tabindex="-1">` (hero → proces), 4 kroki procesu z `role="list"`/`listitem` (w kontenerze jest też `div.process-line`, więc nie `<ol>`), `.about2-pill` w H2 ma `aria-hidden` + `tabindex="-1"` (duplikat CTA „Porozmawiajmy” pod spodem), twarde spacje w treści `<main>`. Mockupy portfolio mają `srcset` `*-640/960.webp` + oryginał 1254. Przycisk hero „Przykładowe projekty” (nie „Realizacje” — to koncepcje, PRODUCT.md). Brak `og:image` (plik nie istnieje) → `twitter:card` = `summary`.

---

## Sekcja 6.3 — CO ZYSKASZ (`.benefit-section`)

Tło: `#F0F4FF` (dekoracyjna kratka `::before` usunięta 26.09.2026), padding: `5rem 0 7rem`. Karty w `.benefit-grid` — 3 kolumny, białe tło, obrys `#E2E8F0`.

Struktura karty:
```html
<div class="benefit-card">
  <div class="benefit-card-top">
    <h3 class="benefit-title">...</h3>
  </div>
  <p class="benefit-desc">...</p>
</div>
```

**Bez strzałek i bez hovera (26.09.2026)** — `.benefit-arrow*` usunięte: karty nie są linkami, a okrągła strzałka ↗ z wypełnieniem na hover sugerowała nawigację.

---

## Sekcja 6.4 — BENTO GRID (`.bento2-section`)

Tło: `#F0F4FF` (jasny niebieski). Kafelki: białe (`#fff`), `border-radius: 24px`, padding `32px`.

Grid: 6 kolumn, 3 rzędy (`minmax(160px, auto)` / `minmax(130px, auto)` / `auto`):

- tile-1: `1/3 × 1/3` (duży, tekst + obraz dół)
- tile-2: `3/7 × 1` (szeroki, obraz `.bento2-tile2-deco` absolute). ⚠️ **Laptop ma BIAŁE tło i zasłaniał opis + link** na 375 i 768–1180px (26.09.2026). Teraz: ≥1280 absolute 400px jak było; 1024–1279 absolute `width: 40%` + opis `max-width: 52%`; <1024 `position: static` pod tekstem, prawy dolny róg, `margin: 12px -42px -42px 0` (to samo wyjście za krawędź). Nie przenoś laptopa pod tekst na 1024–1279 — wydłuża kafel i w sąsiednim SEO (2 rzędy) robi się 360–380px pustki. Sprawdzenie kolizji: `Range.getClientRects()` tekstu ∩ widoczny (przycięty kontenerem) rect obrazu
- tile-3: `3/5 × 2` (gradient niebieski)
- tile-4: `5/7 × 2` — **Responsywność** — tekst góra + `.bento2-t4-visual` (panel dół, `height: 186px`, `overflow: hidden`, `background: #fff`) z obrazem `img/responsywnauslugav3.webp` (`width: 100%`)
- tile-5: `1/4 × 3` — **Opieka nad stroną** — tekst góra + `.bento2-t5-visual` (panel dół, `height: 221px`) z `img/opiekawww.webp` (`width: 78%`). **`width` nie jest kosmetyką** — wraz z wysokością panelu decyduje, czy cała ilustracja mieści się w widocznym wycinku (patrz nota o kadrowaniu przy secie `bento-*`); 78% ustala, że górne 60% pliku trafia dokładnie w 221px panelu. Dawny `filter: drop-shadow` zdjęty 15.09.2026 — nowy render ma własny cień, a filtr rysował cień białego prostokąta bitmapy
- tile-6: `4/7 × 3` — **Analityka Google** — tekst góra + `.bento2-t6-visual` (panel dół, `height: 283px`) z `img/googleanalytics.webp` (`width: 92%`)

**Mobile ≤767 (15.11.2026):** kolejność Strony → SEO (`order: -1` na tile-2), grafiki wyśrodkowane, a od dołu TREŚCI ilustracji do dołu kafla zawsze `--bento-img-gap: 56px`. Pusty biały dół plików ucina ujemny `margin-bottom` w % (= 0.75 × szerokość obrazka × (1 − dół treści w pliku)); nowy obrazek = przelicz. Parallax i bazowe `yPercent` SEO są na mobile wyłączone w JS (rozjeżdżały odstęp).

**Tablet 768–1023: 3 równe pary** (SEO | Strony, Design | Responsywność, Opieka | Analityka), SEO nie zajmuje już 2 rzędów (zostawało w nim 150–370px pustki), `.bento2-t1-visual { max-height: 260px }`, laptop `width: 100%`.

⚠️ **Luka 1px w konwencji breakpointów całego serwisu:** `max-width: 1023px` / `min-width: 1024px` nie łapią ułamkowej szerokości 1023.x (zdarza się przy skalowaniu ekranu 150% w Windows) — wtedy nie działa ani reguła tabletu, ani desktopu. Dotyczy wszystkich media queries, nie tylko bento.

Wzorzec tile z obrazem dolnym (tile-4, tile-5): `padding: 28px 28px 0`, `.bento2-copy { flex: 0 0 auto }`, visual panel bleeding edge-to-edge przez ujemne marginesy `-28px`.

---

## Sekcja 6.5 — JAK WSPÓŁPRACUJEMY (`.process-section`)

Tło: `#F8FAFC` (jasne), padding: `7rem 0`. 4 kroki w gridzie 4 kolumny.

Każdy krok:
- `.process-badge` — okrągły, `border: blue-600/45%`, tekst `var(--color-blue)` (do 25.09.2026 `#60A5FA` — 2.5:1 na bieli, niezgodne z WCAG AA). Etykieta `.process-label` też `--color-blue`, jak w pozostałych sekcjach
- `.process-badge--final` — krok 04 **wypełniony żółtym** (`--color-yellow` + ciemny tekst, jak CTA marki; hover `--color-yellow-dark`). Żółty TEKST na białym badge’u miał 1.5:1 — nie wracaj do niego
- `.process-ghost` — dekoracyjny numer `clamp(4.5rem, 7vw, 8.5rem)`, `color: rgba(37,99,235,0.09)`
- Przerywana linia między krokami: `::after` z `border-top: 2px dashed rgba(37,99,235,0.25)`

Mobile: grid 1-kolumnowy, linia zamienia się w pionową.

---

## Sekcja 6.6 — CO MNIE WYRÓŻNIA (`.usp-section`)

Tło: `#fff`, padding: `7rem 0`. Grid 2×2 (`max-width: 900px`, `margin: 0 auto`).

Karty `.usp-card`: tło `#F8FAFC` → hover białe + `shadow-lg` + `translateY(-4px)`.

Ikony `.usp-icon-box` — warianty kolorystyczne:

- domyślny: niebieski (`rgba(37,99,235,0.08)`)
- `--amber`: bursztynowy (`rgba(250,204,21,0.14)`, kolor `#B45309`)
- `--navy`: granatowy (`rgba(26,37,64,0.07)`)
- `--green`: zielony (`rgba(16,185,129,0.09)`, kolor `#059669`)

---

**Wideo `img/aboutmevideo.mp4` (`.usp-photo`) nie ma atrybutu `autoplay`** — osobny IIFE w `index.html` odtwarza je tylko, gdy jest ≥25% na ekranie (IntersectionObserver; poza ekranem pauza), a przy `prefers-reduced-motion` startuje wyłącznie z przycisku. Przycisk `.usp-video-toggle` (44×44, prawy dolny róg) pauzuje/wznawia; bez JS zostaje `hidden`, a wideo pokazuje plakat `img/aboutmevideo-poster.webp`. `preload="none"` — 3 MB pobiera się dopiero przy pierwszym `play()`.

## Sekcja 6.7 — O MNIE (`.about-section`)

Tło: `#1A2540` (navy), padding: `7rem 0`. Layout 2 kolumny: foto lewo, tekst prawo.

Zdjęcie: `img/lenovoomniev2.png`, klasa `.about-photo-img` (`width: 100%; height: auto; border-radius: 20px; opacity: 0.88`).

Ramka dekoracyjna: `.about-photo-frame::before` — `border: 2px solid rgba(37,99,235,0.45)`, `inset: -12px`, `border-radius: 26px`.

CTA: `.btn-about-cta` — żółty pill z animowaną strzałką (`gap` rośnie na hover).

Mobile: zdjęcie nad tekstem, jedna kolumna.

---

## Footer (`.footer-section`)

Tło: `#F8FAFC`, `border-top: 1px solid #E2E8F0`, padding: `4rem 0 2.5rem`.

Layout `.footer-top` (3 elementy flex):

- **Lewo** `.footer-brand`: logo + tagline + `.btn-footer-cta` (żółty pill "Bezpłatna konsultacja")
- **Środek** `.footer-nav`: linki Oferta / O mnie / Blog / Kontakt
- **Prawo** `.footer-social`: ikony LinkedIn + Facebook w okrągłych ramkach

Bottom bar: copyright po lewej, linki Polityka prywatności + Realizacja po prawej. Oddzielony `border-top: 1px solid #E2E8F0`.

---

## Animacje scroll

Klasa `.fade-up`: `opacity: 0; transform: translateY(30px)` → po dodaniu `.in-view` przechodzi do widocznego stanu. **Bez JS treść jest widoczna:** inline-script w `<head>` każdej strony dodaje `js` i `gsap-enhance` (`classList.add('js', 'gsap-enhance')`), a reguła `html:not(.js) .fade-up, html:not(.js) .anim-init` w `style.css` zeruje stan ukryty. Nowa podstrona musi mieć ten sam inline-script, inaczej bez JS sekcje zostaną niewidoczne.

**Menu mobilne (`#mobile-menu`) to modalny dialog** — hamburger ma `aria-expanded` + `aria-controls="mobile-menu"`, po otwarciu focus idzie na przycisk zamknięcia, Tab/Shift+Tab zapętla się w menu, Esc zamyka i przywraca focus na hamburger. Blok JS jest identyczny na wszystkich 5 stronach. JS w `<script>` na dole index.html używa `IntersectionObserver` (`threshold: 0.12`). Delay przez `style="transition-delay: Xms"`.

Animacje page-load (hero): klasa `.anim-init` + `.visible` dodawana przez `requestAnimationFrame`.

**Animacje GSAP (progresywne wzbogacenie).** Biblioteki GSAP + ScrollTrigger + Lenis ładowane z CDN na dole `index.html`. Klasa `.gsap-enhance` dodawana synchronicznie w `<head>`; usuwana przez JS gdy brak GSAP lub `prefers-reduced-motion` → treść zostaje statycznie widoczna. Stany początkowe (`opacity: 0`) chowane w CSS przez `.gsap-enhance #<section> ...` (analogicznie do `#proces` i `#uslugi`).

- **Sekcja `#uslugi` (bento):** osobny `<script>` IIFE. Master timeline (`ScrollTrigger` na `.bento2-grid`, `start: 'top 80%'`, `once`) robi sekwencyjny reveal per kafel ze staggerem `i * 0.12`: karta (`y40→0`, `scale 0.96→1`) → nagłówek → opis → CTA → grafika (`y30→0`, `scale 0.92→1`, `rotation 1→0`). Karty/teksty używają `clearProps: 'transform'`, by po revealu działał hover (CSS). **Parallax** grafik to osobny scrub-ScrollTrigger na `img` (nie na kontenerze) — `y: 12 → -12`; tile-1 ma `gsap.set(img, { yPercent: 22 })` odtwarzające bazowe `translateY(22%)`, żeby parallax się z nim składał, a nie nadpisywał. **Hover** grafiki (`scale 1.03`) sterowany GSAP-em (składa się z parallaxem), lift karty + cień w CSS (`transition 0.35s ease`). Micro-anim strzałki CTA tile-2: `translateX(3px)` (CSS).

- **Sekcja `#realizacje` (slider):** osobny `<script>` IIFE. Struktura DOM: `.portfolio-slider` (viewport, `overflow: hidden` w trybie `.is-gsap`) → `.portfolio-track` (pozycja przez GSAP `x` = `translate3d`, `force3D: true`, jedyny `will-change: transform`) → `.portfolio-card` → `.portfolio-card-inner` (hover lift/zoom w CSS — osobna warstwa, by transformy się nie kolidowały). **Animujemy wyłącznie `transform` + `opacity`.** Ruch tracka: `moveTo(x)` z `clamp` do `[minX, 0]`; `step` = różnica `offsetLeft` dwóch kart; `minX` liczony z `clientWidth − padding − scrollWidth`. **Podświetlenie kart (coverflow) — sterowane jawnym indeksem.** Aktywna karta (`scale 1`/`opacity 1` + `.is-active`, nośnik `will-change`) vs pozostałe (`0.96`/`0.62`). Indeks `activeIdx` jest **stanem, nie funkcją pozycji tracka** — `setActive(i)` maluje stan, `xForIndex(i)` liczy pozycję, przy której karta `i` jest wyśrodkowana (z `clamp` do `[minX, 0]`), a `goTo(i)` robi jedno i drugie. Prev/next i autoplay operują na `activeIdx ± 1`, więc **podświetlenie przechodzi przez każdą kartę po kolei: 1→2→3→4→5** i z powrotem; przyciski są `disabled` na `activeIdx === 0` / `=== last`. Podczas dragu indeks liczy `nearestIndex()` (karta najbliżej środka, z przypięciem krańców przy `curX ≈ 0` / `≈ minX`), a `endDrag` robi `goTo(nearestIndex())`.

  > **Dlaczego jawny indeks:** przy 3 widocznych kartach track ma tylko ~2 kroki zapasu, więc skrajnych kart nie da się wyśrodkować (`clamp`). Gdy indeks wyliczano z pozycji, kroki strzałek dawały 1→3→4→5 (druga karta nigdy się nie podświetlała), a autoplay z przedostatniej pozycji wracał od razu na `0`, pomijając ostatnią kartę. Skutek uboczny do zapamiętania: przejście 1↔2 i przedostatnie↔ostatnie przesuwa track tylko o kilkadziesiąt px (karta jest już maksymalnie dosunięta) — rusza się głównie podświetlenie. Stan `disabled` przycisków obsługuje osobne `updateButtons`. Hover karty: lift + zoom obrazu + przyciemnienie overlaya (**bez okrągłej strzałki w rogu kafelka** — `.portfolio-card-arrow` usunięty). **Drag/touch:** Pointer Events + `setPointerCapture`, rubber-band 0.35 poza granicami, snap do `Math.round(x/step)*step` na `pointerup`; guard „ghost click" gdy `moved`. **Autoplay:** `setInterval` 5 s, `autoNext` przesuwa o `step` i wraca płynnie na `0` po ostatniej; pauza na `mouseenter`, wznowienie na `mouseleave`, pauza gdy w sekcji jest focus **z klawiatury** (`:focus-visible` — klik myszą też daje focus, więc zwykły `focusin` zatrzymywałby autoplay po każdym kliknięciu strzałki). **Przycisku pauzy nie ma** (usunięty 15.11.2026 na życzenie, mobile i desktop). Stan: `hovered`/`focused` (chwilowe), `startAutoplay` sprawdza oba; włączany dopiero po revealu wejścia i tylko gdy `minX < 0`. **Reveal wejścia** (`ScrollTrigger`, `start: 'top 78%'`, `once`): label (`opacity`+`y16`+`letter-spacing 0.30→0.15em`) → H2 (`y40`) → przyciski (`scale 0.9→1`, `back.out`) → karty (`y60`, `scale 0.94→1`, stagger `0.12`); po zakończeniu `updateActive` + start autoplay. **Fallback** (brak GSAP / `reduce-motion`): natywny scroll poziomy, przyciski robią `scrollBy`. Stany startowe `opacity: 0` chowane w CSS przez `.gsap-enhance #realizacje …` (z un-hide dla `prefers-reduced-motion`).

  **Podpis karty na mobile (≤767px, 15.11.2026):** `.portfolio-card-content` to półprzezroczysty pasek na całą szerokość karty (`rgba(8,12,20,0.58)` + `backdrop-filter: blur(12px)` + górna linia 0.12), a gradient `.portfolio-card-overlay` jest tam wyłączony. Desktop bez zmian.

  **Wymiarowanie kart (CSS).** `.portfolio-section` trzyma metrykę slidera w zmiennych: `--pf-gap: 26px`, `--pf-peek: 110px` (widoczny fragment 4. karty), `--pf-pad: max(1.5rem, calc((100vw − 1440px)/2 + 1.5rem))` = lewa krawędź `.max-w-container`. `padding-inline` slidera używa tej samej formuły na `100%`, dzięki czemu **pierwsza karta jest wyrównana do lewej krawędzi nagłówka sekcji**. Szerokość karty to `clamp(320px, calc((100vw − var(--pf-pad) − 3*var(--pf-gap) − var(--pf-peek)) / 3), 620px)` → na ekranie mieszczą się **3 pełne karty + zapowiedź 4.** (np. 1800px → karta ~470px). Mobile/tablet mają własne stałe szerokości w media queries. Zmiana `.max-w-container` w `style.css` wymaga zmiany `1440px` w obu miejscach.

---

## Konwencje CSS

- **Polska typografia — twarde spacje (26.09.2026, na razie `proces.html`):** po jednoliterowych spójnikach i przyimkach (i, w, z, o, a, u) w treści `<main>` stoi `&nbsp;`, żeby nie zostawały na końcu linii. Pisząc nowy tekst w tej treści, dopisuj `&nbsp;` ręcznie. **Nie dodawaj tego w nav i stopce na jednej stronie** — te bloki muszą być identyczne na wszystkich 5 stronach, więc zmiana tam = wszędzie naraz. Opisy kroków mają `text-wrap: pretty` (bez pojedynczego słowa w ostatniej linii), nagłówki kroków `balance`
- **`<br>` w `.svc-cta-h2` jest ukryty na mobile na wszystkich stronach** (`max-width: 767px`, zamiast tego `text-wrap: balance`) — dlatego przed każdym `<br>` w tym nagłówku w HTML musi stać **spacja**, inaczej słowa się sklejają
- **`::selection`** — żółte tło + `--color-text-primary`, globalnie (czytelne na bieli, niebieskim hero i granacie)
- **Bez kolorowych poświat (26.09.2026):** cienie są neutralne — `rgba(15,23,42,…)` na jasnym, `rgba(0,0,0,…)` / głęboki granat na ciemnym. Zamienione: żółte cienie wszystkich żółtych CTA (10 miejsc, łącznie ze stałym cieniem `.btn-nav-brand`), niebieski cień aktywnego linku nav (`.is-active`), `.btn-secondary:hover`, przyciski slidera `.portfolio-nav-btn`, rozmyty halo w `process-pulse` (został sam pierścień `0 0 0 7px`). Usunięte: `.svc-cta-glow` (div z HTML 3 stron + CSS) i martwe `@keyframes feat-pulse`. Nie dodawaj z powrotem kolorowego rozmytego cienia jako „efektu” — kolor niesie wypełnienie. Wyjątki funkcjonalne: pierścienie fokusu pól formularza (`0 0 0 3px`) i obrys `inset`. Token `--shadow-blue` został w `:root` tylko dla `design-system.html` — strona go nie używa. Detektor zgłasza jeszcze `#06112d` (cień kadru w hero) — to fałszywy alarm, granatowy cień elewacji z 34px przesunięcia
- **Kontrast w stopce (26.09.2026):** drobny tekst (`.footer-subnav a`, `.footer-bottom`, `.footer-bottom-links a`) jest `--color-text-muted` (#94A3B8, 5.4–6.6:1 na gradiencie stopki). Wcześniej `rgba(148,163,184,0.72)` i `#64748B` miały 2.9–3.8:1 — nie wracaj do przygaszania alfą; hierarchię podmenu robi rozmiar 13px i wcięcie z linią
- **Wejście nav jest w CSS** (`@keyframes nav-in` na `html.js #nav`), nie w JS — dawny `nav.style.opacity = 0` w `DOMContentLoaded` chował już widoczny pasek i pokazywał go ponownie (mignięcie). Usunięte z JS wszystkich 5 stron
- **Gradient pierścienia hero** bierze kolory z tokenów `--color-yellow` / `--color-amber` / `--color-orange` przez `.svc-hero-ring stop:nth-child(n)` — CSS nadpisuje atrybuty `stop-color` z HTML
- **Kontrast i focus (audyt 25.09.2026):** lead hero `--case` ma `rgba(255,255,255,0.94)` (0.82 dawało ~4.0:1 na niebieskim — dotyczy wszystkich 4 podstron). Focus ring jest globalnie niebieski, ale w `.footer-section` i `.svc-cta-card` żółty (niebieski na granacie ~2.9:1). Nowa ciemna sekcja z elementami focusowalnymi = dopisz ją do tej reguły przy `:focus-visible` na początku `style.css`
- **`.fade-up` przy `prefers-reduced-motion`:** bez przesunięcia, tylko przenikanie `opacity` 0.3s — zmiana stanu zostaje, ruch znika
- **Obszary dotyku:** sekcja „OBSZARY DOTYKU” w `style.css` (przed klasami pomocniczymi). Małe elementy klikalne dostają pod `@media (pointer: coarse)` niewidoczny `::after` z ujemnym `inset` — cel 44 px dla przycisków/ikon, min. 24 px (WCAG 2.5.8) dla linków w gęstych listach stopki, gdzie większy obszar nachodziłby na sąsiada. Nowy mały link/przycisk = dopisz go tam; element, który już używa `::after`, wymaga innego rozwiązania (np. `padding` + ujemny `margin`)
- **Kolory przez tokeny:** hex równy tokenowi z `:root` zapisuj jako `var(--…)` (`color` → `--color-text-*`, `background` → `--color-bg-*`). Żółty i `--color-blue-light` nigdy jako kolor tekstu na jasnym tle — nie przechodzą kontrastu
- Custom style TYLKO w `style.css` — nie dodawaj `<style>` inline do HTML
- **Martwy CSS usunięty 25.09.2026** (−369 reguł, 150 → 107 KB): `offer-*`, `feat-*`, `testi-*`, `body.offer-dark`, stare `bento-*`, `about-*`, `proc-intro*`/`proc-over*`, `me-statcard`/`me-bar*`, `.svc-hero-label*`/`-accent`, `.proc-step-ghost`/`-icon` i in. Jeśli dalej w tym pliku coś jest opisane jako „pozostało w `style.css` jako martwy kod”, to **już tego nie ma**. Kryterium usunięcia: każda klasa w selektorze nie występuje tekstowo w żadnym `*.html` (łącznie z JS i `design-system.html`); wyjątek to klasy dodawane przez biblioteki (`.lenis*`), które zostały
- Klasy pomocnicze w stylu Tailwinda (`mx-auto`, `px-6`, `mb-20`, `text-center`…) tylko do prostego layoutu, nie do komponentów; są zdefiniowane ręcznie na końcu `style.css` (brak Tailwind CDN)
- Inline style (`style="..."`) tylko dla `transition-delay` na animowanych elementach
- Nazwy klas: kebab-case, prefiks sekcji: `.benefit-*`, `.bento-*`, `.process-*`, `.usp-*`, `.about-*`, `.footer-*`
- Media queries bezpośrednio po stylach sekcji której dotyczą, w kolejności: `max-width: 767px` → `min-width: 768px and max-width: 1023px`

---

## Ważne decyzje projektowe

- Nagłówki hero podstron: **wszystkie 4 podstrony mają teraz to samo niebieskie hero `--case`** (`oferta.html`, `proces.html`, `kontakt.html`, `omnie.html`), więc akcent w H1 wszędzie robi **grubość fontu** (linia 300 nad linią 800) — niebieski na niebieskim byłby niewidoczny. Akcent kolorem przenosi się do leadu i jest **żółty**. Skutek uboczny ujednolicenia (01.09.2026): `.svc-hero-h1-accent` oraz `.svc-hero-label*` (badge) **nie są już używane w żadnym HTML-u** i zostają w `style.css` jako martwy kod — razem z jasnym wariantem `.svc-hero--b` (gradient + kratka) i regułą maski kratki dla `body.process-page` / `body.contact-page`. `index.html` ma własne wyróżnienie niebieskim tekstem (`.hero-highlight-wrap`, do 15.11.2026 żółty na granatowym skosie).
- Nav: `.nav-wrapper` **NIE trzyma już boksu sekcji** (`max-width: 1440px; padding: 0 24px`). Od 01.09.2026 jest to `max-width: 2000px; padding: 0 clamp(24px, 7.5vw, 150px)` — pill zajmuje ~85% szerokości okna, tak jak w referencji, i sięga w prawo mniej więcej do krawędzi mockupu wychodzącego poza kontener hero. **Skutek: logo nie równa się już z H1 sekcji poniżej** i to jest zamierzone; dawna reguła „krawędzie pilla = krawędzie treści" nie obowiązuje. Zmiana `.max-w-container` **nie** wymaga już zmiany `.nav-wrapper`.
- Nav nad hero ma **glassmorphism**, a nie płaskie szkło jak wcześniej: dawny stan hero to było `alpha 0.32` + `blur 12` bez wyraźnego obrysu, czyli mleczna plama. Teraz efekt niesie **blur 16px przy ticie 0.22–0.30** plus jasny hairline i inset highlight — pasek czyta się jak tafla szkła, a nie jak półprzezroczysty prostokąt. Gęstnieje dopiero po opuszczeniu sekcji hero (patrz „Nawigacja"). Konsekwencja: na `index.html` przez całą wysokość hero (~100vh) przewija się pod paskiem mockup telefonu — widać go rozmytego przez szkło, a czytelność linków dodatkowo wspiera `text-shadow` w `#nav:not(.nav--solid)`.
- Nav **przestał się kurczyć przy scrollu (15.09.2026, na życzenie)** — wcześniej pill fizycznie zmniejszał wysokość z 80px do 62px (mobile 68→56) po ~60px scrolla, z osobnym tweenem GSAP i sprężystym `back.out` przy powrocie na górę. Cały ten mechanizm (`NAV_STATES`, `paintNavSize`, `sizeTween`, `setNavCompact`, klasa `.scrolled` jako nośnik rozmiaru) został **usunięty**, nie tylko wyłączony — `--nav-h`/`--nav-px`/`--nav-logo`/`--nav-cta-h`/`--nav-link-px` są teraz stałymi wartościami w CSS, identycznymi z dawnym stanem „hero". Jedyna rzecz, która nadal się animuje przy scrollu, to **gęstość szkła** (`--nav-glass-p`, klasa `.nav--solid`) — ten mechanizm jest osobny i nietknięty. `--nav-squeeze` (zwężanie pilla w stanie compact) zniknęło razem z rozmiarem — nie ma już czego zwężać.
- Hero: treść do lewej, kontener `w-full` — bez wewnętrznego `max-width` żeby H1 mieścił się w jednej linii
- Hero highlight (`dla lokalnych biznesów`) — niebieski tekst bez tła (granatowy skos usunięty 15.11.2026)
- Bento: białe kafelki na niebieskim gradiencie (nie ciemne jak w PRD)
- Co zyskasz: jasne tło (nie ciemne jak w PRD) — karty z okrągłymi strzałkami
- Sekcja O mnie: zdjęcie z `opacity: 0.88` żeby miękko wtapiało się w navy tło
- Footer: ciemne tło `var(--color-navy)` (#1A2540) — spójność z sekcją O mnie, tekst dostosowany do ciemnego tła
- Logo (wordmark): `img/logopin3Dv1.png` (64×64px nav, 40×40px footer) + tekst w **wersalikach** — `LOKALNE` (800) + `WWW.PL` (300), **oba w tym samym kolorze**, `letter-spacing: 0.015em`. Kontrast robi wyłącznie grubość fontu, nie kolor (wcześniej druga część była szara `#64748B`/muted). Wersaliki wymusza CSS (`text-transform: uppercase` na `.logo-text` i `.footer-logo-text`), HTML zostaje pisany małymi literami — dzięki temu zmiana propaguje się na wszystkie 5 stron ze wspólnego `style.css`. W wariancie `nav--light` i w stopce druga część jest jasna z `opacity` ~0.9, nie przygaszona kolorem.

---

## Protokół aktualizacji dokumentacji

### Kiedy aktualizować CLAUDE.md

**Po każdej zrealizowanej sekcji:**

- Zmień status w tabeli sekcji: `❌ brakuje` → `✅ gotowe`
- Dodaj wpis opisujący sekcję (tło, layout, klasy CSS) analogicznie do istniejących

**Po każdej decyzji projektowej odbiegającej od PRD:**

- Dodaj wpis w sekcji "Ważne decyzje projektowe" z uzasadnieniem

**Po dodaniu nowego pliku graficznego:**

- Dodaj pozycję w liście `img/` w sekcji "Struktura plików"

**Po dodaniu nowej konwencji CSS/HTML:**

- Zaktualizuj sekcję "Konwencje CSS"

### Kiedy aktualizować PRD_lokalnewww.md

- Po rozstrzygnięciu otwartej decyzji → zmień status w tabeli sekcji 12 na ✅ i wpisz wynik
- Po zmianie zakresu lub wymagań → zaktualizuj odpowiednią sekcję 6.x
- Po ukończeniu etapu milestones (sekcja 10) → oznacz etap jako zrealizowany

### Kiedy i jak aktualizować design-system.html

`design-system.html` to żywa dokumentacja wizualna — musi odzwierciedlać aktualny stan `style.css` i `index.html`.

**Aktualizuj po każdej pracy UI, która wprowadza:**

- Nowy komponent lub wariant (nowa klasa CSS np. `.contact-*`)
- Zmianę w design tokensach (kolory, typography, shadows w `:root`)
- Nowy wzorzec animacji lub micro-interaction
- Nową sekcję strony (dodaj sekcję w sidebarsie + sekcję demo w main)

**Zasady aktualizacji design-system.html:**

- Każdy nowy komponent: osobna `.ds-section` z tytułem, opisem i live demo
- Tokeny CSS zawsze zsynchronizowane z wartościami z `style.css :root`
- Sidebar nawigacja: dodaj link do nowej sekcji w odpowiedniej grupie (`ds-nav-group`)
- Status badge sekcji: `Live` (zaimplementowane w index.html) vs `Draft` (planowane)

**Format nowej sekcji w design-system.html:**

```html
<section class="ds-section" id="contact">
  <div class="ds-section-header">
    <h2 class="ds-section-title">Kontakt</h2>
    <span class="ds-badge ds-badge--live">Live</span>
  </div>
  <p class="ds-section-desc">Opis komponentu...</p>
  <!-- live demo lub code snippet -->
</section>
```
