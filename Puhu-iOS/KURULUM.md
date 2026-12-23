# Puhu (5. Sınıfa Hazırlık) — iPhone / iPad Kurulumu

Bu klasör, Android uygulamasıyla aynı özelliklere sahip iPhone/iPad uygulamasının Xcode projesidir.
Derleme ve yükleme bir **Mac** bilgisayarda yapılır.

## Gerekenler
- macOS çalışan bir Mac
- **Xcode** (App Store'dan ücretsiz; 15 veya daha yeni)
- Bir **Apple ID** (ücretsiz hesap yeterli)
- iPhone/iPad (iOS 15 veya daha yeni) ve USB/USB‑C kablo

## Adım adım
1. Bu klasörü (ZIP'ten çıkararak) Mac'e kopyala.
2. `Puhu.xcodeproj` dosyasına çift tıkla; Xcode açılır.
3. Xcode menüsünden **Xcode › Settings › Accounts** bölümüne gir, **+** ile Apple ID'ni ekle.
4. Sol taraftan mavi **Puhu** projesine, ortadan **Puhu** hedefine (TARGETS) tıkla →
   **Signing & Capabilities** sekmesi → **Team** kısmından kendi adını (Personal Team) seç.
   - "Bundle identifier kullanılamıyor" hatası çıkarsa `com.puhu.egitim` yazısını
     kendine özgü bir şeyle değiştir, ör. `com.soyadin.puhu`.
5. iPhone'u kabloyla Mac'e bağla. iPhone'da "Bu bilgisayara güven" sorusuna **Güven** de.
   - iOS 16 ve sonrası: iPhone'da **Ayarlar › Gizlilik ve Güvenlik › Geliştirici Modu**'nu aç (telefon yeniden başlar).
6. Xcode'un üst ortasındaki cihaz listesinden kendi iPhone'unu seç ve ▶ (**Run**) düğmesine bas.
7. İlk seferde iPhone "Güvenilmeyen Geliştirici" derse:
   **Ayarlar › Genel › VPN ve Cihaz Yönetimi** → kendi Apple ID'ne dokun → **Güven**.
8. Ana ekranda baykuş simgeli **Puhu** belirir. 🎉

## Bilmen gerekenler
- **Ücretsiz Apple hesabıyla** yüklenen uygulama **7 gün** çalışır; sonra Mac'e bağlayıp tekrar ▶ basman yeterli
  (ilerleme kaybolmaz). Yıllık ücretli Apple Developer Program üyeliğiyle bu süre 1 yıla çıkar ve TestFlight ile
  kablosuz dağıtım yapılabilir.
- Uygulamanın içeriği (dersler, sorular, oyunlar) `Puhu/www` klasöründedir ve Android sürümünün küçültülmüş kopyasıdır.
  Android tarafında içerik güncellenirse `tools` klasöründe `npm run ios` komutu bu kopyayı yeniler.
- `Puhu.xcodeproj` açılmazsa yedek yol: Terminal'de bu klasöre girip
  `brew install xcodegen` ve `xcodegen generate` komutlarıyla proje yeniden üretilir (`project.yml`).

## iPhone'a özel farklar
- Videolar, uygulama içinde açılan tam ekran bir oynatıcıda oynar (YouTube uygulamasına geçmez). "✕ Kapat" ile geri dönülür.
- Sesli okuma iPhone'un Türkçe sesini kullanır. Ses gelmezse: **Ayarlar › Erişilebilirlik › Seslendirilen İçerik › Sesler › Türkçe** bölümünden bir ses indir.
- Veli şifresi unutulursa Face ID, Touch ID ya da iPhone parolasıyla yeni şifre belirlenir.
- İlerleme yedeği Dosyalar uygulamasına kaydedilir. Android'de alınan yedek iPhone'da, iPhone'da alınan Android'de açılır.
- Geçmiş sınav kitapçıkları ilk açılışta indirilir ve sayfaları telefonda saklanır.
