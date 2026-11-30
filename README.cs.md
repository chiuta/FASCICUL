# FASCICUL

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.2.3 · **Naposledy aktualizováno:** 2026-11-22

**Stav:** experimentální · **Offline:** plně po načtení stránky; propojení telefonů funguje jen ve stejné místní síti (bez STUN/TURN)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Telefony ↔ dataprojektor.** Jediný soubor HTML (`fascicul.html`), který propojuje telefony účastníků se zařízením připojeným k dataprojektoru a poskytuje jim společnou tabuli: kreslení, poznámky, obrázky, laserové ukazovátko, živá kamera. Bez účtu, bez sledování, bez serverů třetích stran, bez závislostí. Součást série „bez hranic“ / trade‑free.

Obsah tabule putuje **přímo mezi zařízeními** (WebRTC), nikoli přes žádný server.

## Nahrané relace (v2.0.0)

**⏺ Nahrávat** (horní lišta) uchovává tabuli jako **záznam událostí**: tahy, poznámky, obrázky, přesuny a mazání s jejich časováním (počínaje aktuální tabulí). **🎞️ Nahrávky** otevře přehrávání (přehrát/pozastavit, přetáčení, 1×/2×/4×; dlouhé pauzy se zkracují na 1,5 s) a export: **PDF** (až 8 stran s fázemi relace), animovaný **GIF** 480×270 (pevná paleta 216+40 barev) a **.rec.json** (uložení/opětovné načtení, každá událost je ověřena). **Omezení:** laser a živé kamery se nenahrávají; nahrávka je v paměti stránky (nejvýše asi 12 MB), dokud ji neuložíte.

## Rychlý start

1. Všechna zařízení ve stejné síti (Wi‑Fi nebo hotspot telefonu).
2. Na zařízení u projektoru otevřete `fascicul.html` a zvolte **Screen**. Zobrazí se kód QR.
3. Na telefonech naskenujte kód aplikací **Fotoaparát**: stránka se otevře a telefon se připojí sám. Obrazovka žádá o schválení každého nového telefonu (to lze vypnout).

Pro krok 3 potřebují telefony aplikaci. Tři možnosti:

| Možnost | Jak | Poznámky |
|---|---|---|
| **Relé na telefonu s hotspotem** (doporučeno) | `node fascicul-releu.js` v Termuxu, viz níže | Relé zároveň poskytuje aplikaci; na ostatní telefony není třeba nic instalovat |
| **Webová adresa** | otevřete <https://chiuta.github.io/FASCICUL/> nebo umístěte `fascicul.html` na jakýkoli statický hosting (YunoHost…) | HTTPS ⇒ fotoaparát, skenování QR a živá kamera fungují všude |
| **Odeslaný soubor** | pošlete `fascicul.html` na telefony | Použije se „ruční párování“ (dva kódy QR na telefon) |

## Relé na telefonu s hotspotem (Android + Termux)

Telefon, který poskytuje hotspot, spouští malé signalizační relé kompatibilní s `ntfy` (Node, bez závislostí). Relé předává jen krátké zprávy o připojení; **nevidí obsah tabule**.

```sh
pkg install nodejs
termux-setup-storage
# spusťte hotspot (s heslem WPA2), potom:
cd ~/storage/downloads          # aici stau fascicul-releu.js și fascicul.html
termux-wake-lock
node fascicul-releu.js
```

Relé vypíše adresu (obvykle `http://192.168.43.1:8080`) a vypíše ji znovu, pokud se změní. Na zařízení u projektoru otevřete adresu, zvolte **Screen** a ukažte kód QR telefonům. Proměnné: `PORT`, `HOST`, `ALLOW_ORIGIN` (další původy, oddělené čárkou).

Přes `http://` (místní relé) prohlížeče blokují fotoaparát: skenování QR *přímo v aplikaci* a živá kamera tam nefungují; tabule, poznámky, fotografie z galerie a laser fungují a skenování aplikací Fotoaparát v telefonu funguje tak či tak. Kdo potřebuje živou kameru, otevře `fascicul.html` lokálně v telefonu (zabezpečený kontext) a adresu relé zadá v *Pokročilých nastaveních*.

