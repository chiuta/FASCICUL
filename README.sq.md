# FASCICUL

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.2.3 · **Përditësuar së fundi:** 22 nëntor 2026

**Statusi:** eksperimental · **Jashtë linje:** plotësisht pasi të ngarkohet faqja; lidhja me telefonat funksionon vetëm në të njëjtën rrjet lokal (pa STUN/TURN)

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Telefonat ↔ video-projektori.** Një skedar i vetëm HTML (`fascicul.html`) që lidh telefonat e pjesëmarrësve me pajisjen e lidhur me video-projektorin dhe u jep një tabelë të përbashkët: vizatim, shënime, imazhe, tregues lazer, kamerë e drejtpërdrejtë. Pa llogari, pa gjurmim, pa serverë të palëve të treta, pa varësi. Pjesë e serisë "pa kufij" / trade‑free.

Përmbajtja e tabelës udhëton **drejtpërdrejt mes pajisjeve** (WebRTC), jo përmes ndonjë serveri.

## Seanca të regjistruara (v2.0.0)

**⏺ Regjistro** (shiriti i sipërm) e ruan tabelën si **regjistër ngjarjesh**: vija, shënime, imazhe, zhvendosje dhe fshirje me kohën e tyre (duke nisur nga tabela e tanishme). **🎞️ Regjistrimet** hap riprodhimin (luaj/pauzë, kërkim, 1×/2×/4×; pauzat e gjata shkurtohen në 1,5 s) dhe eksportin: **PDF** (deri në 8 faqe me fazat e seancës), **GIF** i animuar 480×270 (paletë fikse prej 216+40 ngjyrash) dhe **.rec.json** (ruaj/ringarko, çdo ngjarje validohet). **Kufizime:** lazeri dhe kamerat e drejtpërdrejta nuk regjistrohen; regjistrimi qëndron në memorien e faqes (rreth 12 MB maksimumi) derisa ta ruani.

## Fillimi i shpejtë

1. Të gjitha pajisjet në të njëjtën rrjet (Wi‑Fi ose hotspot i një telefoni).
2. Në pajisjen te projektori, hapni `fascicul.html` dhe zgjidhni **Ekrani**. Shfaqet një kod QR.
3. Në telefona, skanoni kodin me aplikacionin **Kamera**: faqja hapet dhe telefoni bashkohet vetë. Ekrani kërkon miratim për çdo telefon të ri (kjo mund të çaktivizohet).

Për hapin 3 telefonat kanë nevojë për aplikacionin. Tri mundësi:

| Mundësia | Si | Shënime |
|---|---|---|
| **Rele në telefonin me hotspot** (e rekomanduar) | `node fascicul-releu.js` në Termux, shihni më poshtë | Releja e shërben edhe aplikacionin; nuk instalohet asgjë në telefonat e tjerë |
| **Adresë uebi** | hapni <https://chiuta.github.io/FASCICUL/> ose vendoseni `fascicul.html` në çdo strehim statik (YunoHost…) | HTTPS ⇒ kamera e fotove, skanimi i QR dhe kamera e drejtpërdrejtë funksionojnë kudo |
| **Skedar i dërguar** | dërgojani `fascicul.html` telefonave | Përdoret "Çiftimi manual" (dy kode QR për telefon) |

## Releja në telefonin me hotspot (Android + Termux)

Telefoni që ofron hotspotin ekzekuton një rele të vogël sinjalizimi, e pajtueshme me `ntfy` (Node, pa varësi). Releja kalon vetëm mesazhet e shkurtra të lidhjes; **nuk mund ta shohë përmbajtjen e tabelës**.

```sh
pkg install nodejs
termux-setup-storage
# start the hotspot (with a WPA2 password), then:
cd ~/storage/downloads          # aici stau fascicul-releu.js și fascicul.html
termux-wake-lock
node fascicul-releu.js
```

Releja e shfaq adresën (zakonisht `http://192.168.43.1:8080`) dhe e shfaq sërish nëse ndryshon. Në pajisjen te projektori, hapni adresën, zgjidhni **Ekrani** dhe tregojuni telefonave kodin QR. Variablat: `PORT`, `HOST`, `ALLOW_ORIGIN` (origjina shtesë, të ndara me presje).

Mbi `http://` (rele lokale) shfletuesit e bllokojnë kamerën e fotove: skanimi i QR *nga brenda aplikacionit* dhe kamera e drejtpërdrejtë nuk funksionojnë aty; tabela, shënimet, fotot nga galeria dhe lazeri funksionojnë, ndërsa skanimi me aplikacionin Kamera të telefonit funksionon gjithsesi. Kush ka nevojë për kamerën e drejtpërdrejtë, e hap `fascicul.html` lokalisht në telefon (kontekst i sigurt) dhe e shkruan adresën e releut te *Cilësimet e avancuara*.

