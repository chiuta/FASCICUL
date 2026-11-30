# FASCICUL

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.2.3 · **Naposledy aktualizované:** 2026-11-22

**Stav:** experimentálny · **Offline:** úplne po načítaní stránky; prepojenie telefónov funguje iba v tej istej lokálnej sieti (bez STUN/TURN)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Telefóny ↔ dataprojektor.** Jediný súbor HTML (`fascicul.html`), ktorý prepája telefóny účastníkov so zariadením pripojeným k dataprojektoru a poskytuje im spoločnú tabuľu: kreslenie, poznámky, obrázky, laserový ukazovateľ, živá kamera. Bez účtu, bez sledovania, bez serverov tretích strán, bez závislostí. Súčasť série „bez hraníc“ / trade‑free.

Obsah tabule putuje **priamo medzi zariadeniami** (WebRTC), nie cez žiadny server.

## Nahrané relácie (v2.0.0)

**⏺ Nahrávať** (horná lišta) uchováva tabuľu ako **záznam udalostí**: ťahy, poznámky, obrázky, presuny a mazania s ich časovaním (počnúc aktuálnou tabuľou). **🎞️ Nahrávky** otvorí prehrávanie (prehrať/pozastaviť, pretáčanie, 1×/2×/4×; dlhé pauzy sa skracujú na 1,5 s) a export: **PDF** (až 8 strán s fázami relácie), animovaný **GIF** 480×270 (pevná paleta 216+40 farieb) a **.rec.json** (uloženie/opätovné načítanie, každá udalosť je overená). **Obmedzenia:** laser a živé kamery sa nenahrávajú; nahrávka sa nachádza v pamäti stránky (najviac približne 12 MB), kým ju neuložíte.

## Rýchly štart

1. Všetky zariadenia v tej istej sieti (Wi‑Fi alebo hotspot telefónu).
2. Na zariadení pri dataprojektore otvorte `fascicul.html` a vyberte **Screen**. Zobrazí sa kód QR.
3. Na telefónoch naskenujte kód aplikáciou **Fotoaparát**: stránka sa otvorí a telefón sa pripojí sám. Obrazovka žiada o schválenie každého nového telefónu (dá sa to vypnúť).

Pre krok 3 potrebujú telefóny aplikáciu. Tri možnosti:

| Možnosť | Ako | Poznámky |
|---|---|---|
| **Relé na telefóne s hotspotom** (odporúčané) | `node fascicul-releu.js` v Termuxe, pozri nižšie | Relé zároveň sprístupňuje aplikáciu; na ostatné telefóny netreba nič inštalovať |
| **Webová adresa** | otvorte <https://chiuta.github.io/FASCICUL/> alebo umiestnite `fascicul.html` na ľubovoľný statický hosting (YunoHost…) | HTTPS ⇒ fotoaparát, skenovanie QR a živá kamera fungujú všade |
| **Odoslaný súbor** | pošlite `fascicul.html` na telefóny | Použije sa „manuálne spárovanie“ (dva kódy QR na telefón) |

## Relé na telefóne s hotspotom (Android + Termux)

Telefón, ktorý poskytuje hotspot, spúšťa malé signalizačné relé kompatibilné s `ntfy` (Node, bez závislostí). Relé prenáša iba krátke správy o pripojení; **nevidí obsah tabule**.

```sh
pkg install nodejs
termux-setup-storage
# spustite hotspot (s heslom WPA2), potom:
cd ~/storage/downloads          # aici stau fascicul-releu.js și fascicul.html
termux-wake-lock
node fascicul-releu.js
```

Relé vypíše adresu (zvyčajne `http://192.168.43.1:8080`) a vypíše ju znova, ak sa zmení. Na zariadení pri dataprojektore otvorte adresu, vyberte **Screen** a ukážte kód QR telefónom. Premenné: `PORT`, `HOST`, `ALLOW_ORIGIN` (ďalšie pôvody, oddelené čiarkou).

Cez `http://` (lokálne relé) prehliadače blokujú fotoaparát: skenovanie QR *priamo v aplikácii* a živá kamera tam nefungujú; tabuľa, poznámky, fotografie z galérie a laser fungujú a skenovanie aplikáciou Fotoaparát na telefóne funguje tak či tak. Kto potrebuje živú kameru, otvorí `fascicul.html` lokálne v telefóne (zabezpečený kontext) a adresu relé zadá v *Rozšírených nastaveniach*.

