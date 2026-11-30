# FASCICUL

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.2.3 · **Ladi nevo điveso:** 2026-11-22

**Stari:** eksperimentalo · **Offline:** sasto pala so si la loadime i pagina; o phandipe e telefonenca kerel buti numa ando jekh lokalo rjetsa (bi STUN/TURN)

Čhiba e interfejsoski: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Telefonurja ↔ videoproektori.** Jekh HTML file (`fascicul.html`) so phandel e telefonuren e dendençengere le mašinaja phandli e videoproektoresa the del len jekh jekhutni tabla: crtipe, notițe, kipura, lazersko pokazipe, djili kamera. Bi akaunto, bi pućipe, bi trećone serverurja, bi zavisnostia. Kotor andar i serija "bi granici" / trade‑free.

O gindo e tabloski phirel **direkto maškar e mašinurja** (WebRTC), na prekal varesavo server.

## Zapisime sesii (v2.0.0)

**⏺ Zapis** (opre ando bar) rakhel e tabla sar **žurnalo e događajengo**: crtipe, notițe, kipura, mutaripa the čhindipa lengere vremenea (sikavdinde katar i tabla sar si akana). **🎞️ Zapisa** putrel o sunipe (play/pauza, seek, 1×/2×/4×; e bare pauze zurale kerdona 1,5 s) the o eksporto: **PDF** (ji ko 8 phagine e etapurenge e sesiakere), animirimo **GIF** 480×270 (fiksno paleta 216+40 farbi) the **.rec.json** (rakhipe/palloadipe, savore događaja si kontrolime). **Limite:** o lazeri the e djile kamere na zapisonena; o zapis beši ando memorija e phaginake (ji ko 12 MB maksimum) dži kana rakhes les.

## Zuralo startipe

1. Sa e mašinurja ando jekh rjetsa (Wi‑Fi vaj hotspot e telefonesko).
2. Ko mašina paše o proektori, putra `fascicul.html` the alos **Screen**. Ikljol jekh QR kodo.
3. Ko telefonurja, skeniri o kodo e aplikacijaja **Camera**: putrela i pagina the o telefoni ačhel pes korkoro. O ekrano mangel te lel ladipe vaš sa o nevo telefoni (šaj te na ličeres akava).

Vaš o 3. koraki e telefonurenge trobul i aplikacija. Trin variante:

| Varianta | Sar | Notițe |
|---|---|---|
| **Relay ko telefoni e hotspotesko** (preporučime) | `node fascicul-releu.js` ando Termux, dikh tele | O relay del the i aplikacija; ni či trobul te instaliris ko aver telefonurja |
| **Web adresa** | putra <https://chiuta.github.io/FASCICUL/> vaj thov `fascicul.html` pe sa savo statiko hosting (YunoHost…) | HTTPS ⇒ i foto kamera, o QR skenipe the i djili kamera kerena buti sa than |
| **Bičhado file** | bičhal `fascicul.html` ko telefonurja | Trobul "manualo phandipe" (duj QR kodura vaš sa o telefoni) |

## Relay ko telefoni e hotspotesko (Android + Termux)

O telefoni so del o hotspot tradel jekh cikno signalizaciako relay, kompatibilo e `ntfy`-ja (Node, bi zavisnostia). O relay prelel numa e cikne mesažura vaš o phandipe; **na dikhel o gindo e tabloski**.

```sh
pkg install nodejs
termux-setup-storage
# start the hotspot (with a WPA2 password), then:
cd ~/storage/downloads          # aici stau fascicul-releu.js și fascicul.html
termux-wake-lock
node fascicul-releu.js
```

O relay sikavel i adresa (sar sa `http://192.168.43.1:8080`) the sikavel la palal te ladel pes. Ko mašina paše o proektori, putra i adresa, alos **Screen** the sikav o QR kodo e telefonurenge. Varijable: `PORT`, `HOST`, `ALLOW_ORIGIN` (maj but origini, perdal virgule).

Pe `http://` (lokalo relay) e browserurja phandena i foto kamera: o QR skenipe *andar i aplikacija* the i djili kamera na kerena buti odori; i tabla, e notițe, e fotografie andar i galerija the o lazeri kerena buti, the o skenipe e Camera aplikacijaja e telefonosko kerela buti sa. Kon mangel i djili kamera, putrel `fascicul.html` lokalo ko telefoni (sigurno kontekst) the čhivel i adresa e relayosko ando *Avanasime setirimata*.