## Çfarë mund të bëjë tabela

- laps (4 trashësi, 6 ngjyra), shënime, imazhe (JPEG/PNG, të ridimensionuara), gomë, lazer, zhvendosje / ndryshim përmasash, zmadhim me dy gishta;
- kamera e drejtpërdrejtë e një telefoni në ekran (me ndërrim para/prapa);
- mënyra **Prezantim** (pa butona; këndi lart majtas ose Esc i kthen), ekran i plotë, sfond i zi ose i bardhë;
- kyçje e redaktimit (telefonave u mbetet vetëm lazeri);
- eksport **PNG**; ruajtje / ngarkim i një **seance** (`.json`, me imazhe);
- Ctrl+Z, Delete, Esc në tastierën e ekranit.

## I patestuar në iOS dhe një udhëzues teksti për lidhjen

**I patestuar në iOS:** aplikacioni nuk është testuar në një iPhone/iPad të vërtetë ose në Safari iOS. Asgjë këtu nuk pretendon se funksionon atje; shënimet për iPhone në këtë README janë pritshmëri të bazuara në aftësitë e shfletuesit, jo rezultate testimi. Raportet nga përdoruesit e iOS janë të mirëpritura.

**Të testuara / të patestuara (çfarë mbulojnë realisht testet e depozitës):**

| Mjedisi | Statusi | Baza |
|---|---|---|
| Chromium (Playwright, viewport të emuluar, disa kontekste shfletuesi që veprojnë si ekran dhe telefona) | i testuar | `tests/*.test.mjs`, `test/e2e_*.py` |
| Releja lokale (Node.js `fascicul-releu.js`) | i testuar | `test/relay.test.js`, `test/e2e_relay.py` |
| Telefona Android të vërtetë (Chrome ose shfletues të tjerë) | **i patestuar** | nuk ka teste në pajisje fizike |
| iPhone / iPad (Safari iOS) | **i patestuar** | shihni më sipër |
| Firefox, Safari për desktop, Edge | **i patestuar** | nuk ka teste automatike në këta shfletues |
| Një video-projektor i vërtetë dhe rrjete të vërteta (Wi-Fi i dhomës, hotspot i telefonit, rrjete për mysafirë me izolim klientësh) | **i patestuar** | testet ekzekutohen në një makinë të vetme |

"I testuar" nënkupton teste automatike në Chromium të emuluar, jo garanci në çdo pajisje. Nuk pretendohen rezultate të tjera.

**Udhëzues lidhjeje (tekst):**
1. Vendosini të gjitha pajisjet në të njëjtën rrjet: Wi-Fi i dhomës, ose hotspoti i një telefoni (me fjalëkalim WPA2). Rrjetet për mysafirë me "izolim klientësh" e bllokojnë lidhjen.
2. Në pajisjen te projektori, hapni aplikacionin, shtypni **Ekrani**. Shfaqet një kod QR.
3. Në çdo telefon, hapni aplikacionin Kamera dhe drejtojeni te kodi QR; hapni lidhjen që shfaqet. Telefoni bashkohet vetë.
4. Në ekran, miratoni çdo telefon të ri (përveç nëse është aktiv "Prano të gjithë").
5. Nëse një telefon nuk bashkohet: kontrolloni që është në të njëjtën rrjet, ringarkoni faqen në telefon dhe skanoni përsëri; nëse prapë dështon, përdorni "Çiftimin manual" (dy kode QR për telefon) ose një rele në telefonin me hotspot (shihni më sipër).

Faqja kryesore tani ka një **udhëzues të animuar hap pas hapi** i palosshëm (5 hapa, Pas/Para, luajtje automatike opsionale, animacionet çaktivizohen me reduced-motion) në të 8 gjuhët (RO dhe EN të shkruara; të tjerat janë përkthime automatike). Një udhëzues i vërtetë me **video** nuk është bërë.

## Siguria dhe kufizimet (ju lutemi lexojeni)

