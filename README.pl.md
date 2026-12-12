# FASCICUL

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.2.3 · **Ostatnia aktualizacja:** 2026-11-22

**Status:** eksperymentalny · **Offline:** w pełni po załadowaniu strony; połączenie telefonów działa tylko w tej samej sieci lokalnej (bez STUN/TURN)

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Telefony ↔ projektor.** Pojedynczy plik HTML (`fascicul.html`), który łączy telefony uczestników z urządzeniem podłączonym do projektora i daje im wspólną tablicę: rysowanie, notatki, obrazy, wskaźnik laserowy, kamera na żywo. Bez konta, bez śledzenia, bez serwerów stron trzecich, bez zależności. Część serii „bez granic” / trade‑free.

Zawartość tablicy przesyłana jest **bezpośrednio między urządzeniami** (WebRTC), a nie przez żaden serwer.

## Nagrane sesje (v2.0.0)

**⏺ Nagrywaj** (górny pasek) zachowuje tablicę jako **dziennik zdarzeń**: pociągnięcia, notatki, obrazy, przesunięcia i usunięcia wraz z ich czasem (począwszy od bieżącej tablicy). **🎞️ Nagrania** otwiera odtwarzanie (odtwórz/pauza, przewijanie, 1×/2×/4×; długie pauzy są skracane do 1,5 s) oraz eksport: **PDF** (do 8 stron z etapami sesji), animowany **GIF** 480×270 (stała paleta 216+40 kolorów) i **.rec.json** (zapis/ponowne wczytanie, każde zdarzenie jest walidowane). **Ograniczenia:** laser i kamery na żywo nie są nagrywane; nagranie znajduje się w pamięci strony (maksymalnie około 12 MB), dopóki go nie zapiszesz.

## Szybki start

1. Wszystkie urządzenia w tej samej sieci (Wi‑Fi lub hotspot telefonu).
2. Na urządzeniu przy projektorze otwórz `fascicul.html` i wybierz **Screen**. Pojawi się kod QR.
3. Na telefonach zeskanuj kod aplikacją **Aparat**: strona się otworzy, a telefon dołączy sam. Ekran prosi o zatwierdzenie każdego nowego telefonu (można to wyłączyć).

Do kroku 3 telefony potrzebują aplikacji. Trzy możliwości:

| Opcja | Jak | Uwagi |
|---|---|---|
| **Przekaźnik na telefonie z hotspotem** (zalecane) | `node fascicul-releu.js` w Termux, patrz niżej | Przekaźnik udostępnia też aplikację; na pozostałych telefonach nie trzeba nic instalować |
| **Adres internetowy** | otwórz <https://chiuta.github.io/FASCICUL/> lub umieść `fascicul.html` na dowolnym hostingu statycznym (YunoHost…) | HTTPS ⇒ aparat, skanowanie QR i kamera na żywo działają wszędzie |
| **Przesłany plik** | wyślij `fascicul.html` na telefony | Używane jest „parowanie ręczne” (dwa kody QR na telefon) |

## Przekaźnik na telefonie z hotspotem (Android + Termux)

Telefon udostępniający hotspot uruchamia mały przekaźnik sygnalizacyjny zgodny z `ntfy` (Node, bez zależności). Przekaźnik przekazuje tylko krótkie komunikaty o połączeniu; **nie widzi zawartości tablicy**.

```sh
pkg install nodejs
termux-setup-storage
# uruchom hotspot (z hasłem WPA2), następnie:
cd ~/storage/downloads          # aici stau fascicul-releu.js și fascicul.html
termux-wake-lock
node fascicul-releu.js
```

Przekaźnik wypisuje adres (zwykle `http://192.168.43.1:8080`) i wypisuje go ponownie, jeśli się zmieni. Na urządzeniu przy projektorze otwórz ten adres, wybierz **Screen** i pokaż kod QR telefonom. Zmienne: `PORT`, `HOST`, `ALLOW_ORIGIN` (dodatkowe źródła, oddzielone przecinkami).

Przez `http://` (przekaźnik lokalny) przeglądarki blokują aparat: skanowanie QR *z poziomu aplikacji* i kamera na żywo tam nie działają; tablica, notatki, zdjęcia z galerii i laser działają, a skanowanie aplikacją Aparat w telefonie i tak działa. Kto potrzebuje kamery na żywo, otwiera `fascicul.html` lokalnie w telefonie (bezpieczny kontekst) i wpisuje adres przekaźnika w *Ustawieniach zaawansowanych*.

