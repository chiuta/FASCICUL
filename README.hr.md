# FASCICUL

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.2.3 · **Zadnje ažuriranje:** 2026-11-22

**Status:** eksperimentalno · **Izvanmrežno:** potpuno nakon učitavanja stranice; veza s telefonima radi samo na istoj lokalnoj mreži (bez STUN/TURN)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Telefoni ↔ videoprojektor.** Jedna HTML datoteka (`fascicul.html`) koja povezuje telefone sudionika s uređajem spojenim na videoprojektor i daje im zajedničku ploču: crtanje, bilješke, slike, laserski pokazivač, kamera uživo. Bez računa, bez praćenja, bez poslužitelja trećih strana, bez ovisnosti. Dio serije „bez granica“ / trade‑free.

Sadržaj ploče putuje **izravno između uređaja** (WebRTC), a ne preko nekog poslužitelja.

## Snimljene sesije (v2.0.0)

**⏺ Snimaj** (gornja traka) čuva ploču kao **zapisnik događaja**: poteze, bilješke, slike, pomicanja i brisanja s njihovim vremenom (počevši od trenutačne ploče). **🎞️ Snimke** otvara reprodukciju (pokreni/pauziraj, premotavanje, 1×/2×/4×; duge stanke skraćuju se na 1,5 s) i izvoz: **PDF** (do 8 stranica s fazama sesije), animirani **GIF** 480×270 (fiksna paleta od 216+40 boja) i **.rec.json** (spremanje/ponovno učitavanje, svaki je događaj provjeren). **Ograničenja:** laser i kamere uživo ne snimaju se; snimka živi u memoriji stranice (najviše oko 12 MB) dok je ne spremite.

## Brzi početak

1. Svi uređaji na istoj mreži (Wi‑Fi ili hotspot telefona).
2. Na uređaju kod projektora otvorite `fascicul.html` i odaberite **Screen**. Pojavljuje se QR kôd.
3. Na telefonima skenirajte kôd aplikacijom **Kamera**: stranica se otvara i telefon se sam pridružuje. Zaslon traži odobrenje za svaki novi telefon (to se može isključiti).

Za korak 3 telefonima je potrebna aplikacija. Tri mogućnosti:

| Mogućnost | Kako | Napomene |
|---|---|---|
| **Relej na telefonu s hotspotom** (preporučeno) | `node fascicul-releu.js` u Termuxu, vidi dolje | Relej poslužuje i aplikaciju; na ostale telefone ne treba ništa instalirati |
| **Web adresa** | otvorite <https://chiuta.github.io/FASCICUL/> ili stavite `fascicul.html` na bilo koji statički hosting (YunoHost…) | HTTPS ⇒ fotoaparat, skeniranje QR-a i kamera uživo rade posvuda |
| **Poslana datoteka** | pošaljite `fascicul.html` na telefone | Koristi se „ručno uparivanje“ (dva QR kôda po telefonu) |

## Relej na telefonu s hotspotom (Android + Termux)

Telefon koji pruža hotspot pokreće mali signalizacijski relej kompatibilan s `ntfy` (Node, bez ovisnosti). Relej prosljeđuje samo kratke poruke o povezivanju; **ne vidi sadržaj ploče**.

```sh
pkg install nodejs
termux-setup-storage
# pokrenite hotspot (sa zaporkom WPA2), zatim:
cd ~/storage/downloads          # aici stau fascicul-releu.js și fascicul.html
termux-wake-lock
node fascicul-releu.js
```

Relej ispisuje adresu (obično `http://192.168.43.1:8080`) i ispisuje je ponovno ako se promijeni. Na uređaju kod projektora otvorite adresu, odaberite **Screen** i pokažite QR kôd telefonima. Varijable: `PORT`, `HOST`, `ALLOW_ORIGIN` (dodatna porijekla, odvojena zarezom).

Preko `http://` (lokalni relej) preglednici blokiraju fotoaparat: skeniranje QR-a *iz same aplikacije* i kamera uživo tamo ne rade; ploča, bilješke, fotografije iz galerije i laser rade, a skeniranje aplikacijom Kamera na telefonu svejedno radi. Tko treba kameru uživo, otvara `fascicul.html` lokalno na telefonu (siguran kontekst) i unosi adresu releja u *Naprednim postavkama*.

