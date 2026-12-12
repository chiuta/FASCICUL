# FASCICUL

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.2.3 · **Soñki yañartuv:** 2026-11-22

**Alet:** tecribelik · **Oflayn:** saife yüklengen soñ tam; telefon bağlantısı yalıñız bir yerli tarmaqta çalışır (STUN/TURN yoq)

Arayüz tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Telefonlar ↔ video projektor.** Iştirakçilerniñ telefonlarını video projektorge bağlanğan cihazğa bağlağan ve olarğa ortaq tahta bergen bir HTML dosyası (`fascicul.html`): resim çizüv, notlar, suretler, lazer körsetkiçi, canlı kamera. Hesap yoq, közetüv yoq, üçünci taraf serverleri yoq, bağımlılıq yoq. “Sıñırsız” / trade‑free serianıñ bir parçası.

Tahtanıñ mundericesi hiç bir server vastasınen degil, **cihazlar arasında doğrudan** (WebRTC) aktarıla.

## Yazılğan seanslar (v2.0.0)

**⏺ Yazdır** (üst çubuq) tahtanı **vaqialar jurnalı** olaraq saqlay: çizgiler, notlar, suretler, yerini deñiştirüvler ve silüvler olarnıñ vaqtı ile (cari tahtadan başlap). **🎞️ Yazılar** oynatuvnı (oynat/toqtat, ileri-keri, 1×/2×/4×; uzun toqtamalar 1,5 s’ge qısqartıla) ve ihraçnı açar: **PDF** (seans merhalelerinden 8 saifege qadar), canlandırılğan **GIF** 480×270 (sabit 216+40 renkli palitra) ve **.rec.json** (saqla/qayta yükle, er vaqia tekşerile). **Sıñırlar:** lazer ve canlı kameralar yazılmay; yazı siz saqlağanğa qadar saife hafızasında tura (eñ çoq takriben 12 MB).

## Tez başlama

1. Bütün cihazlar bir tarmaqta (Wi‑Fi yaki telefonnıñ erişim noqtası).
2. Projektordaki cihazda `fascicul.html` dosyasını açıñız ve **Screen** saylañız. QR kod peyda ola.
3. Telefonlarda kodnı **Kamera** ilovesinen skanerleñiz: saife açıla ve telefon özü qoşula. Ekran er yañı telefon içün tasdıq soray (bu ögmek mümkün).

3-nci adım içün telefonlarğa ilove kerek. Üç variant:

| Variant | Nasıl | Notlar |
|---|---|---|
| **Erişim noqtası telefonında röle** (tevsiye etile) | Termux’ta `node fascicul-releu.js`, aşağıya baqıñız | Röle ilovenı de bere; diger telefonlarğa bir şey qurmaq kerek degil |
| **Web adresi** | <https://chiuta.github.io/FASCICUL/> adresini açıñız yaki `fascicul.html` dosyasını er hangi statik hostingke qoyıñız (YunoHost…) | HTTPS ⇒ fotoğraf kamerası, QR skanerlemesi ve canlı kamera er yerde çalışa |
| **Yollanğan dosya** | `fascicul.html` dosyasını telefonlarğa yollañız | “Qolnen eşleştirme” qullanıla (er telefon içün eki QR kod) |

## Erişim noqtası telefonında röle (Android + Termux)

Erişim noqtasını bergen telefon `ntfy` ile uyuşqan kiçkene bir sinyalleşüv rölesini çalıştıra (Node, bağımlılıq yoq). Röle yalıñız qısqa bağlantı haberlerini keçire; **tahtanıñ mundericesini köre almay**.

```sh
pkg install nodejs
termux-setup-storage
# start the hotspot (with a WPA2 password), then:
cd ~/storage/downloads          # aici stau fascicul-releu.js și fascicul.html
termux-wake-lock
node fascicul-releu.js
```

Röle adresni yaza (adetince `http://192.168.43.1:8080`) ve o deñişse, taqı yaza. Projektordaki cihazda adresni açıñız, **Screen** saylañız ve QR kodnı telefonlarğa körsetiñiz. Deñişkenler: `PORT`, `HOST`, `ALLOW_ORIGIN` (ilâve menbalar, vergül ile ayırılğan).

`http://` üstünden (yerli röle) brauzerler fotoğraf kamerasını bloklay: *ilove içinden* QR skanerlemesi ve canlı kamera orada çalışmay; tahta, notlar, galereya fotoğrafları ve lazer çalışa, telefonnıñ Kamera ilovesinen skanerlemesi ise yine de çalışa. Canlı kameraga muhtac olğan kişi `fascicul.html` dosyasını telefonda yerli aça (emniyetli kontekst) ve röle adresini *Kengeştirilgen ayarlar* bölümine kirsete.

