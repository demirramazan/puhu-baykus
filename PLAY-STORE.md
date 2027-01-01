# Puhu'yu Google Play'e (ve App Store'a) yükleme rehberi

## 1. Güvenlik incelemesi (1 Aralık 2026)

| # | Bulgu | Durum |
|---|---|---|
| 1 | Android köprüsü (`window.Android`) YouTube çerçevesinden de çağrılabiliyordu; herhangi bir https adresinden sınırsız boyutta dosya indirilebiliyordu | ✅ Yalnızca MEB / EBA / okul (`*.meb.k12.tr`) adreslerinden, en fazla 160 MB indirme; yönlendirme sonrası adres de kontrol ediliyor |
| 2 | Dış bağlantılar herhangi bir adrese / şemaya gidebiliyordu | ✅ Yalnızca izin listesindeki https siteleri; açmadan önce ebeveyn onayı (veli şifresi varsa şifre) |
| 3 | WebView ayarları | ✅ Dosya/içerik erişimi kapalı, karışık içerik yasak, Safe Browsing açık, konum kapalı |
| 4 | WebView süreci çökerse uygulama kapanıyordu | ✅ Uygulama kendini yeniden başlatıyor |
| 5 | Sürüm (release) paketi hata ayıklama anahtarıyla imzalanıyordu | ✅ Yükleme anahtarı `keystore.properties` dosyasından okunuyor (git'e girmez) |
| 6 | Sayfada içerik güvenlik politikası (CSP) yoktu | ✅ Yalnızca uygulamanın kendi betikleri çalışır; çerçeve olarak yalnızca YouTube |
| 7 | iOS: YouTube çerçevesi köprüye mesaj gönderebiliyordu | ✅ Yalnızca uygulamanın kendi ana sayfasından gelen mesajlar kabul ediliyor |
| 8 | iOS: Web inceleyici (Safari Develop) mağaza sürümünde de açıktı | ✅ Yalnızca DEBUG sürümünde |
| 9 | iOS: Apple'ın zorunlu gizlilik bildirimi (PrivacyInfo.xcprivacy) yoktu | ✅ Eklendi: veri toplanmıyor, izleme yok |
| 10 | iOS: MEB kitaplarının tüm sayfaları baştan çiziliyordu (yavaş, bellek sorunu) | ✅ Android gibi sayfa açıldıkça çiziliyor; aynı indirme kuralları |

Zaten iyi olanlar: uygulama internet ve bildirim izni kullanıyor (bildirim yalnızca veli hatırlatıcıyı açarsa sorulur; mikrofon izni yok; sesli soru sistemin kendi
ekranıyla yapılıyor), reklam / analiz / üçüncü taraf SDK yok, şifre düz metin saklanmıyor, kullanıcı girdileri
ekrana yazılırken kaçış işlemi uygulanıyor, şifresiz (http) bağlantı yok.

---

## 2. Başlamadan önce bilinmesi gerekenler

1. **Google Play Geliştirici hesabı:** <https://play.google.com/console> → tek seferlik **25 $**, kimlik doğrulaması istenir.
2. **Kişisel hesaplarda zorunlu kapalı test:** Kişisel geliştirici hesaplarında, üretime (herkese açık) çıkmadan önce
   **en az 12 test kullanıcısının 14 gün boyunca** uygulamayı kapalı testte kullanması gerekir. Aile, arkadaş,
   öğretmen veli grubundan 12+ Gmail adresi toplayın.
3. **Çocuklara yönelik uygulama = "Aileler Politikası":** Hedef kitlede 13 yaş altını seçtiğiniz için Google'ın
   Aileler (Families) politikası geçerli olur: gizlilik politikası zorunlu, reklam kuralları sıkı, kişisel veri
   toplanmamalı. Puhu bu kurallara uygun tasarlandı.

---

## 3. Yükleme anahtarı oluşturma (bir kez yapılır)

PowerShell'de proje klasöründe (`Puhu-Android`):

```powershell
& "C:\Program Files\Android\Android Studio\jbr\bin\keytool.exe" -genkeypair -v -keystore puhu-upload.jks -alias puhu -keyalg RSA -keysize 2048 -validity 10000
```

Komut şifre ve ad-soyad gibi bilgileri sorar; şifreyi **siz** belirleyin. Sonra
`keystore.properties.example` dosyasını `keystore.properties` adıyla kopyalayıp şifreleri yazın.

> ⚠️ `puhu-upload.jks` dosyasını ve şifreyi güvenli bir yere (ör. şifre yöneticisi + harici disk) yedekleyin.
> Bu iki dosya git'e gönderilmez. Google Play "Uygulama imzalama" kullandığı için anahtar kaybolursa
> Play Console'dan yeni yükleme anahtarı istenebilir, ama bu zahmetlidir.

## 4. Play'e yüklenecek paketi (AAB) üretme

İlk seferde bir kez (yayın araçlarını kurar):

```powershell
cd tools; npm install; cd ..
```

Sonra her yayında `Puhu-Android` klasöründe:

```powershell
$env:JAVA_HOME="C:\Program Files\Android\Android Studio\jbr"; .\gradlew.bat bundleRelease
```

Bu komut otomatik olarak:
1. **Kişisel bilgi taraması** yapar (`tools/release-check.js`): e-posta, Windows kullanıcı yolu, iş alan adı,
   şifre ve anahtar dosyası bulursa **derlemeyi durdurur**.
2. Web kodunu **küçültür / okunmaz hâle getirir** ve her dosyaya telif uyarısı ekler (`tools/minify-www.js`).
3. İmzalı `.aab` paketini üretir.

iPhone sürümü için web dosyalarını güncellerken: `cd tools; npm run ios`

Çıktı: `Puhu-Android\app\build\outputs\bundle\release\app-release.aab`
Her yeni yüklemede `app/build.gradle` içindeki `versionCode` bir artırılmalıdır (şu an **17**, sürüm **1.8.0**).

---

## 5. Gizlilik politikası adresi (GitHub Pages)

Gizlilik politikası hazır: `docs/gizlilik.html`. Yayınlamak için:

1. Sayfadaki **[İLETİŞİM E-POSTASI]** yerine herkese açık olmasında sakınca görmediğiniz bir e-posta yazın.
2. GitHub'da depo → **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main`, klasör `/docs` → Save**.
3. Birkaç dakika sonra adres: **https://demirramazan.github.io/puhu-baykus/gizlilik.html**

---

## 6. Play Console'da doldurulacaklar

### Uygulama oluştur
- Uygulama adı: **Puhu: 4. Sınıf, 5'e Hazırlık** (26 Ara 2026'da incelemeye gönderildi; önceki ad: Puhu: 5. Sınıfa Hazırlık) · Varsayılan dil: **Türkçe** · Uygulama · **Ücretsiz**

