# FASCICUL

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.2.3 · **Son güncelleme:** 2026-11-22

**Durum:** deneysel · **Çevrimdışı:** sayfa yüklendikten sonra tam; telefon bağlantısı yalnızca aynı yerel ağda çalışır (STUN/TURN yok)

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Telefonlar ↔ video projektör.** Katılımcıların telefonlarını video projektöre bağlı cihaza bağlayan ve onlara ortak bir tahta sunan tek bir HTML dosyası (`fascicul.html`): çizim, notlar, görüntüler, lazer işaretçi, canlı kamera. Hesap yok, izleme yok, üçüncü taraf sunucu yok, bağımlılık yok. “Sınırsız” / trade‑free serisinin bir parçası.

Tahtanın içeriği herhangi bir sunucu üzerinden değil, **doğrudan cihazlar arasında** (WebRTC) aktarılır.

## Kaydedilmiş oturumlar (v2.0.0)

**⏺ Kaydet** (üst çubuk) tahtayı bir **olay günlüğü** olarak tutar: çizgiler, notlar, görüntüler, taşımalar ve silmeler zamanlamalarıyla birlikte (mevcut tahtadan başlayarak). **🎞️ Kayıtlar** oynatmayı (oynat/duraklat, atlama, 1×/2×/4×; uzun duraklamalar 1,5 sn’ye kısaltılır) ve dışa aktarmayı açar: **PDF** (oturum aşamalarından en fazla 8 sayfa), animasyonlu **GIF** 480×270 (sabit 216+40 renkli palet) ve **.rec.json** (kaydet/yeniden yükle, her olay doğrulanır). **Sınırlar:** lazer ve canlı kameralar kaydedilmez; kayıt, siz kaydedene kadar sayfa belleğinde tutulur (en fazla yaklaşık 12 MB).

## Hızlı başlangıç

1. Tüm cihazlar aynı ağda (Wi‑Fi veya bir telefonun erişim noktası).
2. Projektördeki cihazda `fascicul.html` dosyasını açın ve **Screen** seçeneğini seçin. Bir QR kod görünür.
3. Telefonlarda kodu **Kamera** uygulamasıyla tarayın: sayfa açılır ve telefon kendiliğinden katılır. Ekran her yeni telefon için onay ister (bu kapatılabilir).

3. adım için telefonların uygulamaya ihtiyacı vardır. Üç seçenek:

| Seçenek | Nasıl | Notlar |
|---|---|---|
| **Erişim noktası telefonunda röle** (önerilir) | Termux’ta `node fascicul-releu.js`, aşağıya bakın | Röle uygulamayı da sunar; diğer telefonlara hiçbir şey kurmak gerekmez |
| **Web adresi** | <https://chiuta.github.io/FASCICUL/> adresini açın veya `fascicul.html` dosyasını herhangi bir statik barındırmaya koyun (YunoHost…) | HTTPS ⇒ fotoğraf kamerası, QR tarama ve canlı kamera her yerde çalışır |
| **Gönderilen dosya** | `fascicul.html` dosyasını telefonlara gönderin | “Elle eşleştirme” kullanılır (telefon başına iki QR kod) |

## Erişim noktası telefonunda röle (Android + Termux)

Erişim noktasını sağlayan telefon, `ntfy` ile uyumlu küçük bir sinyalleşme rölesi çalıştırır (Node, bağımlılık yok). Röle yalnızca kısa bağlantı mesajlarını iletir; **tahtanın içeriğini göremez**.

```sh
pkg install nodejs
termux-setup-storage
# start the hotspot (with a WPA2 password), then:
cd ~/storage/downloads          # aici stau fascicul-releu.js și fascicul.html
termux-wake-lock
node fascicul-releu.js
```

Röle adresi yazdırır (genellikle `http://192.168.43.1:8080`) ve değişirse yeniden yazdırır. Projektördeki cihazda adresi açın, **Screen** seçeneğini seçin ve QR kodu telefonlara gösterin. Değişkenler: `PORT`, `HOST`, `ALLOW_ORIGIN` (ek kaynaklar, virgülle ayrılmış).

`http://` üzerinden (yerel röle) tarayıcılar fotoğraf kamerasını engeller: *uygulamanın içinden* QR tarama ve canlı kamera orada çalışmaz; tahta, notlar, galeri fotoğrafları ve lazer çalışır, telefonun Kamera uygulamasıyla tarama ise yine de çalışır. Canlı kameraya ihtiyaç duyan, `fascicul.html` dosyasını telefonda yerel olarak (güvenli bağlam) açar ve röle adresini *Gelişmiş ayarlar* bölümüne girer.