## Co potrafi tablica

- pióro (4 grubości, 6 kolorów), notatki, obrazy (JPEG/PNG, ze zmianą rozmiaru), gumka, laser, przesuwanie / zmiana rozmiaru, powiększanie dwoma palcami;
- kamera telefonu na żywo na ekranie (z przełączaniem przód/tył);
- tryb **Prezentacja** (bez przycisków; lewy górny róg lub Esc je przywraca), pełny ekran, czarne lub białe tło;
- blokada edycji (telefonom pozostaje tylko laser);
- eksport do **PNG**; zapis / wczytanie **sesji** (`.json`, z obrazami);
- Ctrl+Z, Delete, Esc na klawiaturze ekranu.

## Nie testowano na iOS oraz tekstowy przewodnik połączenia

**Nie testowano na iOS:** aplikacja nie była testowana na prawdziwym iPhonie/iPadzie ani w iOS Safari. Nic tutaj nie twierdzi, że tam działa; uwagi o iPhonie w tym README to oczekiwania wynikające z możliwości przeglądarek, a nie wyniki testów. Zgłoszenia od użytkowników iOS są mile widziane.

**Testowano / nie testowano (co faktycznie obejmują testy repozytorium):**

| Środowisko | Stan | Podstawa |
|---|---|---|
| Chromium (Playwright, emulowane viewporty, kilka kontekstów przeglądarki pełniących rolę ekranu i telefonów) | testowano | `tests/*.test.mjs`, `test/e2e_*.py` |
| Przekaźnik lokalny (Node.js `fascicul-releu.js`) | testowano | `test/relay.test.js`, `test/e2e_relay.py` |
| Prawdziwe telefony z Androidem (Chrome lub inne przeglądarki) | **nie testowano** | brak testów na urządzeniach fizycznych |
| iPhone / iPad (Safari iOS) | **nie testowano** | patrz wyżej |
| Firefox, Safari na komputerze, Edge | **nie testowano** | brak testów automatycznych w tych przeglądarkach |
| Prawdziwy projektor i prawdziwe sieci (Wi-Fi sali, hotspot telefonu, sieci dla gości z izolacją klientów) | **nie testowano** | testy działają na jednej maszynie |

„Testowano” oznacza testy automatyczne na emulowanym Chromium, a nie gwarancję na każdym urządzeniu. Nie podaje się żadnych innych wyników.

**Przewodnik połączenia (tekst):**
1. Połącz wszystkie urządzenia z tą samą siecią: Wi-Fi sali lub hotspotem jednego telefonu (z hasłem WPA2). Sieci dla gości z „izolacją klientów” blokują połączenie.
2. Na urządzeniu przy projektorze otwórz aplikację i naciśnij **Screen**. Pojawi się kod QR.
3. Na każdym telefonie otwórz aplikację Aparat i skieruj ją na kod QR; otwórz wyświetlony link. Telefon dołączy sam.
4. Na ekranie zatwierdź każdy nowy telefon (chyba że włączono „Akceptuj wszystkich”).
5. Jeśli telefon nie dołącza: sprawdź, czy jest w tej samej sieci, przeładuj stronę w telefonie i zeskanuj ponownie; jeśli nadal się nie udaje, użyj „Parowania ręcznego” (dwa kody QR na telefon) lub przekaźnika na telefonie z hotspotem (patrz wyżej).

Strona główna ma teraz składany **animowany przewodnik krok po kroku** (5 kroków, Wstecz/Dalej, opcjonalne automatyczne odtwarzanie, animacje wyłączone przy ograniczonym ruchu) we wszystkich 8 językach (RO i EN napisane; pozostałe to tłumaczenia automatyczne). Prawdziwy przewodnik **wideo** nie został przygotowany.

## Bezpieczeństwo i ograniczenia (prosimy przeczytać)