### Uygulama içeriği (App content)
| Bölüm | Cevap |
|---|---|
| Gizlilik politikası | https://demirramazan.github.io/puhu-baykus/gizlilik.html |
| Reklamlar | **Hayır, uygulamada reklam yok** |
| Uygulama erişimi | **Tüm işlevler özel erişim gerekmeden kullanılabilir** (veli şifresini kullanıcı kendisi oluşturur) |
| İçerik derecelendirmesi | Kategori: **Eğitim / Referans**. Şiddet, korku, kumar, kullanıcılar arası iletişim, konum paylaşımı, dijital satın alma: **Hayır**. (Beklenen sonuç: 3+ / PEGI 3) |
| Hedef kitle ve içerik | Yaş grupları: **6-8** ve **9-12** · "Çocuklara ilgi çekici mi?" **Evet** · Aileler politikasını kabul edin |
| Veri güvenliği | **Uygulama kullanıcı verisi toplamıyor veya paylaşmıyor.** Veriler şifreli aktarılıyor mu: Evet (yalnızca https). Silme talebi: veri toplanmadığı için gerekmez |
| Kamu / haber / sağlık / finans uygulaması | **Hayır** |

### Mağaza girişi
- **Kategori:** Eğitim
- **Kısa açıklama (80 karakter):**
  `4. sınıf konu anlatımı, test, deneme ve oyun. 5. sınıfa ve bursluluğa hazırlık.`
- **Tam açıklama:**