## Čo tabuľa dokáže

- pero (4 hrúbky, 6 farieb), poznámky, obrázky (JPEG/PNG, so zmenou veľkosti), guma, laser, presúvanie / zmena veľkosti, priblíženie dvoma prstami;
- živá kamera telefónu na obrazovke (s prepínaním prednej/zadnej);
- režim **Prezentácia** (bez tlačidiel; ľavý horný roh alebo Esc ich vráti), celá obrazovka, čierne alebo biele pozadie;
- zámka úprav (telefónom zostane iba laser);
- export do **PNG**; ukladanie / načítanie **relácie** (`.json`, s obrázkami);
- Ctrl+Z, Delete, Esc na klávesnici obrazovky.

## Netestované na iOS a textový sprievodca pripojením

**Netestované na iOS:** aplikácia nebola testovaná na skutočnom iPhone/iPade ani v iOS Safari. Nič tu netvrdí, že tam funguje; poznámky o iPhone v tomto README sú očakávania odvodené od možností prehliadačov, nie výsledky testov. Hlásenia od používateľov iOS sú vítané.

**Testované / netestované (čo testy repozitára skutočne pokrývajú):**

| Prostredie | Stav | Základ |
|---|---|---|
| Chromium (Playwright, emulované viewporty, viacero kontextov prehliadača v úlohe obrazovky a telefónov) | testované | `tests/*.test.mjs`, `test/e2e_*.py` |
| Lokálne relé (Node.js `fascicul-releu.js`) | testované | `test/relay.test.js`, `test/e2e_relay.py` |
| Skutočné telefóny s Androidom (Chrome alebo iné prehliadače) | **netestované** | žiadne testy na fyzických zariadeniach |
| iPhone / iPad (Safari iOS) | **netestované** | pozri vyššie |
| Firefox, Safari na počítači, Edge | **netestované** | v týchto prehliadačoch nie sú automatizované testy |
| Skutočný dataprojektor a skutočné siete (Wi-Fi v miestnosti, hotspot telefónu, hosťovské siete s izoláciou klientov) | **netestované** | testy bežia na jednom stroji |

„Testované“ znamená automatizované testy v emulovanom Chromiu, nie záruku na každom zariadení. Netvrdia sa žiadne iné výsledky.

**Sprievodca pripojením (text):**
1. Všetky zariadenia dajte do tej istej siete: Wi-Fi miestnosti alebo hotspot jedného telefónu (s heslom WPA2). Hosťovské siete s „izoláciou klientov“ prepojenie blokujú.
2. Na zariadení pri dataprojektore otvorte aplikáciu a stlačte **Screen**. Zobrazí sa kód QR.
3. Na každom telefóne otvorte aplikáciu Fotoaparát a namierte ju na kód QR; otvorte odkaz, ktorý sa zobrazí. Telefón sa pripojí sám.
4. Na obrazovke schváľte každý nový telefón (ak nie je zapnuté „Prijať všetkých“).
5. Ak sa telefón nepripojí: skontrolujte, či je v tej istej sieti, znova načítajte stránku v telefóne a naskenujte znova; ak to stále zlyháva, použite „Manuálne spárovanie“ (dva kódy QR na telefón) alebo relé na telefóne s hotspotom (pozri vyššie).

Domovská stránka má teraz skladací **animovaný sprievodca krok za krokom** (5 krokov, Späť/Ďalej, voliteľné automatické prehrávanie, animácie vypnuté pri zníženom pohybe) vo všetkých 8 jazykoch (RO a EN napísané; ostatné sú automatické preklady). Skutočný **video** návod zatiaľ nevznikol.

## Bezpečnosť a obmedzenia (prečítajte si)