## Co tabule umí

- pero (4 tloušťky, 6 barev), poznámky, obrázky (JPEG/PNG, se změnou velikosti), guma, laser, přesouvání / změna velikosti, přiblížení dvěma prsty;
- živá kamera telefonu na obrazovce (s přepínáním přední/zadní);
- režim **Prezentace** (bez tlačítek; levý horní roh nebo Esc je vrátí), celá obrazovka, černé nebo bílé pozadí;
- zámek úprav (telefonům zůstane jen laser);
- export do **PNG**; ukládání / načítání **relace** (`.json`, s obrázky);
- Ctrl+Z, Delete, Esc na klávesnici obrazovky.

## Netestováno na iOS a textový průvodce připojením

**Netestováno na iOS:** aplikace nebyla testována na skutečném iPhonu/iPadu ani v iOS Safari. Nic zde netvrdí, že tam funguje; poznámky o iPhonu v tomto README jsou očekávání odvozená z možností prohlížečů, nikoli výsledky testů. Hlášení od uživatelů iOS jsou vítána.

**Testováno / netestováno (co testy repozitáře skutečně pokrývají):**

| Prostředí | Stav | Základ |
|---|---|---|
| Chromium (Playwright, emulované viewporty, několik kontextů prohlížeče v roli obrazovky a telefonů) | testováno | `tests/*.test.mjs`, `test/e2e_*.py` |
| Místní relé (Node.js `fascicul-releu.js`) | testováno | `test/relay.test.js`, `test/e2e_relay.py` |
| Skutečné telefony s Androidem (Chrome nebo jiné prohlížeče) | **netestováno** | žádné testy na fyzických zařízeních |
| iPhone / iPad (Safari iOS) | **netestováno** | viz výše |
| Firefox, Safari na počítači, Edge | **netestováno** | v těchto prohlížečích nejsou automatizované testy |
| Skutečný dataprojektor a skutečné sítě (Wi-Fi v místnosti, hotspot telefonu, hostovské sítě s izolací klientů) | **netestováno** | testy běží na jednom počítači |

„Testováno“ znamená automatizované testy v emulovaném Chromiu, nikoli záruku na každém zařízení. Netvrdí se žádné jiné výsledky.

**Průvodce připojením (text):**
1. Připojte všechna zařízení ke stejné síti: Wi-Fi místnosti nebo hotspotu jednoho telefonu (s heslem WPA2). Hostovské sítě s „izolací klientů“ spojení blokují.
2. Na zařízení u projektoru otevřete aplikaci a stiskněte **Screen**. Zobrazí se kód QR.
3. Na každém telefonu otevřete aplikaci Fotoaparát a zaměřte ji na kód QR; otevřete zobrazený odkaz. Telefon se připojí sám.
4. Na obrazovce schvalte každý nový telefon (pokud není zapnuto „Přijmout všechny“).
5. Pokud se telefon nepřipojí: zkontrolujte, zda je ve stejné síti, znovu načtěte stránku v telefonu a naskenujte znovu; pokud to stále selhává, použijte „Ruční párování“ (dva kódy QR na telefon) nebo relé na telefonu s hotspotem (viz výše).

Domovská stránka má nyní skládací **animovaného průvodce krok za krokem** (5 kroků, Zpět/Další, volitelné automatické přehrávání, animace vypnuté při omezeném pohybu) ve všech 8 jazycích (RO a EN napsány; ostatní jsou automatické překlady). Skutečný **video** návod nebyl vytvořen.

## Zabezpečení a omezení (přečtěte si)

