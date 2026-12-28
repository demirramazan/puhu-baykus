// Okulların kendi resmî sitelerinde yayımladığı geçmiş sınav kitapçıkları.
// Uygulama bu dosyaları kopyalamaz; okulun sitesindeki orijinal PDF'i açar (internet gerekir).
window.PAST_EXAMS = [
  {
    id: "tevfik", school: "Tevfik İleri Anadolu İmam Hatip Lisesi (Ortaokul)", city: "Ankara",
    page: "https://tevfikileriihl.meb.k12.tr/icerikler/5siniflarsecmeve7siniflarnakilsinavlaridokumanlari_8842699.html",
    base: "https://tevfikileriihl.meb.k12.tr/meb_iys_dosyalar/06/25/123264/dosyalar/",
    years: [
      { y: "2025-2026", q: "2025_09/18095434_24184052_4ten5eyayin.pdf", a: "2025_09/18095519_24194007_4ten5eca.pdf" },
      { y: "2024-2025", q: "2024_08/29080551_24_25_5_a.pdf", a: "2024_08/29080712_5_cevap_an.pdf" },
      { y: "2023-2024", q: "2023_08/30211156_5a_soru.pdf", a: "2023_08/30211156_5a_cevap.pdf" },
      { y: "2022-2023", q: "2022_08/23181845_5ktp.pdf", a: "2022_08/23181845_5cvp.pdf" },
      { y: "2021-2022", q: "2021_08/24174952_TEVFIK_ILERI_5.pdf", a: "2021_08/24174951_5CEVAPANAHTARI.pdf" },
      { y: "2020-2021", q: "2020_08/18204614_5sorular.pdf", a: "2020_08/18204614_5cvpanahtar.pdf" },
      { y: "2019-2020", q: "2020_01/10134446_5_2019-2020_sorular.pdf", a: "2020_01/10134517_5_2019-2020_cevaplar.pdf" },
      { y: "2018-2019", q: "2020_01/10134132_5_2018-2019_sorular.pdf", a: "2020_01/10134209_5_2018-2019_cevaplar.pdf" },
      { y: "2017-2018", q: "2020_01/10133911_5_2017-2018_sorular.pdf", a: "2020_05/30193949_5_2017-2018_cevaplar.pdf" },
      { y: "2016-2017", q: "2020_01/10133545_5_2016-2017_sorular.pdf", a: "2020_01/10133700_5_2016-2017_cevaplar.pdf" }
    ]
  },
  {
    id: "golbasi", school: "Şehit Sebahattin Koçak Kız Anadolu İmam Hatip Lisesi (Proje Ortaokulu)", city: "Ankara / Gölbaşı",
    page: "https://golbasisskkizanadoluihl.meb.k12.tr/icerikler/5siniflarogrencisecmesinavisorukitapciklari_15015275.html",
    base: "https://golbasisskkizanadoluihl.meb.k12.tr/meb_iys_dosyalar/06/10/372814/dosyalar/",
    years: [
      { y: "2024 Mayıs", q: "2024_06/03155021_2024mayis.pdf", a: "2024_06/03161328_2024mayiscevapanahtari.png" },
      { y: "2023 Ağustos", q: "2024_04/24141721_2023agustos.pdf", a: "2024_05/18124840_2023agustoscevapanahtari.png" },
      { y: "2023 Mayıs", q: "2024_03/28111214_5.siniflar20232024sorukitapcigi.pdf", a: "2024_05/22220608_2023mayiscevapanahtari.xlsx" },
      { y: "2022", q: "2024_04/24130330_20222023.pdf", a: "2024_05/22220907_2022cevapanahtari.xlsx" }
    ]
  },
  {
    id: "tedankara", school: "TED Ankara Koleji Vakfı Özel Ortaokulu · Seçme Sınavı", city: "Ankara · özel okul · 4. sınıftan 5. sınıfa geçenler",
    page: "https://odsgm.meb.gov.tr/www/09-haziran-2024-tarihinde-yapilan-ted-ankara-koleji-vakfi-ozel-ilkokulu-ve-ortaokulu-secme-sinavinin-soru-kitapciklari-ve-cevap-anahtarlari/icerik/1242",
    // Kitapçıkları MEB (ÖDSGM) kendi sitesinde yayımlıyor; cevap anahtarı her kitapçığın son sayfasında
    base: "https://odsgm.meb.gov.tr/meb_iys_dosyalar/",
    years: [
      { y: "9 Haziran 2024 · A kitapçığı", id: "2024A", q: "2024_06/11150640_5_sinifa_24.pdf", min: 100 },
      { y: "12 Mart 2023 · A kitapçığı", id: "2023A", q: "2023_03/15104820_5_SINIFA.pdf", min: 100 },
      { y: "12 Haziran 2022 · A kitapçığı", id: "2022A", q: "2022_06/15142356_5_SINIFA.pdf", min: 100 },
      { y: "13 Haziran 2021 · A kitapçığı", id: "2021A", q: "2021_06/16154739_5_SINIFA.pdf", min: 100 },
      { y: "5 Temmuz 2020 · A kitapçığı", id: "2020A", q: "2020_07/08145751_5_SINIFA.pdf", min: 100 }
    ]
  },
  {
    id: "kirsehir", school: "Şehit Ömer Halisdemir İmam Hatip Ortaokulu", city: "Kırşehir",
    page: "https://sehitomerhalisdemiriho40.meb.k12.tr/icerikler/10mayis20265sinifkayitkabulsinavisorulari_17528093.html",
    base: "https://sehitomerhalisdemiriho40.meb.k12.tr/meb_iys_dosyalar/40/01/762307/dosyalar/",
    years: [
      { y: "10 Mayıs 2026 · A kitapçığı", q: "2026_05/6a140fa5d2268554976361_A_K%C4%B0TAP.pdf" },
      { y: "10 Mayıs 2026 · B kitapçığı", q: "2026_05/6a140ffd6af1f206024426_B_K%C4%B0TAP.pdf" }
    ]
  },
  {
    id: "samsun", school: "15 Temmuz Ömer Halisdemir İmam Hatip Ortaokulu", city: "Samsun / Canik",
    page: "https://15temmuzomerhalisdemiraihl.meb.k12.tr/",
    base: "https://15temmuzomerhalisdemiraihl.meb.k12.tr/meb_iys_dosyalar/55/17/752441/dosyalar/",
    years: [
      { y: "2026 · A kitapçığı", q: "2026_05/6a0478a35ed77232231266_CAN%C4%B0K_15_TEMMUZ_%C3%96.H_%C4%B0HO_A_K%C4%B0TAP%C3%87I%C4%9EI_2026.pdf" }
    ]
  },
  {
    id: "zeynep", school: "Akşehir Şehit Zeynep Sağır Anadolu İmam Hatip Lisesi (Proje Ortaokulu)", city: "Konya / Akşehir",
    page: "https://zeynepsagiraihl.meb.k12.tr/icerikler/ortaokulsecmesinavigecmisyillarinsorulari_14813476.html",
    // Okul kitapçıkları Google Drive'da paylaşıyor; q/a = Drive dosya kimliği
    base: "https://drive.google.com/uc?export=download&id=",
    years: [
      { y: "2025 · A kitapçığı", id: "2025A", q: "1pEYNifGP7UMtbMWfi-0jDhKaIPF7zWVp", a: "1rAiPmxi8UDOzH4Zf4UhqPNl3Rfb7uHvQ", min: 110 },
      { y: "2025 · B kitapçığı", id: "2025B", q: "1Dp3OlVkgTZT0NWZWvYBrUuYjZdaNt8HE", a: "1rAiPmxi8UDOzH4Zf4UhqPNl3Rfb7uHvQ", min: 110 },
      { y: "2024 · A kitapçığı", id: "2024A", q: "1ADT_M72HRAqtCUWaJBhoZtVGd0m-n-aL", a: "18rmjRYX0Xh9YS4uy26wboYqMJUEEMsOD", min: 110 },
      { y: "2024 · B kitapçığı", id: "2024B", q: "1TFJtoHTts02ccA1CwhBJHI9BUmGiIC0V", a: "18rmjRYX0Xh9YS4uy26wboYqMJUEEMsOD", min: 110 },
      { y: "2023 · A kitapçığı", id: "2023A", q: "1w47TxZEmRjTIcgGDQPNndK2Kz8M2_mdb", a: "163kn6ZImrNIm1cuttVY4S9RU4d_dSlmM", min: 110 },
      { y: "2022 · A kitapçığı", id: "2022A", q: "1A5iRyj0myq1U86JHS9iXZbNQSQqRYPTL", a: "1haG3YFgtuDws7ayHo-LpX9hut_Cl2h3r", min: 110 },
      { y: "2021 · A kitapçığı", id: "2021A", q: "18I0XTm21icShoLa4fA31uiRoIQmvcpNS", a: "1QhxAGym4oxxV19jBHUx5XOShImswBYwF", min: 110 }
    ]
  },
  {
    id: "kayseri", school: "Şehit Cennet Yiğit İmam Hatip Ortaokulu (Kayseri Proje İHO ortak sınavı)", city: "Kayseri / Melikgazi",
    page: "https://sehitcennetyigitiho.meb.k12.tr/icerikler/5siniflaricingecmisyillardaokulumuzdayapilankabulsinavsorulari_15047891.html",
    // Okul kitapçıkları Yandex Disk'te paylaşıyor; indirme adresi uygulamada API'den alınır
    base: "https://cloud-api.yandex.net/v1/disk/public/resources/download?public_key=https%3A%2F%2Fyadi.sk%2Fd%2Fl_MTGhfmowcK6g&path=",
    web: "https://disk.yandex.com.tr/d/l_MTGhfmowcK6g",
    years: [
      { y: "2025 · A kitapçığı", id: "2025A", q: "%2F2025_projeiho_sinavi.pdf", a: "%2F2025_projeih.o_cevap_nahtari.pdf", min: 100 },
      { y: "2024 · A kitapçığı", id: "2024A", q: "%2F2024_projeiho_sinavi.pdf", a: "%2F2024%20proje%20%C4%B0ho%20cevap%20anahtare%C4%B1.jpg", min: 120 },
      { y: "2023 · B kitapçığı", id: "2023B", q: "%2F2022-2023%20%C4%B0HO%20SINAV%20SORULARI.pdf", a: "%2F2022_2023_cevap%20anahtari.pdf", min: 110 },
      { y: "4. sınıf deneme sınavı (yayınevi denemesi)", id: "deneme1", q: "%2F4%20SINIF%20DENEME%20SINAVI%20%201.pdf", a: "%2Fdeneme%201%20in%20CEVAP%20ANAHTARI.pdf", min: 110 }
    ]
  },
  {
    id: "bursa", school: "Uludağ Anadolu İmam Hatip Lisesi (Hafızlık Proje Ortaokulu)", city: "Bursa / Kestel",
    page: "https://uludagaihl.meb.k12.tr/icerikler/2025sinavsorulari_16360134.html",
    base: "https://uludagaihl.meb.k12.tr/meb_iys_dosyalar/16/17/768153/",
    years: [
      { y: "24 Mayıs 2025 · A kitapçığı", id: "2025A", q: "dosyalar/2025_05/25023419_24mayiskitapcikbursalara.adetsb.pdf", a: "resimler/2025_05/25024308_2025bursahafizihocanahtar5dersli.jpg", min: 90 },
      { y: "24 Mayıs 2025 · B kitapçığı", id: "2025B", q: "dosyalar/2025_05/25023442_24mayiskitapcikbursalarb.adetsb.pdf", a: "resimler/2025_05/25024308_2025bursahafizihocanahtar5dersli.jpg", min: 90 }
    ]
  },
  {
    id: "diyarbakir", school: "Diyarbakır Hafız İmam Hatip Ortaokulu", city: "Diyarbakır / Bağlar",
    page: "https://diyarbakirhafiziho.meb.k12.tr/icerikler/gecmisyillardacikmissecmesinavsorulari_12550699.html",
    base: "https://diyarbakirhafiziho.meb.k12.tr/meb_iys_dosyalar/21/15/767123/dosyalar/",
    years: [
      { y: "6 Haziran 2026 · A kitapçığı", id: "2026A", q: "2026_06/6a266e77f19de311437551_F202606_ORTAK_DBAKIR_ERKEK_A_renkli.pdf", a: "2026_06/6a266e77c2f5f005649673_WhatsApp_Image_2026-06-06_at_175338.jpeg", min: 90 },
      { y: "24 Mayıs 2025 · A kitapçığı", id: "2025A", q: "2026_06/6a1ed892939a9277069917_2025.pdf", min: 90 },
      { y: "2019 (hafız İHO sınavı) · A kitapçığı", id: "2019A", q: "2026_04/69d40e3f38f55452080278_2019.pdf", min: 100 },
      { y: "2018 (Konya hafız İHO sınavı)", id: "2018", q: "2026_04/69d40e2e90355332253568_2018.pdf", min: 100 },
      { y: "2017 (Konya hafız İHO sınavı) · A kitapçığı", id: "2017A", q: "2026_04/69d40e22e2274191101448_2017.pdf", min: 100 }
    ]
  },
  {
    id: "sivas", school: "Sivas Proje İmam Hatip Ortaokulları ortak seçme sınavı", city: "Sivas (İl Millî Eğitim, Ölçme Değerlendirme Merkezi)",
    page: "https://sivasodm.meb.gov.tr/www/proje-imam-hatip-ortaokullarina-ogrenci-secme-sinavi-cikmis-sorulari/icerik/182",
    base: "https://sivasodm.meb.gov.tr/meb_iys_dosyalar/2025_05/",
    years: [
      { y: "2024 · A kitapçığı", id: "2024", q: "13184029_2024.pdf", min: 100 },
      { y: "2023 · A kitapçığı", id: "2023", q: "13184005_2023.pdf", min: 100 },
      { y: "2022 · A kitapçığı", id: "2022", q: "13183940_2022.pdf", min: 100 },
      { y: "2021 · A kitapçığı", id: "2021", q: "13183900_2021.pdf", min: 100 }
    ]
  },
  {
    id: "asimnesli", school: "Asımın Nesli İmam Hatip Ortaokulu · 4. sınıflar değerlendirme sınavı", city: "Aydın",
    page: "https://asiminnesliaihl.meb.k12.tr/",
    base: "https://asiminnesliaihl.meb.k12.tr/meb_iys_dosyalar/09/11/761372/dosyalar/",
    years: [
      { y: "1 Haziran 2025 · B kitapçığı", id: "2025B", q: "2025_06/01125958_4.siniflardegerlendirmesinavi2025_b.pdf", min: 120 }
    ]
  },
  {
    id: "korfezim", school: "Özel Körfezim Eğitim Kurumları · 4. sınıf okula kabul sınavı", city: "Özel okul",
    page: "https://ozelkorfezim.com.tr/",
    base: "https://ozelkorfezim.com.tr/wp-content/uploads/",
    years: [
      { y: "2024-2025 öğretim yılı", id: "2025", q: "2025/01/4.Sinif-OKULA-KABUL-SINAVI-sorulari.pdf", min: 90 }
    ]
  },
  {
    id: "abcokul", school: "ABC Okulları · 4. sınıf öğrenci kabul ve bursluluk sınavı", city: "Ankara · özel okul",
    page: "https://abc.k12.tr/",
    base: "https://oss.abc.k12.tr/upload/dokumanlar/",
    years: [
      { y: "2022 · A kitapçığı", id: "2022A", q: "2022%20soru%20kitap/4.%20s%c4%b1n%c4%b1f%20A.pdf?AspxAutoDetectCookieSupport=1", min: 60 }
    ]
  }
];