## Što ploča može

- olovka (4 debljine, 6 boja), bilješke, slike (JPEG/PNG, promijenjene veličine), gumica, laser, pomicanje / promjena veličine, zumiranje dvama prstima;
- kamera telefona uživo na zaslonu (s prebacivanjem prednja/stražnja);
- način **Prezentacija** (bez tipki; gornji lijevi kut ili Esc ih vraća), cijeli zaslon, crna ili bijela pozadina;
- zaključavanje uređivanja (telefonima ostaje samo laser);
- izvoz u **PNG**; spremanje / učitavanje **sesije** (`.json`, sa slikama);
- Ctrl+Z, Delete, Esc na tipkovnici zaslona.

## Nije testirano na iOS-u i tekstualni vodič za povezivanje

**Nije testirano na iOS-u:** aplikacija nije testirana na stvarnom iPhoneu/iPadu niti u iOS Safariju. Ništa ovdje ne tvrdi da tamo radi; napomene o iPhoneu u ovom README-u očekivanja su temeljena na mogućnostima preglednika, a ne rezultati testiranja. Izvješća korisnika iOS-a dobrodošla su.

**Testirano / nije testirano (što testovi repozitorija stvarno pokrivaju):**

| Okruženje | Status | Osnova |
|---|---|---|
| Chromium (Playwright, emulirani viewporti, više konteksta preglednika u ulozi zaslona i telefona) | testirano | `tests/*.test.mjs`, `test/e2e_*.py` |
| Lokalni relej (Node.js `fascicul-releu.js`) | testirano | `test/relay.test.js`, `test/e2e_relay.py` |
| Stvarni Android telefoni (Chrome ili drugi preglednici) | **nije testirano** | nema testova na fizičkim uređajima |
| iPhone / iPad (Safari iOS) | **nije testirano** | vidi gore |
| Firefox, Safari za stolna računala, Edge | **nije testirano** | nema automatiziranih testova u tim preglednicima |
| Stvarni videoprojektor i stvarne mreže (Wi-Fi u prostoriji, hotspot telefona, gostinjske mreže s izolacijom klijenata) | **nije testirano** | testovi se izvode na jednom računalu |

„Testirano“ znači automatizirani testovi na emuliranom Chromiumu, a ne jamstvo na svakom uređaju. Ne tvrde se nikakvi drugi rezultati.

**Vodič za povezivanje (tekst):**
1. Stavite sve uređaje na istu mrežu: Wi-Fi prostorije ili hotspot jednog telefona (sa zaporkom WPA2). Gostinjske mreže s „izolacijom klijenata“ blokiraju vezu.
2. Na uređaju kod projektora otvorite aplikaciju i pritisnite **Screen**. Pojavljuje se QR kôd.
3. Na svakom telefonu otvorite aplikaciju Kamera i usmjerite je na QR kôd; otvorite poveznicu koja se pojavi. Telefon se pridružuje sam.
4. Na zaslonu odobrite svaki novi telefon (osim ako je uključeno „Prihvati sve“).
5. Ako se telefon ne pridruži: provjerite je li na istoj mreži, ponovno učitajte stranicu na telefonu i skenirajte opet; ako i dalje ne uspijeva, koristite „Ručno uparivanje“ (dva QR kôda po telefonu) ili relej na telefonu s hotspotom (vidi gore).

Početna stranica sada ima sklopivi **animirani vodič korak po korak** (5 koraka, Natrag/Dalje, neobvezna automatska reprodukcija, animacije isključene uz smanjeno kretanje) na svih 8 jezika (RO i EN napisani; ostali su automatski prijevodi). Pravi **video** vodič nije napravljen.

## Sigurnost i ograničenja (molimo pročitajte)