- **Místnost pro připojení** má náhodný tajný kód (v kódu QR). Kdo jej nedostal, nemůže posílat žádosti o připojení. Hotspot musí mít heslo.
- Každý nový telefon musí být **schválen** obrazovkou (volitelně: „Přijmout všechny“).
- Zprávy od účastníků se ověřují a omezují (objekty, obrázky, frekvence); telefon, který zahlcuje kanál, je odpojen. Účastníci mohou smazat nebo přesunout jakýkoli prvek na tabuli: je to spolupracující tabule a nemá práva podle autora.
- Zásady zabezpečení obsahu (CSP) zakazují externí skripty a `eval`; aplikace nic nenačítá z internetu.
- Přes `http://` není provoz v místní síti šifrován transportem (obsah tabule putuje šifrovaně přes WebRTC, kódy pro připojení ne). Nepoužívejte relé v nezabezpečených veřejných sítích.
- iPhone: může být telefonem účastníka i obrazovkou, ale nemůže spouštět relé (Node). V Safari/Firefoxu chybí `BarcodeDetector` (skenování v aplikaci) — použijte aplikaci Fotoaparát.
- Wi‑Fi s „izolací klientů“ (hostovské sítě) blokuje přímé spojení: použijte hotspot telefonu.
- Žádný server STUN/TURN: funguje ve stejné místní síti. Vlastní STUN lze nastavit v *Pokročilých nastaveních*.

## Vývoj

```
src/app.html          application source (with the /*__RELAY_SRC__*/ marker)
fascicul-releu.js     the relay (single source; embedded into the app)
build.js              node build.js  →  fascicul.html (single file) + index.html (identical copy, for GitHub Pages)
(after kit release)   node build.js --from-index  →  rewrites src/app.html from index.html (once the kit has patched index.html in place)
```

Testy provedené během vývoje (Chromium + Playwright): párování přes relé s aktivními kandidáty mDNS, schválení / zamítnutí, nepřátelští účastníci (poškozené zprávy, zahlcení, podvržení, obrázky během přenosu), automatické opětovné připojení, heartbeat, živá kamera s falešným zařízením, dekódování kódů QR vykreslených pomocí OpenCV, uložená/načtená relace.

## Historie / Seznam změn

### 1.2.8 — 2026-10-23

- Oprava: relé již nepoškozuje znaky UTF-8 (např. diakritiku v názvu telefonu) rozdělené mezi bloky TCP.

### 1.2.7 — 2026-10-23
- Nativní alert/confirm/prompt nahrazeny přístupnými, přeloženými dialogy FFF.dialog (fff-kit 1.2.0).

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimální velikost textu. Dotykové plochy/text opraveny v aplikaci.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 s 600 000 iteracemi, ochrana proti clickjackingu.

### 1.2.3 — 2026-10-22
- Přiblížení štípnutím již není na telefonech blokováno (odstraněno user-scalable=no); právě jeden H1 na obrazovku a landmark main; pole s kódem jen pro čtení mají přístupné názvy.
- Na veřejném hostingu (např. GitHub Pages) aplikace již nesonduje /fsc-health, což vracelo jen 404 a chybu v konzoli; relé se hledá jen na adresách místní sítě (IP, localhost, .local) nebo na adrese nastavené v Pokročilých nastaveních.
- Offline: skutečný service worker a manifest webové aplikace s ikonami (instalovatelné; stránka se otevře bez internetu, což je důležité v síti jen s hotspotem).
- Zabezpečení: script-src již nepoužívá 'unsafe-inline' (inline skripty jen podle hashe; jediný inline handler byl přesunut do kódu). Pole adresy relé v Pokročilých nastaveních je ověřováno (jen http/https) s přeloženou zprávou.

### 1.2.2 — 2026-10-22
- Italština: krok nastavení relé nyní pojmenovává složku stahování italsky („cartella dei download“) místo holého anglického slova.

### 1.2.1 — 2026-10-22
- Oprava překladu: název automatické místnosti, obrazovka „spojení ztraceno“ a zástupný text ručního párování nyní sledují jazyk rozhraní; komentáře v kódu v README jsou lokalizovány.

## Licence

[MIT](LICENSE) © Alexio (Alexandru‑Ionuț Chiuță)
