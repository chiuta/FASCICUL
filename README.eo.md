# FASCICUL

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.2.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** eksperimenta · **Senrete:** plene post la ŝargo de la paĝo; la ligo kun telefonoj funkcias nur en la sama loka reto (sen STUN/TURN)

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Telefonoj ↔ videoprojektoro.** Unuopa HTML-dosiero (`fascicul.html`), kiu ligas la telefonojn de la partoprenantoj kun la aparato konektita al la videoprojektoro kaj donas al ili komunan tabulon: desegnado, notoj, bildoj, lasera montrilo, rekta kamerao. Neniu konto, neniu spurado, neniuj fremdaj serviloj, neniuj dependaĵoj. Parto de la serio „sen limoj“ / trade‑free.

La enhavo de la tabulo vojaĝas **rekte inter aparatoj** (WebRTC), ne tra iu servilo.

## Registritaj sesioj (v2.0.0)

**⏺ Registri** (supra breto) konservas la tabulon kiel **okazaĵan protokolon**: strekojn, notojn, bildojn, movojn kaj forigojn kun ilia tempo (ekde la nuna tabulo). **🎞️ Registraĵoj** malfermas la reludon (ludi/paŭzi, serĉi, 1×/2×/4×; longaj paŭzoj mallongiĝas al 1,5 s) kaj la eksporton: **PDF** (ĝis 8 paĝoj de sesiaj etapoj), animita **GIF** 480×270 (fiksa paletro de 216+40 koloroj) kaj **.rec.json** (konservi/reŝargi, ĉiu okazaĵo validigita). **Limigoj:** lasero kaj rektaj kameraoj ne estas registrataj; la registraĵo restas en la memoro de la paĝo (ĉirkaŭ 12 MB maksimume) ĝis vi konservos ĝin.

## Rapida komenco

1. Ĉiuj aparatoj en la sama reto (Wi‑Fi aŭ kontaktpunkto de telefono).
2. En la aparato ĉe la projektoro, malfermu `fascicul.html` kaj elektu **Ekrano**. Aperas QR-kodo.
3. En la telefonoj, skanu la kodon per la aplikaĵo **Kamerao**: la paĝo malfermiĝas kaj la telefono aliĝas mem. La ekrano petas aprobon por ĉiu nova telefono (tio povas esti malŝaltita).

Por la paŝo 3 la telefonoj bezonas la aplikaĵon. Tri eblecoj:

| Ebleco | Kiel | Notoj |
|---|---|---|
| **Relajso en la telefono kun kontaktpunkto** (rekomendita) | `node fascicul-releu.js` en Termux, vidu sube | La relajso ankaŭ servas la aplikaĵon; nenio instaliĝas en la aliaj telefonoj |
| **Reta adreso** | malfermu <https://chiuta.github.io/FASCICUL/> aŭ metu `fascicul.html` sur ajnan statikan gastigon (YunoHost…) | HTTPS ⇒ la foto-kamerao, QR-skanado kaj rekta kamerao funkcias ĉie |
| **Sendita dosiero** | sendu `fascicul.html` al la telefonoj | Oni uzas „Manan parigon“ (du QR-kodoj por telefono) |

## Relajso en la telefono kun kontaktpunkto (Android + Termux)

La telefono, kiu provizas la kontaktpunkton, rulas malgrandan signalan relajson kongruan kun `ntfy` (Node, sen dependaĵoj). La relajso nur transdonas la mallongajn konektajn mesaĝojn; **ĝi ne povas vidi la enhavon de la tabulo**.

```sh
pkg install nodejs
termux-setup-storage
# start the hotspot (with a WPA2 password), then:
cd ~/storage/downloads          # aici stau fascicul-releu.js și fascicul.html
termux-wake-lock
node fascicul-releu.js
```

La relajso presas la adreson (kutime `http://192.168.43.1:8080`) kaj presas ĝin denove se ĝi ŝanĝiĝas. En la aparato ĉe la projektoro, malfermu la adreson, elektu **Ekrano** kaj montru la QR-kodon al la telefonoj. Variabloj: `PORT`, `HOST`, `ALLOW_ORIGIN` (pliaj originoj, apartigitaj per komoj).

Per `http://` (loka relajso) retumiloj blokas la foto-kameraon: QR-skanado *el la aplikaĵo mem* kaj la rekta kamerao tie ne funkcias; la tabulo, notoj, galeriaj fotoj kaj la lasero funkcias, kaj skanado per la aplikaĵo Kamerao de la telefono funkcias ĉiuokaze. Kiu bezonas la rektan kameraon, malfermas `fascicul.html` loke en la telefono (sekura kunteksto) kaj enskribas la adreson de la relajso sub *Altnivelaj agordoj*.