## So šaj kerel i tabla

- pero (4 debelipa, 6 farbi), notițe, kipura (JPEG/PNG, cikne-bare kerde), gumica, lazeri, mutaripe / schimbipe e baripeskoro, zoom duje angustença;
- djili kamera e telefonosko ko ekrano (e anglunes/palalunes alosarimasa);
- režimo **Prezentacija** (bi butonura; o opre-livo ćoši vaj Esc anel len palpale), sasto ekrano, kalo vaj parno fundalo;
- phandipe e editipeskoro (e telefonurja ačhon numa e lazersa);
- eksporto **PNG**; rakhipe / loadipe e **sesiakoro** (`.json`, e kipurenca);
- Ctrl+Z, Delete, Esc ko tastatura e ekranoski.

## Na testirime ko iOS, the jekh tekstualo vodič vaš o phandipe

**Na testirime ko iOS:** i aplikacija na si testirime ko ćaćipnasko iPhone/iPad vaj ando iOS Safari. Ni či akate na phenel kaj kerel buti odori; e notițe vaš o iPhone ando akava README si očekivipa kaj e šajipa e browserurenge, na rezultatura e testenge. O raporturja katar e iOS userurja si mištes ladine.

**Testirime / na testirime (so ćaćes cuvel o testurja e repozitorijumosere):**

| Okolina | Stari | Baza |
|---|---|---|
| Chromium (Playwright, emulirime viewport-urja, buteder browser konteksturja sar ekrano the telefonurja) | testirime | `tests/*.test.mjs`, `test/e2e_*.py` |
| Lokalo relay (Node.js `fascicul-releu.js`) | testirime | `test/relay.test.js`, `test/e2e_relay.py` |
| Ćaćipnaske Android telefonurja (Chrome vaj avera browserurja) | **na testirime** | nane testurja ko fizičke mašinurja |
| iPhone / iPad (Safari iOS) | **na testirime** | dikh opre |
| Firefox, desktop Safari, Edge | **na testirime** | nane automatska testurja ande akala browserurja |
| Ćaćipnasko videoproektori the ćaćipnaske rjetsa (Wi-Fi e kamerako, hotspot e telefonesko, guest rjetsa e izolacijaja e klijentongi) | **na testirime** | e testurja phirena pe jekh mašina |

"Testirime" značinel automatska testurja ko emulirimo Chromium, na garantija pe sa savi mašina. Nane phende aver rezultatura.

**Vodič vaš o phandipe (tekstualo):**
1. Čhiv sa e mašinurja ando jekh rjetsa: o Wi-Fi e kamerako, vaj o hotspot jekhe telefonosko (e WPA2 parolaja). E guest rjetsa e "izolacijaja e klijentongi" phandena o phandipe.
2. Ko mašina paše o proektori, putra i aplikacija, ačh pe **Screen**. Ikljol jekh QR kodo.
3. Ko sa o telefoni, putra i Camera aplikacija the ćhiv la ko QR kodo; putra o link so ikljol. O telefoni ačhel pes korkoro.
4. Ko ekrano, lel ladipe vaš sa o nevo telefoni (te na si ladino "Accept all").
5. Te o telefoni na ačhel pes: dikh te si ko isto rjetsa, ladin palpale i pagina ko telefoni the skeniri pale; te ni akana na kerel buti, ikeri "manualo phandipe" (duj QR kodura vaš sa o telefoni) vaj jekh relay ko telefoni e hotspotesko (dikh opre).

I fundalni pagina si akana jekh phandlo **animirimo vodič gejek pe gejek** (5 koraka, Palpale/Aver, opcionalo auto-play, e animacie phandle e reduced-motion-ea) ando sa e 8 čhibja (RO the EN si ramome; e avera si automatska prevodurja). Ćaćipnasko **video** vodič na si kerdo.

## Sigurnost the limite (mangas, genav)