- **Miestnosť na pripojenie** má náhodný tajný kód (v kóde QR). Kto ho nedostal, nemôže posielať žiadosti o pripojenie. Hotspot musí mať heslo.
- Každý nový telefón musí byť **schválený** obrazovkou (voliteľne: „Prijať všetkých“).
- Správy od účastníkov sa overujú a obmedzujú (objekty, obrázky, frekvencia); telefón, ktorý zaplavuje kanál, sa odpojí. Účastníci môžu odstrániť alebo presunúť akýkoľvek prvok na tabuli: je to spolupracovná tabuľa a nemá práva podľa autora.
- Politika zabezpečenia obsahu (CSP) zakazuje externé skripty a `eval`; aplikácia nenačítava nič z internetu.
- Cez `http://` nie je prevádzka v lokálnej sieti šifrovaná transportom (obsah tabule putuje šifrovane cez WebRTC, kódy na pripojenie nie). Nepoužívajte relé v nezabezpečených verejných sieťach.
- iPhone: môže byť telefónom účastníka aj obrazovkou, ale nemôže spúšťať relé (Node). V Safari/Firefoxe chýba `BarcodeDetector` (skenovanie v aplikácii) — použite aplikáciu Fotoaparát.
- Wi‑Fi s „izoláciou klientov“ (hosťovské siete) blokuje priame spojenie: použite hotspot telefónu.
- Žiadny server STUN/TURN: funguje v tej istej lokálnej sieti. Vlastný STUN možno nastaviť v *Rozšírených nastaveniach*.

## Vývoj

```
src/app.html          application source (with the /*__RELAY_SRC__*/ marker)
fascicul-releu.js     the relay (single source; embedded into the app)
build.js              node build.js  →  fascicul.html (single file) + index.html (identical copy, for GitHub Pages)
(after kit release)   node build.js --from-index  →  rewrites src/app.html from index.html (once the kit has patched index.html in place)
```

Testy vykonané počas vývoja (Chromium + Playwright): párovanie cez relé s aktívnymi kandidátmi mDNS, schválenie / zamietnutie, nepriateľskí účastníci (poškodené správy, zahltenie, falšovanie, obrázky počas prenosu), automatické opätovné pripojenie, heartbeat, živá kamera s falošným zariadením, dekódovanie kódov QR vykreslených pomocou OpenCV, uložená/načítaná relácia.

## História / Zoznam zmien

### 1.2.8 — 2026-10-23

- Oprava: relé už nepoškodzuje znaky UTF-8 (napr. diakritiku v názve telefónu) rozdelené medzi bloky TCP.

### 1.2.7 — 2026-10-23
- Natívne alert/confirm/prompt nahradené prístupnými, preloženými dialógmi FFF.dialog (fff-kit 1.2.0).

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu. Dotykové plochy/text opravené v aplikácii.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 s 600 000 iteráciami, ochrana proti clickjackingu.

### 1.2.3 — 2026-10-22
- Priblíženie štipnutím už nie je na telefónoch blokované (odstránené user-scalable=no); práve jeden H1 na obrazovku a landmark main; polia s kódom len na čítanie majú prístupné názvy.
- Na verejnom hostingu (napr. GitHub Pages) aplikácia už nesonduje /fsc-health, ktoré vracalo iba 404 a chybu v konzole; relé sa hľadá iba na adresách lokálnej siete (IP, localhost, .local) alebo na adrese nastavenej v Rozšírených nastaveniach.
- Offline: skutočný service worker a manifest webovej aplikácie s ikonami (inštalovateľné; stránka sa otvorí bez internetu, čo je dôležité v sieti iba s hotspotom).
- Bezpečnosť: script-src už nepoužíva 'unsafe-inline' (inline skripty iba podľa hashu; jediný inline handler bol presunutý do kódu). Pole adresy relé v Rozšírených nastaveniach sa overuje (iba http/https) s preloženou správou.

### 1.2.2 — 2026-10-22
- Taliančina: krok nastavenia relé teraz pomenúva priečinok sťahovaní po taliansky („cartella dei download“) namiesto holého anglického slova.

### 1.2.1 — 2026-10-22
- Oprava prekladu: názov automatickej miestnosti, obrazovka „spojenie stratené“ a zástupný text manuálneho párovania teraz sledujú jazyk rozhrania; komentáre v kóde v README sú lokalizované.

## Licencia

[MIT](LICENSE) © Alexio (Alexandru‑Ionuț Chiuță)
