# FASCICUL

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.2.3 · **Ultima renovatio:** a. d. X Kal. Dec. 2026

**Status:** experimentalis · **Sine rete:** plene postquam pagina onerata est; coniunctio cum telephonis in eadem rete locali sola operatur (sine STUN/TURN)

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Telephona ↔ proiector video.** Unum fasciculum HTML (`fascicul.html`) qui telephona participantium cum instrumento proiectori video coniuncto copulat eisque tabulam communem praebet: delineationem, notas, imagines, monstratorem laseris, camerulam vivam. Sine ratione, sine vestigatione, sine servientibus tertiarum partium, sine dependentiis. Pars seriei "sine finibus" / trade‑free.

Contentum tabulae **directe inter instrumenta** (WebRTC) iter facit, non per ullum servientem.

## Sessiones notatae (v2.0.0)

**⏺ Notare** (vitta superior) tabulam servat ut **tabulas eventorum**: lineas, notas, imagines, translationes et deletiones cum tempore suo (a tabula praesenti incipiens). **🎞️ Notationes** repetitionem aperit (lude/siste, quaere, 1×/2×/4×; morae longae ad 1,5 s breviantur) et exportationem: **PDF** (usque ad 8 paginas graduum sessionis), **GIF** animatum 480×270 (paletta fixa 216+40 colorum) et **.rec.json** (serva/rursus onera, omnis eventus comprobatur). **Fines:** laser et camerulae vivae non notantur; notatio in memoria paginae manet (circiter 12 MB summum) donec eam serves.

## Initium celere

1. Omnia instrumenta in eadem rete (Wi‑Fi vel hotspot telephoni).
2. In instrumento apud proiectorem, aperi `fascicul.html` et elige **Screen**. Codex QR apparet.
3. In telephonis, codicem cum applicatione **Camera** perlustra: pagina aperitur et telephonum ipsum se coniungit. Screen approbationem pro omni telephono novo petit (hoc exstingui potest).

Ad gradum 3 telephona applicatione egent. Tres optiones:

| Optio | Quomodo | Notae |
|---|---|---|
| **Relais in telephono hotspot** (commendatum) | `node fascicul-releu.js` in Termux, vide infra | Relais etiam applicationem praebet; nihil in ceteris telephonis instituendum est |
| **Inscriptio interretialis** | aperi <https://chiuta.github.io/FASCICUL/> vel pone `fascicul.html` in quovis hospitio statico (YunoHost…) | HTTPS ⇒ camera photographica, perlustratio QR et camerula viva ubique operantur |
| **Fasciculus missus** | mitte `fascicul.html` ad telephona | "Copulatio manualis" adhibetur (duo codices QR pro telephono) |

## Relais in telephono hotspot (Android + Termux)

Telephonum quod hotspot praebet parvum relais signalium cum `ntfy` congruens (Node, sine dependentiis) agit. Relais solum breves nuntios coniunctionis transmittit; **contentum tabulae videre non potest**.

```sh
pkg install nodejs
termux-setup-storage
# start the hotspot (with a WPA2 password), then:
cd ~/storage/downloads          # aici stau fascicul-releu.js și fascicul.html
termux-wake-lock
node fascicul-releu.js
```

Relais inscriptionem imprimit (plerumque `http://192.168.43.1:8080`) eamque iterum imprimit si mutatur. In instrumento apud proiectorem, aperi inscriptionem, elige **Screen** et codicem QR telephonis ostende. Variabiles: `PORT`, `HOST`, `ALLOW_ORIGIN` (origines additae, commatibus separatae).

Per `http://` (relais locale) navigatra cameram photographicam prohibent: perlustratio QR *ex ipsa applicatione* et camerula viva ibi non operantur; tabula, notae, photographiae e galeria et laser operantur, perlustratio autem cum applicatione Camera telephoni utcumque operatur. Qui camerula viva eget, `fascicul.html` localiter in telephono aperit (contextus securus) et inscriptionem relais sub *Optiones provectae* inscribit.