## Tahta neler yapa bile

- qalem (4 qalınlıq, 6 renk), notlar, suretler (JPEG/PNG, ölçüsi deñiştirile), silgi, lazer, yerini deñiştirüv / ölçüsini deñiştirüv, eki barmaq ile yaqınlaştırma;
- telefonnıñ canlı kamerası ekranda (ögdeki/arqadaki almaştırması ile);
- **Taqdimat** rejimi (düymesiz; sol üst köşe yaki Esc olarnı qaytara), tam ekran, qara yaki aq fon;
- tarir qulfı (telefonlarda yalıñız lazer qala);
- **PNG** ihracı; **seansnı** saqlamaq / yüklemek (`.json`, suretler ile);
- ekran klaviaturasında Ctrl+Z, Delete, Esc.

## iOS’ta tecribe etilmedi ve bağlantı içün metin qılavuzı

**iOS’ta tecribe etilmedi:** ilove kerçek iPhone/iPad’de yaki iOS Safari’de tecribe etilmedi. Munda hiç bir şey onıñ orada çalışqanını iddia etmey; bu README’deki iPhone notları brauzer imkânlarından çıqarılğan beklentilerdir, tecribe neticeleri degil. iOS qullanıcılarınıñ haberleri qabul etile.

**Tecribe etildi / etilmedi (deponıñ tecribeleri aslında neni qaplay):**

| Muhit | Alet | Esas |
|---|---|---|
| Chromium (Playwright, taqlit etilgen körüv alanları, ekran ve telefon rolünde bir qaç brauzer konteksti) | tecribe etildi | `tests/*.test.mjs`, `test/e2e_*.py` |
| Yerli röle (Node.js `fascicul-releu.js`) | tecribe etildi | `test/relay.test.js`, `test/e2e_relay.py` |
| Kerçek Android telefonlar (Chrome yaki diger brauzerler) | **tecribe etilmedi** | fizik cihazlarda tecribe yoq |
| iPhone / iPad (Safari iOS) | **tecribe etilmedi** | yuqarıya baqıñız |
| Firefox, masaüstü Safari, Edge | **tecribe etilmedi** | bu brauzerlerde avtomatik tecribe yoq |
| Kerçek video projektor ve kerçek tarmaqlar (odanıñ Wi-Fi’si, telefon erişim noqtası, müşteri izolâsiyalı misafir tarmaqları) | **tecribe etilmedi** | tecribeler bir maşinada çalışa |

“Tecribe etildi” taqlit etilgen Chromium’da avtomatik tecribeler demek; er cihazda kafalet degil. Başqa hiç bir netice iddia etilmey.

**Bağlantı qılavuzı (metin):**
1. Bütün cihazlarnı bir tarmaqqa bağlañız: odanıñ Wi-Fi’si yaki bir telefonnıñ erişim noqtası (WPA2 parolı ile). “Müşteri izolâsiyası” olğan misafir tarmaqları bağlantını bloklay.
2. Projektordaki cihazda ilovenı açıñız, **Screen** basıñız. QR kod peyda ola.
3. Er telefonda Kamera ilovesini açıñız ve QR kodqa yöneltiñiz; peyda olğan bağlantını açıñız. Telefon özü qoşula.
4. Ekranda er yañı telefonnı tasdıqlañız (“Accept all” açıq olmasa).
5. Telefon qoşulmasa: onıñ aynı tarmaqta olğanını tekşeriñiz, telefonda saifeni qayta yükleñiz ve taqı skanerleñiz; yine olmasa, “Qolnen eşleştirme” (er telefon içün eki QR kod) yaki erişim noqtası telefonında röle qullanıñız (yuqarıya baqıñız).

Baş saifede endi 8 tilniñ cümlesinde büküle bilgen **canlandırılğan adım-adım qılavuz** bar (5 adım, Keri/Ileri, ihtiyariy avto-oynatuv, azaltılğan areket ile animatsiyalar ögülgen) (RO ve EN qolnen yazıldı; qalğanları avtomatik tercimelerdir). Kerçek **video** qılavuzı yapılmadı.

## Emniyet ve sıñırlar (lütfen oquñız)