```
Puhu, 4. sınıf öğrencilerinin 5. sınıfa ve proje okulu / bursluluk sınavlarına hazırlanması için hazırlanmış,
reklamsız ve internetsiz de çalışan bir eğitim uygulamasıdır. Bilge baykuş Puhu, çocuğunuza her adımda eşlik eder!

📖 Konu Anlatımları – Türkçe, Matematik, Fen Bilimleri, Sosyal Bilgiler, İngilizce ve Din Kültürü konuları,
çocuğun anlayacağı dille, örnekler ve sesli okuma ile.
📒 Kavram Sözlüğü – 250'den fazla kavram: medeni hâl, kafiye, açınım, iletken-yalıtkan… tanım ve örnekleriyle.
🗓️ Bugünün Planı – Her gün üç kısa iş: bir konu, birkaç soru, bir oyun. Bitince sandık açılır.
🔀 Bu mu, O mu? – de/da, çevre/alan, deyim/atasözü gibi sık karışan ikililer; farkı ve kısa örnekleriyle.
🧠 Mantık ve Muhakeme – Örüntü, şifre, tablo, terazi ve robot yolu: proje okulu sınavlarına hazırlık.
✏️ 1.300'den Fazla Özgün Soru – Okul, bursluluk ve proje okulu sınavları tarzında; her sorunun açıklaması var.
🎯 Bursluluk Kampı – 400'den fazla özgün soruluk denemeler, sınav gününe sayaç, günlük çalışma programı ve püf noktaları.
🏆 Deneme Sınavları – Süre tutulan, optik formlu denemeler; bitirince otomatik puan ve yanlış analizi.
📂 Geçmiş Sınavlar – Okulların resmî sitelerinde yayımladığı sınav kitapçıkları ve MEB çalışma kitapları
uygulamanın içinde açılır, cevap anahtarıyla otomatik puanlanır.
🎮 15 Eğitici Oyun – Kaçış Odası, Mini Laboratuvar, Sağlıklı Tabak, Cümle Treni, Kesir Pizzacısı, Saat Ustası,
Market Kasası, Kelime Avı, Kare Bulmaca ve daha fazlası.
💬 Puhu'ya Sor – Çocuğunuz konularla ilgili sorusunu yazar ya da sesli sorar; Puhu şekillerle anlatır,
işlemleri adım adım çözer.
🎬 Video Dersler – Konu konu seçilmiş eğitim videoları uygulamanın içinde.
🔁 Yanlışlarım – Yanlış yapılan sorular derse ve sınava göre ayrılır, tekrar çözülür.
🔒 Veli şifresi – Cevap anahtarları ve ayarlar veliye özel.

🌙 Akşam ve Kâğıt görünümü – Göz yormayan ekran, istenirse büyük yazı.

✔ Reklam yok ✔ Üyelik yok ✔ Kişisel veri toplanmaz ✔ Telefon ve tablette çalışır

Not: Puhu bağımsız bir eğitim uygulamasıdır; Millî Eğitim Bakanlığı veya adı geçen okullarla resmî bir bağlantısı
yoktur. Sınav kitapçıkları ve MEB kitapları ilgili kurumların resmî sitelerinden açılır.
```

- **Görseller** (`Puhu-Android/store/` klasöründe):
  - Uygulama simgesi 512×512: `icon-512.png` ✅
  - Öne çıkan görsel 1024×500: `feature-1024x500.png` ✅
  - Telefon ekran görüntüleri (1080×1920): `screenshots/` klasöründe 8 adet ✅ — sırasıyla yükleyin.
    Uygulama değişince yeniden üretmek için: `cd tools; node store-shots.js` (öne çıkan görseli ve uygulama simgesini de günceller).
    Görsellerde örnek öğrenci adı "Elif" kullanılır; gerçek bir çocuğun adı görünmez.
    7" ve 10" tablet görüntüleri isteğe bağlıdır.

### Yayın sırası
1. **Test → Kapalı test** kanalı oluştur → `app-release.aab` yükle → 12+ test kullanıcısının e-postasını ekle → yayınla.
2. Test kullanıcıları katılım bağlantısıyla uygulamayı yükler ve **14 gün** kullanır.
3. Play Console → **Üretime erişim başvurusu** → onaylanınca **Üretim** kanalına yükle → incelemeye gönder
   (inceleme birkaç gün sürebilir).

---

## 7. Dikkat edilmesi gereken politika noktaları

- **YouTube videoları:** Videolar YouTube'un gömülü oynatıcısıyla açılıyor. Çocuklara yönelik uygulamalarda
  reklam kuralları sıkıdır; bazı videolarda YouTube'un kendi reklamları çıkabilir. İnceleme sırasında sorun
  çıkarsa video bölümü veli şifresinin arkasına alınabilir ya da yalnızca "çocuklara uygun" işaretli videolar bırakılabilir.