## Tahta neler yapabilir

- kalem (4 kalınlık, 6 renk), notlar, görüntüler (JPEG/PNG, yeniden boyutlandırılır), silgi, lazer, taşıma / yeniden boyutlandırma, iki parmakla yakınlaştırma;
- bir telefonun canlı kamerası ekranda (ön/arka geçişiyle);
- **Sunum** modu (düğme yok; sol üst köşe veya Esc onları geri getirir), tam ekran, siyah veya beyaz arka plan;
- düzenleme kilidi (telefonlarda yalnızca lazer kalır);
- **PNG** dışa aktarma; bir **oturumu** kaydetme / yükleme (`.json`, görüntülerle birlikte);
- ekranın klavyesinde Ctrl+Z, Delete, Esc.

## iOS’ta test edilmedi ve bir metin bağlantı kılavuzu

**iOS’ta test edilmedi:** uygulama gerçek bir iPhone/iPad’de veya iOS Safari’de test edilmemiştir. Burada hiçbir şey onun orada çalıştığını iddia etmez; bu README’deki iPhone notları tarayıcı yeteneklerinden çıkarılmış beklentilerdir, test sonuçları değildir. iOS kullanıcılarından gelen bildirimler memnuniyetle karşılanır.

**Test edildi / edilmedi (deponun testlerinin gerçekte neyi kapsadığı):**

| Ortam | Durum | Dayanak |
|---|---|---|
| Chromium (Playwright, öykünülmüş görünüm alanları, ekran ve telefon rolündeki birkaç tarayıcı bağlamı) | test edildi | `tests/*.test.mjs`, `test/e2e_*.py` |
| Yerel röle (Node.js `fascicul-releu.js`) | test edildi | `test/relay.test.js`, `test/e2e_relay.py` |
| Gerçek Android telefonlar (Chrome veya diğer tarayıcılar) | **test edilmedi** | fiziksel cihazlarda test yok |
| iPhone / iPad (Safari iOS) | **test edilmedi** | yukarıya bakın |
| Firefox, masaüstü Safari, Edge | **test edilmedi** | bu tarayıcılarda otomatik test yok |
| Gerçek bir video projektör ve gerçek ağlar (oda Wi-Fi’si, telefon erişim noktası, istemci yalıtımlı misafir ağları) | **test edilmedi** | testler tek bir makinede çalışır |

“Test edildi”, öykünülmüş Chromium üzerindeki otomatik testler anlamına gelir; her cihazda bir garanti değildir. Başka hiçbir sonuç iddia edilmez.

**Bağlantı kılavuzu (metin):**
1. Tüm cihazları aynı ağa bağlayın: odanın Wi-Fi’si veya bir telefonun erişim noktası (WPA2 parolalı). “İstemci yalıtımı” olan misafir ağları bağlantıyı engeller.
2. Projektördeki cihazda uygulamayı açın, **Screen** düğmesine basın. Bir QR kod görünür.
3. Her telefonda Kamera uygulamasını açın ve QR koda doğrultun; görünen bağlantıyı açın. Telefon kendiliğinden katılır.
4. Ekranda her yeni telefonu onaylayın (“Accept all” açık değilse).
5. Bir telefon katılmazsa: aynı ağda olduğunu kontrol edin, telefonda sayfayı yeniden yükleyin ve tekrar tarayın; yine olmazsa “Elle eşleştirme” (telefon başına iki QR kod) veya erişim noktası telefonunda bir röle kullanın (yukarıya bakın).

Ana sayfada artık 8 dilin tamamında katlanabilir bir **animasyonlu adım adım kılavuz** bulunuyor (5 adım, Geri/İleri, isteğe bağlı otomatik oynatma, azaltılmış harekette animasyonlar kapalı) (RO ve EN elle yazıldı; diğerleri otomatik çevirilerdir). Gerçek bir **video** kılavuzu hazırlanmadı.

## Güvenlik ve sınırlar (lütfen okuyun)