- **Soba za povezivanje** ima nasumičan tajni kôd (u QR kôdu). Tko ga nije primio, ne može slati zahtjeve za pridruživanje. Hotspot mora imati zaporku.
- Svaki novi telefon mora **odobriti** zaslon (neobvezno: „Prihvati sve“).
- Poruke sudionika provjeravaju se i ograničavaju (objekti, slike, učestalost); telefon koji preplavljuje kanal se odspaja. Sudionici mogu izbrisati ili pomaknuti bilo koji element na ploči: to je suradnička ploča i nema prava po autoru.
- Politika sigurnosti sadržaja (CSP) zabranjuje vanjske skripte i `eval`; aplikacija ne učitava ništa s interneta.
- Preko `http://` promet na lokalnoj mreži nije šifriran na razini prijenosa (sadržaj ploče putuje šifriran preko WebRTC-a, kôdovi za povezivanje ne). Ne koristite relej na nesigurnim javnim mrežama.
- iPhone: može biti telefon sudionika i zaslon, ali ne može pokretati relej (Node). `BarcodeDetector` (skeniranje u aplikaciji) nedostaje u Safariju/Firefoxu — koristite aplikaciju Kamera.
- Wi‑Fi s „izolacijom klijenata“ (gostinjske mreže) blokira izravnu vezu: koristite hotspot telefona.
- Nema STUN/TURN poslužitelja: radi na istoj lokalnoj mreži. Vlastiti STUN može se postaviti u *Naprednim postavkama*.

## Razvoj

```
src/app.html          application source (with the /*__RELAY_SRC__*/ marker)
fascicul-releu.js     the relay (single source; embedded into the app)
build.js              node build.js  →  fascicul.html (single file) + index.html (identical copy, for GitHub Pages)
(after kit release)   node build.js --from-index  →  rewrites src/app.html from index.html (once the kit has patched index.html in place)
```

Testovi provedeni tijekom razvoja (Chromium + Playwright): uparivanje preko releja s aktivnim mDNS kandidatima, odobrenje / odbijanje, neprijateljski sudionici (neispravne poruke, preplavljivanje, lažiranje, slike u prijenosu), automatsko ponovno povezivanje, heartbeat, kamera uživo s lažnim uređajem, dekodiranje QR kôdova iscrtanih pomoću OpenCV-a, spremljena/učitana sesija.

## Povijest / Popis promjena

### 1.2.8 — 2026-10-23

- Ispravak: relej više ne kvari UTF-8 znakove (npr. dijakritike u imenu telefona) podijeljene među TCP blokovima.

### 1.2.7 — 2026-10-23
- Izvorni alert/confirm/prompt zamijenjeni pristupačnim, prevedenim dijalozima FFF.dialog (fff-kit 1.2.0).

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: dodirne površine i najmanja veličina teksta. Dodirne površine/tekst ispravljeni u aplikaciji.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga.

### 1.2.3 — 2026-10-22
- Zumiranje štipanjem više nije blokirano na telefonima (uklonjeno user-scalable=no); točno jedan H1 po zaslonu i oznaka main; polja s kôdom samo za čitanje imaju pristupačne nazive.
- Na javnom hostingu (npr. GitHub Pages) aplikacija više ne ispituje /fsc-health, što je vraćalo samo 404 i pogrešku u konzoli; relej se traži samo na adresama lokalne mreže (IP, localhost, .local) ili na adresi postavljenoj u Naprednim postavkama.
- Izvanmrežno: pravi service worker i manifest web-aplikacije s ikonama (može se instalirati; stranica se otvara bez interneta, što je važno na mreži samo s hotspotom).
- Sigurnost: script-src više ne koristi 'unsafe-inline' (ugrađene skripte samo po hashu; jedini ugrađeni handler premješten je u kôd). Polje adrese releja u Naprednim postavkama provjerava se (samo http/https) uz prevedenu poruku.

### 1.2.2 — 2026-10-22
- Talijanski: korak postavljanja releja sada imenuje mapu preuzimanja na talijanskom („cartella dei download“) umjesto gole engleske riječi.

### 1.2.1 — 2026-10-22
- Ispravak prijevoda: naslov automatske sobe, zaslon „veza izgubljena“ i rezervirani tekst ručnog uparivanja sada slijede jezik sučelja; komentari u kôdu u README-u su lokalizirani.

## Licencija

[MIT](LICENSE) © Alexio (Alexandru‑Ionuț Chiuță)