## Quid tabula facere possit

- stilus (4 crassitudines, 6 colores), notae, imagines (JPEG/PNG, magnitudine mutata), radula, laser, translatio / mutatio magnitudinis, amplificatio duobus digitis;
- camerula viva telephoni in screen (cum commutatione anteriore/posteriore);
- modus **Praesentatio** (sine globulis; angulus sinister superior vel Esc eos reducit), screen plenum, fundus niger vel albus;
- clausura editionis (telephonis solus laser relinquitur);
- exportatio **PNG**; servatio / onerationis **sessionis** (`.json`, cum imaginibus);
- Ctrl+Z, Delete, Esc in claviatura screen.

## In iOS non probatum, et ductus textualis coniunctionis

**In iOS non probatum:** applicatio in vero iPhone/iPad vel in iOS Safari probata non est. Nihil hic affirmat eam illic operari; notae de iPhone in hoc README exspectationes sunt ex facultatibus navigatri ductae, non eventus probationum. Nuntii ab usoribus iOS grati sunt.

**Probata / non probata (quae probationes repositorii revera comprehendunt):**

| Ambitus | Status | Fundamentum |
|---|---|---|
| Chromium (Playwright, viewports simulati, plura contexta navigatri quae screen et telephona agunt) | probatum | `tests/*.test.mjs`, `test/e2e_*.py` |
| Relais locale (Node.js `fascicul-releu.js`) | probatum | `test/relay.test.js`, `test/e2e_relay.py` |
| Vera telephona Android (Chrome vel alia navigatra) | **non probatum** | nullae probationes in instrumentis physicis |
| iPhone / iPad (Safari iOS) | **non probatum** | vide supra |
| Firefox, Safari desktop, Edge | **non probatum** | nullae probationes automaticae in his navigatris |
| Verus proiector video et verae retes (Wi-Fi cubiculi, hotspot telephoni, retes hospitum cum segregatione clientium) | **non probatum** | probationes in una machina aguntur |

"Probatum" significat probationes automaticas in Chromium simulato, non cautionem in omni instrumento. Nulli alii eventus affirmantur.

**Ductus coniunctionis (textus):**
1. Omnia instrumenta in eandem rete pone: Wi-Fi cubiculi, vel hotspot unius telephoni (cum tessera WPA2). Retes hospitum cum "segregatione clientium" coniunctionem prohibent.
2. In instrumento apud proiectorem, applicationem aperi, preme **Screen**. Codex QR apparet.
3. In quoque telephono, applicationem Camera aperi et ad codicem QR dirige; nexum qui apparet aperi. Telephonum ipsum se coniungit.
4. In screen, omne telephonum novum approba (nisi "Accipe omnes" activum est).
5. Si telephonum se non coniungit: inspice an in eadem rete sit, paginam in telephono rursus onera et iterum perlustra; si adhuc deficit, "Copulationem manualem" (duo codices QR pro telephono) vel relais in telephono hotspot (vide supra) adhibe.

Pagina principalis nunc **ductum animatum gradatim** plicabilem habet (5 gradus, Retro/Porro, automatica lusio optionalis, animationes cum reduced-motion exstinguuntur) in omnibus 8 linguis (RO et EN scriptae; reliquae translationes automaticae sunt). Verus ductus **video** factus non est.

## Securitas et fines (quaeso lege)