- I **soba e phandipeskiri** si la jekh slučajno garavdo kodo (ando QR). Kon na lelas les, na šaj bičhalel mangipa vaš te ačhel. O hotspot si trobul te ovel leske parola.
- Sa o nevo telefoni si trobul te ovel **ladino** katar o ekrano (opcionalo: "Accept all").
- E mesažura katar e učesniko si kontrolime the limitime (objekturja, kipura, brzina); telefoni so pherel o kanalo ladel pes avri. E učesniko šaj čhinen vaj mutaren sa savo elementi ko tabla: si jekhutni tabla the nane les pravura pe autoris.
- I politika e sigurnoste e gindosko (CSP) zabranil e avrutne skripture the `eval`; i aplikacija ni či na ladel katar o internet.
- Pe `http://` o saobraćaj ando lokalo rjetsa na si šifrime katar o transport (o gindo e tabloski phirel šifrimo prekal WebRTC, e kodura vaš o phandipe na). Ma ikeri relay ande nesigurne javne rjetsa.
- iPhone: šaj te ovel telefoni-učesniko the ekrano, ali na šaj te tradel o relay (Node). `BarcodeDetector` (skenipe andar i aplikacija) nane ando Safari/Firefox — ikeri i Camera aplikacija.
- Wi‑Fi e "izolacijaja e klijentongi" (guest rjetsa) phandel o direkto phandipe: ikeri o hotspot e telefonesko.
- Nane STUN/TURN server: kerel buti ando isto lokalo rjetsa. Tiro STUN šaj te thos ando *Avanasime setirimata*.

## Razvoj

```
src/app.html          application source (with the /*__RELAY_SRC__*/ marker)
fascicul-releu.js     the relay (single source; embedded into the app)
build.js              node build.js  →  fascicul.html (single file) + index.html (identical copy, for GitHub Pages)
(after kit release)   node build.js --from-index  →  rewrites src/app.html from index.html (once the kit has patched index.html in place)
```

Testurja kerde ando razvoj (Chromium + Playwright): phandipe prekal o relay e aktivne mDNS kandidatenca, ladipe / odbijipe, dušmanska učesniko (greška mesažura, pherdipe e kanalosko, lažno predstavlipe, kipura ando phiripe), automatsko palpale phandipe, heartbeat, djili kamera falš mašinaja, dekodipe QR kodongo kerde prekal OpenCV, rakhli/loadime sesija.

## Istorija / Changelog

### 1.2.8 — 2026-10-23

- Ispravipe: o relay na phagel majbut e UTF-8 karakterurja (sar e dijakritike ando ime e telefonosko) so si ćhide maškar TCP kotora.

### 1.2.7 — 2026-10-23
- Nativno alert/confirm/prompt si zamenime e pristupačne, prevodime FFF.dialog dijalogurenca (fff-kit 1.2.0).

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: touch ciljurja the minimalno baripe e tekstoskoro. Touch ciljurja/teksto ispravime ando aplikacija.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 e 600.000 iteracijenca, zaštita protiv clickjacking.

### 1.2.3 — 2026-10-22
- Pinch-zoom majbut na si phandlo ko telefonurja (ladino user-scalable=no); tamam jekh H1 pe sa ekrano the jekh main orijentir; e kodura numa vaš genipe si le pristupačne imena.
- Pe javno hosting (sar GitHub Pages) i aplikacija majbut na pućel /fsc-health, so delas numa 404 the greška ando konzola; o relay roda pes numa pe adrese e lokale rjetsako (IP, localhost, .local) vaj pe adresa setirime ando Avanasime setirimata.
- Offline: ćaćipnasko service worker the web app manifest ikonurenca (šaj te instaliris; i pagina putrel bi internet, so si važno ando rjetsa numa e hotspotesa).
- Sigurnost: script-src majbut na lel 'unsafe-inline' (inline skripture numa pe hash; o jekh inline handler si mutardo ando kodo). O than e adresaki e relayosko ando Avanasime setirimata si kontrolime (numa http/https), e prevodime mesažea.

### 1.2.2 — 2026-10-22
- Italijansko: o koraki vaš o setirimo e relayosko akana akharel o folderi e downloadengoro ando italijanska ("cartella dei download") ando than e rodo engleskone lava.

### 1.2.1 — 2026-10-22
- Ispravipe e prevodoski: o ime e automatsko sobako, o ekrano “o phandipe našadilo” the o primer ando manualo phandipe akana džan palal i čhib e interfejsoski; e komentarurja e kodoskere ando README si lokalizime.

## Licenca

[MIT](LICENSE) © Alexio (Alexandru‑Ionuț Chiuță)