- **Bağlantı odasının** rastgele bir gizli kodu vardır (QR içinde). Onu almamış olan katılma isteği gönderemez. Erişim noktasının parolası olmalıdır.
- Her yeni telefon ekran tarafından **onaylanmalıdır** (isteğe bağlı: “Accept all”).
- Katılımcılardan gelen mesajlar doğrulanır ve sınırlandırılır (nesneler, görüntüler, hız); kanalı dolduran bir telefonun bağlantısı kesilir. Katılımcılar tahtadaki herhangi bir öğeyi silebilir veya taşıyabilir: bu ortak bir tahtadır ve yazar başına hak yoktur.
- İçerik güvenlik ilkesi (CSP) harici betikleri ve `eval` kullanımını yasaklar; uygulama internetten hiçbir şey yüklemez.
- `http://` üzerinden yerel ağdaki trafik aktarım katmanında şifrelenmez (tahtanın içeriği WebRTC üzerinden şifreli aktarılır, bağlantı kodları aktarılmaz). Güvensiz genel ağlarda röle kullanmayın.
- iPhone: katılımcı telefon ve ekran olabilir, ancak röleyi (Node) çalıştıramaz. `BarcodeDetector` (uygulama içi tarama) Safari/Firefox’ta yoktur — Kamera uygulamasını kullanın.
- “İstemci yalıtımı” olan Wi‑Fi (misafir ağları) doğrudan bağlantıyı engeller: bir telefonun erişim noktasını kullanın.
- STUN/TURN sunucusu yok: aynı yerel ağda çalışır. Kendi STUN’unuz *Gelişmiş ayarlar* bölümünde ayarlanabilir.

## Geliştirme

```
src/app.html          application source (with the /*__RELAY_SRC__*/ marker)
fascicul-releu.js     the relay (single source; embedded into the app)
build.js              node build.js  →  fascicul.html (single file) + index.html (identical copy, for GitHub Pages)
(after kit release)   node build.js --from-index  →  rewrites src/app.html from index.html (once the kit has patched index.html in place)
```

Geliştirme sırasında yapılan testler (Chromium + Playwright): etkin mDNS adaylarıyla röle üzerinden eşleştirme, onay / ret, düşmanca katılımcılar (bozuk mesajlar, taşırma, sahtecilik, uçuştaki görüntüler), otomatik yeniden bağlanma, heartbeat, sahte cihazla canlı kamera, OpenCV ile üretilmiş QR kodların çözümlenmesi, kaydedilmiş/yüklenmiş oturum.

## Geçmiş / Değişiklik günlüğü

### 1.2.8 — 2026-10-23

- Düzeltme: röle artık TCP parçaları arasında bölünen UTF-8 karakterlerini (örn. bir telefonun adındaki aksanlı harfler) bozmuyor.

### 1.2.7 — 2026-10-23
- Yerel alert/confirm/prompt, erişilebilir, çevrilmiş FFF.dialog iletişim kutularıyla değiştirildi (fff-kit 1.2.0).

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu. Uygulamada dokunma hedefleri/metin düzeltildi.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: 600.000 yinelemeli PBKDF2, tıklama gasbına (clickjacking) karşı koruma.

### 1.2.3 — 2026-10-22
- İki parmakla yakınlaştırma artık telefonlarda engellenmiyor (user-scalable=no kaldırıldı); ekran başına tam olarak bir H1 ve bir main işaret noktası; salt okunur kod kutularının erişilebilir adları var.
- Genel barındırmada (örn. GitHub Pages) uygulama artık yalnızca 404 ve bir konsol hatası döndüren /fsc-health adresini yoklamıyor; röle yalnızca yerel ağ adreslerinde (IP, localhost, .local) veya Gelişmiş ayarlarda yapılandırılan adreste aranıyor.
- Çevrimdışı: gerçek service worker ve simgeli web uygulaması manifestosu (kurulabilir; sayfa internetsiz açılır, bu yalnızca erişim noktası olan ağlarda önemlidir).
- Güvenlik: script-src artık 'unsafe-inline' kullanmıyor (satır içi betikler yalnızca karma ile; tek satır içi işleyici koda taşındı). Gelişmiş ayarlardaki röle adresi alanı doğrulanıyor (yalnızca http/https), çevrilmiş bir iletiyle.

### 1.2.2 — 2026-10-22
- İtalyanca: röle kurulum adımı artık çıplak bir İngilizce sözcük yerine indirilenler klasörünü İtalyanca adlandırıyor (“cartella dei download”).

### 1.2.1 — 2026-10-22
- Çeviri düzeltmesi: otomatik oda başlığı, “bağlantı koptu” ekranı ve elle eşleştirme yer tutucusu artık arayüz dilini izliyor; README’deki kod yorumları yerelleştirildi.

## Lisans

[MIT](LICENSE) © Alexio (Alexandru‑Ionuț Chiuță)