- **Cubiculum coniunctionis** codicem arcanum fortuitum habet (in QR). Qui eum non accepit, petitiones accedendi mittere non potest. Hotspot tesseram habere debet.
- Omne telephonum novum a screen **approbari** debet (optionale: "Accipe omnes").
- Nuntii participantium comprobantur et limitantur (obiecta, imagines, celeritas); telephonum quod canalem inundat disiungitur. Participantes quodvis elementum in tabula delere vel movere possunt: tabula collaborativa est nec iura pro singulis auctoribus habet.
- Politica securitatis contenti (CSP) scripta externa et `eval` vetat; applicatio nihil ex interrete onerat.
- Per `http://` commercium in rete locali a translatione non cryptatur (contentum tabulae cryptatum per WebRTC iter facit, codices coniunctionis non). Relais in retibus publicis infirmis ne adhibe.
- iPhone: potest esse telephonum participans et screen, sed relais (Node) agere non potest. `BarcodeDetector` (perlustratio intra applicationem) in Safari/Firefox deest — applicatione Camera utere.
- Wi‑Fi cum "segregatione clientium" (retes hospitum) coniunctionem directam prohibet: hotspot telephoni utere.
- Nullus serviens STUN/TURN: in eadem rete locali operatur. STUN proprium sub *Optiones provectae* constitui potest.

## Evolutio

```
src/app.html          application source (with the /*__RELAY_SRC__*/ marker)
fascicul-releu.js     the relay (single source; embedded into the app)
build.js              node build.js  →  fascicul.html (single file) + index.html (identical copy, for GitHub Pages)
(after kit release)   node build.js --from-index  →  rewrites src/app.html from index.html (once the kit has patched index.html in place)
```

Probationes inter evolutionem perfectae (Chromium + Playwright): copulatio per relais cum candidatis mDNS activis, approbatio / repudiatio, participantes inimici (nuntii malformati, inundatio, falsa persona, imagines in transitu), reconnexio automatica, heartbeat, camerula viva cum instrumento simulato, decodificatio codicum QR per OpenCV redditorum, sessio servata/onerata.

## Historia / Changelog

### 1.2.8 — a. d. X Kal. Nov. 2026

- Emendatio: relais litteras UTF-8 (e.g. signa diacritica in nomine telephoni) inter fragmenta TCP divisas non iam corrumpit.

### 1.2.7 — a. d. X Kal. Nov. 2026
- Alert/confirm/prompt nativa dialogis FFF.dialog accessibilibus et translatis substituta sunt (fff-kit 1.2.0).

### 1.2.5 — a. d. XI Kal. Nov. 2026

fff-kit 1.1.4: scopi tactus et magnitudo textus minima. Scopi tactus/textus in applicatione correcti.

### 1.2.4 — a. d. XI Kal. Nov. 2026

fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, tutela contra clickjacking.

### 1.2.3 — a. d. XI Kal. Nov. 2026
- Pinch-zoom in telephonis non iam impeditur (user-scalable=no remotum); unum H1 exacte pro screen et landmark main; arcae codicis lectioni solae dicatae nomina accessibilia habent.
- In hospitio publico (e.g. GitHub Pages) applicatio /fsc-health non iam temptat, quod solum 404 et errorem consolae reddebat; relais solum in inscriptionibus retis localis (IP, localhost, .local) vel in inscriptione in Optionibus provectis constituta quaeritur.
- Sine rete: verus service worker et web app manifest cum iconibus (institui potest; pagina sine interrete aperitur, quod in rete hotspot sola magni refert).
- Securitas: script-src 'unsafe-inline' non iam adhibet (scripta inline solum per hash; unus inline handler in codicem translatus est). Campus inscriptionis relais in Optionibus provectis comprobatur (solum http/https), cum nuntio translato.

### 1.2.2 — a. d. XI Kal. Nov. 2026
- Italice: gradus constitutionis relais nunc directorium onerationum Italice nominat ("cartella dei download") pro verbo Anglico nudo.

### 1.2.1 — a. d. XI Kal. Nov. 2026
- Emendatio translationis: titulus cubiculi automatici, screen "coniunctio amissa" et locum-tenens copulationis manualis nunc linguam interfaciei sequuntur; commentaria codicis in README localizata sunt.

## Licentia

[MIT](LICENSE) © Alexio (Alexandru‑Ionuț Chiuță)