- **Telif hakkı:** Okul kitapçıkları ve MEB kitapları uygulamaya kopyalanmıyor, resmî adreslerinden açılıyor. Yine de
  mağaza açıklamasında ve görsellerde MEB veya okul logoları **kullanılmamalı**, resmî uygulama izlenimi verilmemeli.
- **İsim:** "Puhu" adıyla aynı kategoride başka bir uygulama olup olmadığını yüklemeden önce Play'de aratın.

## 8. iPhone / iPad (App Store) için

- **Apple Developer Program:** yıllık **99 $**, Mac ve Xcode gerekir (`Puhu-iOS/KURULUM.md`).
- Kategori: **Eğitim**, yaş sınırı **4+**. "Kids" (Çocuklar) kategorisi seçilirse Apple, dış bağlantılar için
  çocuğun geçemeyeceği bir ebeveyn kapısı ister; bu durumda veli şifresinin kurulmasını zorunlu tutmak gerekir.
- App Privacy (gizlilik etiketleri): **Data Not Collected**. Gizlilik bildirimi (`PrivacyInfo.xcprivacy`) projeye eklendi.
- Mikrofon ve konuşma tanıma izin açıklamaları `Info.plist` içinde hazır.

## 9. Kopya koruması ve kişisel bilgilerin korunması

Uygulamada yapılanlar:
- `LICENSE`: "Tüm hakları saklıdır" — izinsiz kopyalama, değiştirme, dağıtma ve mağazada yayımlama yasak.
- Hakkında ekranında telif uyarısı ve "MEB ile resmî bağlantısı yoktur" notu; gizlilik politikasında KVKK aydınlatma bölümü.
- Mağaza sürümünde web kodu küçültülüp okunması zorlaştırılıyor; her dosyanın başında telif uyarısı var.
- Bu depoda bundan sonraki commit'ler gerçek e-posta yerine GitHub'ın gizli adresiyle yapılıyor
  (`25030594+demirramazan@users.noreply.github.com`). Genel (global) git ayarına dokunulmadı.
- Her sürüm derlemesinde kişisel bilgi taraması çalışıyor.

**Sizin GitHub'da yapmanız gerekenler:**
1. **Depoyu gizli yapın:** depo → Settings → General → en altta *Danger Zone* → **Change visibility → Make private**.
   Bu, kaynak kodu ve eski commit'lerdeki e-posta adresinizi herkesin görmesini engeller.
2. **Gizlilik politikası için ayrı, açık bir depo:** Gizli depoda ücretsiz GitHub Pages çalışmaz. GitHub'da
   `puhu-gizlilik` adında **Public** yeni bir depo açın, içine yalnızca `docs/gizlilik.html` dosyasını
   `index.html` adıyla yükleyin, Settings → Pages → Branch: `main` / `(root)` → Save.
   Adres: `https://demirramazan.github.io/puhu-gizlilik/` (Play Console'a bu adresi yazın).
3. **E-postanızı gizleyin:** GitHub → Settings → Emails → **Keep my email addresses private** ve
   **Block command line pushes that expose my email** kutularını işaretleyin.

**Ek koruma (isteğe bağlı):**
- **Marka tescili:** "Puhu" adını TÜRKPATENT'e (turkpatent.gov.tr) 9. sınıf (yazılım) ve 41. sınıf (eğitim) için
  başvurarak tescil ettirin. Kopya bir uygulama aynı adla çıkarsa en güçlü dayanağınız budur.
- **Eser kaydı:** Telif hakkı yasa gereği zaten sizindir; kanıt için Kültür ve Turizm Bakanlığı'na isteğe bağlı
  eser kayıt-tescil başvurusu yapılabilir.
- **Kopya çıkarsa:** Google Play'in fikri mülkiyet şikâyet formuyla kaldırma talebi gönderin.
- Play Console'da kişisel e-postanız yerine uygulamaya özel bir e-posta (ör. `puhu.destek@…`) kullanın.
  Para kazanmaya başlarsanız Google sizi "tacir" olarak işaretler ve AB kullanıcılarına adres/telefon gösterir;
  uygulamayı yalnızca Türkiye'de yayımlamak bu etkiyi azaltır.