## Kion la tabulo kapablas

- skribilo (4 dikecoj, 6 koloroj), notoj, bildoj (JPEG/PNG, regrandigitaj), skrapilo, lasero, movo / regrandigo, zomo per du fingroj;
- la rekta kamerao de telefono sur la ekrano (kun ŝanĝo antaŭa/malantaŭa);
- reĝimo **Prezento** (sen butonoj; la supra maldekstra angulo aŭ Esc revenigas ilin), plena ekrano, nigra aŭ blanka fono;
- redakta ŝloso (al la telefonoj restas nur la lasero);
- eksporto **PNG**; konservo / ŝargo de **sesio** (`.json`, kun bildoj);
- Ctrl+Z, Delete, Esc sur la klavaro de la ekrano.

## Netestita en iOS, kaj teksta konekta gvidilo

**Netestita en iOS:** la aplikaĵo ne estis testita en reala iPhone/iPad nek en iOS Safari. Nenio ĉi tie asertas, ke ĝi tie funkcias; la notoj pri iPhone en ĉi tiu README estas atendoj bazitaj sur kapabloj de la retumilo, ne testrezultoj. Raportoj de iOS-uzantoj estas bonvenaj.

**Testita / netestita (kion la testoj de la deponejo efektive kovras):**

| Medio | Stato | Bazo |
|---|---|---|
| Chromium (Playwright, imitaj viewports, pluraj retumilaj kuntekstoj agantaj kiel ekrano kaj telefonoj) | testita | `tests/*.test.mjs`, `test/e2e_*.py` |
| Loka relajso (Node.js `fascicul-releu.js`) | testita | `test/relay.test.js`, `test/e2e_relay.py` |
| Realaj Android-telefonoj (Chrome aŭ aliaj retumiloj) | **netestita** | neniuj testoj en fizikaj aparatoj |
| iPhone / iPad (Safari iOS) | **netestita** | vidu supre |
| Firefox, labortabla Safari, Edge | **netestita** | neniuj aŭtomataj testoj en tiuj retumiloj |
| Reala videoprojektoro kaj realaj retoj (ĉambra Wi-Fi, telefona kontaktpunkto, gastaj retoj kun klienta izolado) | **netestita** | la testoj ruliĝas en unu maŝino |

„Testita“ signifas aŭtomatajn testojn en imitita Chromium, ne garantion en ĉiu aparato. Neniuj aliaj rezultoj estas aserataj.

**Konekta gvidilo (teksto):**
1. Metu ĉiujn aparatojn en la saman reton: la Wi-Fi de la ĉambro, aŭ la kontaktpunkto de unu telefono (kun WPA2-pasvorto). Gastaj retoj kun „klienta izolado“ blokas la ligon.
2. En la aparato ĉe la projektoro, malfermu la aplikaĵon, premu **Ekrano**. Aperas QR-kodo.
3. En ĉiu telefono, malfermu la aplikaĵon Kamerao kaj direktu ĝin al la QR-kodo; malfermu la aperantan ligilon. La telefono aliĝas mem.
4. En la ekrano, aprobu ĉiun novan telefonon (krom se „Akcepti ĉiujn“ estas aktiva).
5. Se telefono ne aliĝas: kontrolu, ke ĝi estas en la sama reto, reŝargu la paĝon en la telefono kaj skanu denove; se ankoraŭ malsukcesas, uzu „Manan parigon“ (du QR-kodoj por telefono) aŭ relajson en la telefono kun kontaktpunkto (vidu supre).

La ĉefpaĝo nun havas faldeblan **animitan paŝon-post-paŝan gvidilon** (5 paŝoj, Reen/Antaŭen, laŭvola aŭtomata ludado, animacioj malŝaltitaj kun reduced-motion) en ĉiuj 8 lingvoj (RO kaj EN verkitaj; la aliaj estas aŭtomataj tradukoj). Reala **video**-gvidilo ne estis farita.

## Sekureco kaj limoj (bonvolu legi)