- **Bağlantı odasınıñ** tesadüfiy gizli kodu bar (QR içinde). Onı almağan qoşulma talaplarını yollay almay. Erişim noqtasınıñ parolı olmalı.
- Er yañı telefon ekran tarafından **tasdıqlanmalı** (ihtiyariy: “Accept all”).
- Iştirakçilerden kelgen haberler tekşerile ve sıñırlana (nesneler, suretler, sürat); kanalnı toldurğan telefon üzüle. Iştirakçiler tahtadaki er hangi unsurnı silip yaki yerini deñiştire bilirler: bu ortaq tahta ve müellif başına aqları yoq.
- Mündericeniñ emniyet siyaseti (CSP) haricî skriptlerni ve `eval`nı yasaq eter; ilove internetten hiç bir şey yüklemey.
- `http://` üstünden yerli tarmaqtaki trafik taşıyıcı qatında şifrelenmey (tahtanıñ mundericesi WebRTC vastasınen şifrelengen alda keçe, bağlantı kodları ise yoq). Emniyetsiz umumiy tarmaqlarda röle qullanmañız.
- iPhone: iştirakçi telefon ve ekran ola bile, amma röleni (Node) çalıştıra almay. `BarcodeDetector` (ilove içinde skanerlemesi) Safari/Firefox’ta yoq — Kamera ilovesini qullanıñız.
- “Müşteri izolâsiyası” olğan Wi‑Fi (misafir tarmaqları) doğrudan bağlantını bloklay: telefonnıñ erişim noqtasını qullanıñız.
- STUN/TURN serveri yoq: aynı yerli tarmaqta çalışa. Öz STUN’ıñız *Kengeştirilgen ayarlar* bölümünde berile bile.

## Evrilüv

```
src/app.html          application source (with the /*__RELAY_SRC__*/ marker)
fascicul-releu.js     the relay (single source; embedded into the app)
build.js              node build.js  →  fascicul.html (single file) + index.html (identical copy, for GitHub Pages)
(after kit release)   node build.js --from-index  →  rewrites src/app.html from index.html (once the kit has patched index.html in place)
```

Evrilüv devrinde yapılğan tecribeler (Chromium + Playwright): faal mDNS namzetleri ile röle vastasınen eşleştirme, tasdıq / red, duşmanca iştirakçiler (bozuq haberler, toldurma, aldatma, yolda suretler), avtomatik qayta bağlanma, heartbeat, yalan cihaz ile canlı kamera, OpenCV ile çizilgen QR kodlarnıñ çözülmesi, saqlanğan/yüklengen seans.

## Tarih / Deñişiklikler jurnalı

### 1.2.8 — 2026-10-23

- Tüzetme: röle endi TCP parçaları arasında bölüngen UTF-8 işaretlerini (meselâ, telefonnıñ adındaki diakritikler) bozmay.

### 1.2.7 — 2026-10-23
- Yerli alert/confirm/prompt erişilebilir, tercime etilgen FFF.dialog diyaloglarına almaştırıldı (fff-kit 1.2.0).

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: tuşuv maqsatları ve eñ az metin ölçüsi. Ilovede tuşuv maqsatları/metin tüzetildi.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: 600.000 tekrarlı PBKDF2, clickjacking’ge qarşı qorçalav.

### 1.2.3 — 2026-10-22
- Eki barmaq ile yaqınlaştırma endi telefonlarda bloklanmay (user-scalable=no çıqarıldı); er ekranda tam bir H1 ve bir main işaret noqtası; yalıñız oqumaq içün kod qutularınıñ erişilebilir adları bar.
- Umumiy hostingde (meselâ, GitHub Pages) ilove endi yalıñız 404 ve konsol hatasını bergen /fsc-health adresini soramay; röle yalıñız yerli tarmaq adreslerinde (IP, localhost, .local) yaki Kengeştirilgen ayarlarda köstergen adreste qıdırıla.
- Oflayn: kerçek service worker ve nışanlı web ilove manifesti (qurulıp ola; saife internetsiz açıla, bu yalıñız erişim noqtalı tarmaqta ehemiyetli).
- Emniyet: script-src endi 'unsafe-inline' qullanmay (ışlevli skriptler yalıñız heş ile; bir ışlevli işleyici koda köçürildi). Kengeştirilgen ayarlardaki röle adresi sahası tekşerile (yalıñız http/https), tercime etilgen haber ile.

### 1.2.2 — 2026-10-22
- Italyan tili: röle qurmaq adımı endi çıplaq ingliz sözü yerine yüklemeler papkasını italyanca adlandıra (“cartella dei download”).

### 1.2.1 — 2026-10-22
- Tercime tüzetmesi: avtomatik oda başlığı, “bağlantı üzüldi” ekranı ve qolnen eşleştirme yer tutqıçı endi arayüz tilini taqip ete; README’deki kod şerhleri yerlileştirildi.

## Lisenziya

[MIT](LICENSE) © Alexio (Alexandru‑Ionuț Chiuță)