- **Pokój połączenia** ma losowy tajny kod (w kodzie QR). Kto go nie otrzymał, nie może wysyłać próśb o dołączenie. Hotspot musi mieć hasło.
- Każdy nowy telefon musi zostać **zatwierdzony** przez ekran (opcjonalnie: „Akceptuj wszystkich”).
- Wiadomości od uczestników są walidowane i ograniczane (obiekty, obrazy, częstotliwość); telefon zalewający kanał zostaje odłączony. Uczestnicy mogą usuwać lub przesuwać każdy element tablicy: jest to tablica współpracy i nie ma uprawnień według autora.
- Polityka bezpieczeństwa treści (CSP) zabrania zewnętrznych skryptów i `eval`; aplikacja niczego nie ładuje z internetu.
- Przez `http://` ruch w sieci lokalnej nie jest szyfrowany na poziomie transportu (zawartość tablicy podróżuje szyfrowana przez WebRTC, kody połączenia nie). Nie używaj przekaźnika w niezabezpieczonych sieciach publicznych.
- iPhone: może być telefonem uczestnika i ekranem, ale nie może uruchomić przekaźnika (Node). W Safari/Firefoksie brakuje `BarcodeDetector` (skanowanie w aplikacji) — użyj aplikacji Aparat.
- Wi‑Fi z „izolacją klientów” (sieci dla gości) blokuje połączenie bezpośrednie: użyj hotspotu telefonu.
- Brak serwera STUN/TURN: działa w tej samej sieci lokalnej. Własny STUN można ustawić w *Ustawieniach zaawansowanych*.

## Rozwój

```
src/app.html          application source (with the /*__RELAY_SRC__*/ marker)
fascicul-releu.js     the relay (single source; embedded into the app)
build.js              node build.js  →  fascicul.html (single file) + index.html (identical copy, for GitHub Pages)
(after kit release)   node build.js --from-index  →  rewrites src/app.html from index.html (once the kit has patched index.html in place)
```

Testy przeprowadzone podczas rozwoju (Chromium + Playwright): parowanie przez przekaźnik z aktywnymi kandydatami mDNS, zatwierdzanie / odrzucanie, wrogi uczestnicy (zniekształcone wiadomości, zalewanie, podszywanie się, obrazy w trakcie przesyłania), automatyczne ponowne łączenie, heartbeat, kamera na żywo z fałszywym urządzeniem, dekodowanie kodów QR wyrenderowanych za pomocą OpenCV, zapisana/wczytana sesja.

## Historia / Dziennik zmian

### 1.2.8 — 2026-10-23

- Poprawka: przekaźnik nie psuje już znaków UTF-8 (np. znaków diakrytycznych w nazwie telefonu) podzielonych między porcje TCP.

### 1.2.7 — 2026-10-23
- Natywne alert/confirm/prompt zastąpiono dostępnymi, przetłumaczonymi oknami dialogowymi FFF.dialog (fff-kit 1.2.0).

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu. Cele dotykowe/tekst poprawione w aplikacji.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem.

### 1.2.3 — 2026-10-22
- Powiększanie szczypnięciem nie jest już blokowane na telefonach (usunięto user-scalable=no); dokładnie jeden H1 na ekran i landmark main; pola kodu tylko do odczytu mają dostępne nazwy.
- Na publicznym hostingu (np. GitHub Pages) aplikacja nie odpytuje już /fsc-health, co zwracało tylko 404 i błąd w konsoli; przekaźnika szuka się tylko pod adresami sieci lokalnej (IP, localhost, .local) lub pod adresem ustawionym w Ustawieniach zaawansowanych.
- Offline: prawdziwy service worker i manifest aplikacji internetowej z ikonami (możliwa instalacja; strona otwiera się bez internetu, co jest ważne w sieci tylko z hotspotem).
- Bezpieczeństwo: script-src nie używa już 'unsafe-inline' (skrypty inline tylko według hasha; jedyny inline handler przeniesiono do kodu). Pole adresu przekaźnika w Ustawieniach zaawansowanych jest walidowane (tylko http/https), z przetłumaczonym komunikatem.

### 1.2.2 — 2026-10-22
- Włoski: krok konfiguracji przekaźnika nazywa teraz folder pobranych plików po włosku („cartella dei download”) zamiast gołego angielskiego słowa.

### 1.2.1 — 2026-10-22
- Poprawka tłumaczenia: tytuł pokoju automatycznego, ekran „połączenie utracone” i tekst zastępczy parowania ręcznego podążają teraz za językiem interfejsu; komentarze w kodzie w README są zlokalizowane.

## Licencja

[MIT](LICENSE) © Alexio (Alexandru‑Ionuț Chiuță)