- La **konekta ĉambro** havas hazardan sekretan kodon (en la QR). Kiu ne ricevis ĝin, ne povas sendi aliĝpetojn. La kontaktpunkto devas havi pasvorton.
- Ĉiu nova telefono devas esti **aprobita** de la ekrano (laŭvole: „Akcepti ĉiujn“).
- Mesaĝoj de partoprenantoj estas validigitaj kaj limigitaj (objektoj, bildoj, rapideco); telefono, kiu inundas la kanalon, estas malkonektita. Partoprenantoj povas forigi aŭ movi ajnan elementon de la tabulo: ĝi estas kunlabora tabulo kaj ne havas rajtojn laŭ aŭtoro.
- La enhavsekureca politiko (CSP) malpermesas eksterajn skriptojn kaj `eval`; la aplikaĵo ŝargas nenion el la interreto.
- Per `http://` la trafiko en la loka reto ne estas ĉifrita de la transporto (la enhavo de la tabulo vojaĝas ĉifrita tra WebRTC, la konektaj kodoj ne). Ne uzu relajson en nesekuraj publikaj retoj.
- iPhone: ĝi povas esti partoprenanta telefono kaj ekrano, sed ne povas ruli la relajson (Node). `BarcodeDetector` (skanado en la aplikaĵo) mankas en Safari/Firefox — uzu la aplikaĵon Kamerao.
- Wi‑Fi kun „klienta izolado“ (gastaj retoj) blokas la rektan konekton: uzu la kontaktpunkton de telefono.
- Neniu STUN/TURN-servilo: ĝi funkcias en la sama loka reto. Propra STUN povas esti agordita sub *Altnivelaj agordoj*.

## Evoluigo

```
src/app.html          application source (with the /*__RELAY_SRC__*/ marker)
fascicul-releu.js     the relay (single source; embedded into the app)
build.js              node build.js  →  fascicul.html (single file) + index.html (identical copy, for GitHub Pages)
(after kit release)   node build.js --from-index  →  rewrites src/app.html from index.html (once the kit has patched index.html in place)
```

Testoj faritaj dum la evoluigo (Chromium + Playwright): parigo tra la relajso kun aktivaj mDNS-kandidatoj, aprobo / malakcepto, malamikaj partoprenantoj (misformaj mesaĝoj, inundado, falsa identeco, bildoj dum transsendo), aŭtomata rekonekto, heartbeat, rekta kamerao kun falsa aparato, malkodado de QR-kodoj bildigitaj per OpenCV, konservita/ŝargita sesio.

## Historio / Changelog

### 1.2.8 — 2026-10-23

- Riparo: la relajso ne plu difektas UTF-8-signojn (ekz. diakritojn en la nomo de telefono) dividitajn inter TCP-pecoj.

### 1.2.7 — 2026-10-23
- La denaskaj alert/confirm/prompt estis anstataŭitaj per alireblaj, tradukitaj dialogoj FFF.dialog (fff-kit 1.2.0).

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: tuŝcelaj areoj kaj minimuma teksta grando. Tuŝcelaj areoj/teksto riparitaj en la aplikaĵo.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 kun 600 000 ripetoj, protekto kontraŭ clickjacking.

### 1.2.3 — 2026-10-22
- Pinch-zoom ne plu estas blokita en telefonoj (forigita user-scalable=no); ĝuste unu H1 por ekrano kaj main-orientilo; la nurlegeblaj kodkestoj havas alireblajn nomojn.
- En publika gastigo (ekz. GitHub Pages) la aplikaĵo ne plu sondas /fsc-health, kiu liveris nur 404 kaj konsolan eraron; la relajso estas serĉata nur en adresoj de la loka reto (IP, localhost, .local) aŭ ĉe la adreso agordita en Altnivelaj agordoj.
- Senrete: reala service worker kaj web app manifest kun piktogramoj (instalebla; la paĝo malfermiĝas sen interreto, kio gravas en reto nur kun kontaktpunkto).
- Sekureco: script-src ne plu uzas 'unsafe-inline' (enliniaj skriptoj nur per hash; la sola enlinia handler estis movita en la kodon). La kampo de relajsa adreso en Altnivelaj agordoj estas validigita (nur http/https), kun tradukita mesaĝo.

### 1.2.2 — 2026-10-22
- Itala: la agorda paŝo de la relajso nun nomas la elŝutan dosierujon itale („cartella dei download“) anstataŭ nuda angla vorto.

### 1.2.1 — 2026-10-22
- Ĝustigo de traduko: la titolo de la aŭtomata ĉambro, la ekrano „konekto perdita“ kaj la lokokupilo de mana parigo nun sekvas la interfacan lingvon; la kodkomentoj en la README estas lokalizitaj.

## Licenco

[MIT](LICENSE) © Alexio (Alexandru‑Ionuț Chiuță)