- **Dhoma e lidhjes** ka një kod të fshehtë të rastësishëm (në QR). Kush nuk e ka marrë nuk mund të dërgojë kërkesa bashkimi. Hotspoti duhet të ketë fjalëkalim.
- Çdo telefon i ri duhet **miratuar** nga ekrani (opsionale: "Prano të gjithë").
- Mesazhet e pjesëmarrësve validohen dhe kufizohen (objekte, imazhe, shpejtësi); një telefon që përmbyt kanalin shkëputet. Pjesëmarrësit mund të fshijnë ose zhvendosin çdo element në tabelë: është tabelë bashkëpunuese dhe nuk ka të drejta për secilin autor.
- Politika e sigurisë së përmbajtjes (CSP) ndalon skriptet e jashtme dhe `eval`; aplikacioni nuk ngarkon asgjë nga interneti.
- Mbi `http://` trafiku në rrjetin lokal nuk është i enkriptuar nga transporti (përmbajtja e tabelës udhëton e enkriptuar përmes WebRTC, kodet e lidhjes jo). Mos përdorni një rele në rrjete publike të pasigurta.
- iPhone: mund të jetë telefon pjesëmarrës dhe ekran, por nuk mund të ekzekutojë releun (Node). `BarcodeDetector` (skanimi brenda aplikacionit) mungon në Safari/Firefox — përdorni aplikacionin Kamera.
- Wi‑Fi me "izolim klientësh" (rrjete për mysafirë) e bllokon lidhjen e drejtpërdrejtë: përdorni hotspotin e një telefoni.
- Pa server STUN/TURN: funksionon në të njëjtën rrjet lokal. STUN-i juaj mund të vendoset te *Cilësimet e avancuara*.

## Zhvillimi

```
src/app.html          application source (with the /*__RELAY_SRC__*/ marker)
fascicul-releu.js     the relay (single source; embedded into the app)
build.js              node build.js  →  fascicul.html (single file) + index.html (identical copy, for GitHub Pages)
(after kit release)   node build.js --from-index  →  rewrites src/app.html from index.html (once the kit has patched index.html in place)
```

Testet e kryera gjatë zhvillimit (Chromium + Playwright): çiftimi përmes releut me kandidatë mDNS aktivë, miratim / refuzim, pjesëmarrës armiqësorë (mesazhe të deformuara, përmbytje, falsifikim identiteti, imazhe në transit), rilidhje automatike, heartbeat, kamerë e drejtpërdrejtë me pajisje false, dekodim i kodeve QR të gjeneruara me OpenCV, seancë e ruajtur/ngarkuar.

## Historiku / Changelog

### 1.2.8 — 23 tetor 2026

- Rregullim: releja nuk i prish më karakteret UTF-8 (p.sh. diakritikët në emrin e një telefoni) të ndara mes copave TCP.

### 1.2.7 — 23 tetor 2026
- Alert/confirm/prompt-et native u zëvendësuan me dialogë FFF.dialog të aksesueshëm dhe të përkthyer (fff-kit 1.2.0).

### 1.2.5 — 22 tetor 2026

fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit. Objektivat e prekjes/teksti u rregulluan në aplikacion.

### 1.2.4 — 22 tetor 2026

fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje kundër clickjacking.

### 1.2.3 — 22 tetor 2026
- Zmadhimi me kapje (pinch-zoom) nuk bllokohet më në telefona (u hoq user-scalable=no); saktësisht një H1 për ekran dhe një pikë referimi main; kutitë e kodit vetëm për lexim kanë emra të aksesueshëm.
- Në strehimin publik (p.sh. GitHub Pages) aplikacioni nuk e provon më /fsc-health, i cili kthente vetëm një 404 dhe një gabim në konsolë; releja kërkohet vetëm në adresa të rrjetit lokal (IP, localhost, .local) ose në adresën e konfiguruar te Cilësimet e avancuara.
- Jashtë linje: service worker i vërtetë dhe web app manifest me ikona (i instalueshëm; faqja hapet pa internet, çka ka rëndësi në një rrjet vetëm me hotspot).
- Siguria: script-src nuk përdor më 'unsafe-inline' (skriptet inline vetëm me hash; i vetmi inline handler u zhvendos në kod). Fusha e adresës së releut te Cilësimet e avancuara validohet (vetëm http/https), me një mesazh të përkthyer.

### 1.2.2 — 22 tetor 2026
- Italisht: hapi i konfigurimit të releut tani e emërton dosjen e shkarkimeve në italisht ("cartella dei download") në vend të një fjale të zhveshur angleze.

### 1.2.1 — 22 tetor 2026
- Rregullim përkthimi: titulli i dhomës automatike, ekrani "lidhja u humb" dhe vendmbajtësi i çiftimit manual tani ndjekin gjuhën e ndërfaqes; komentet e kodit në README janë të lokalizuara.

## Licenca

[MIT](LICENSE) © Alexio (Alexandru‑Ionuț Chiuță)
