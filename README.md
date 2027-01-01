# 🦉 Puhu — 5. Sınıfa Hazırlık

4. sınıf öğrencileri için konu anlatımı, test, deneme sınavı ve eğitici oyun uygulaması.
Proje ortaokulları (imam hatip proje okulları dahil) ve özel okul bursluluk sınavlarına hazırlık amacıyla hazırlanmıştır.
Android ve iPhone/iPad sürümleri aynı içeriği kullanır.

Hazırlayan: **Ramazan Demir**

## Özellikler
- **7 ders:** Türkçe, Matematik, Fen Bilimleri, Sosyal Bilgiler, İngilizce, Din Kültürü, Mantık-Muhakeme
- **1326 özgün soru** (MEB 4. sınıf programına uygun) + sınırsız matematik işlem sorusu, her soruda açıklama
- Çocuk diliyle **konu anlatımı**, sesli okuma (Türkçe)
- **Deneme sınavları:** proje okulu (70 soru/120 dk), Türkçe-Mat-Fen (60 soru), bursluluk (40 soru), mini deneme, ders denemeleri
  — sınav bitene kadar cevaplar değiştirilebilir, boş bırakılabilir, işaretlenebilir
- **Geçmiş sınavlar:** okulların kendi sitelerinde yayımladığı resmî kitapçıklar uygulama içinde açılır;
  optik cevap kâğıdı, süre ve otomatik puanlama
- **Yönetici (veli) şifresi:** cevap anahtarları ve doğru cevaplar çocuktan korunur
- **Bu mu, O mu? kartları:** de/da, çevre/alan gibi sık karışan 28 ikili, kolay yolu ve 168 kısa örnekle
- **Oyunlar:** Bilgi Macerası (bölümler, 3 can), Kare Bulmaca, Eşleştirme, Hız Yarışı
- **Video dersler:** seçilmiş YouTube oynatma listeleri uygulamanın içinde oynar
- Yıldız, rozet, günlük seri, "Yanlışlarım" tekrar listesi

## Klasörler
| Klasör | İçerik |
|---|---|
| `Puhu-Android/` | Android projesi (Java, WebView). Uygulama içeriği: `app/src/main/assets/www` |
| `Puhu-iOS/` | iPhone/iPad Xcode projesi (Swift, WKWebView). Kurulum: [`KURULUM.md`](Puhu-iOS/KURULUM.md) |
| `Puhu-Android.apk` | Hazır Android kurulum dosyası |

`Puhu-iOS/Puhu/www`, Android'deki `www` klasörünün kopyasıdır; içerik değişince iki yerde de güncellenmelidir.

## Android'e kurulum
`Puhu-Android.apk` dosyasını telefona/tablete aktarıp açın. "Bilinmeyen uygulamalar" uyarısında dosyayı açtığınız
uygulamaya izin verin, ardından **Yükle**'ye basın. Android 8.0 ve üzeri gerekir.

## Android'i derleme
Android Studio ile `Puhu-Android` klasörünü açın ya da komut satırında:
```
cd Puhu-Android
./gradlew assembleDebug
```
APK: `Puhu-Android/app/build/outputs/apk/debug/app-debug.apk` (JDK 17+ ve Android SDK 36 gerekir).

## iPhone / iPad
Mac'te Xcode ile `Puhu-iOS/Puhu.xcodeproj` açılır; adımlar [`KURULUM.md`](Puhu-iOS/KURULUM.md) dosyasındadır.

## İçerik hakkında
Uygulamadaki sorular ve konu anlatımları özgün olarak yazılmıştır. Okulların sınav kitapçıkları ve YouTube videoları
uygulamaya kopyalanmaz; kendi sitelerinden/kanallarından açılır ve haklar sahiplerine aittir.
