// Okulların kendi resmî sitelerinde yayımladığı geçmiş sınav kitapçıkları.
// Uygulama bu dosyaları kopyalamaz; okulun sitesindeki orijinal PDF'i açar (internet gerekir).
window.PAST_EXAMS = [
  {
    id: "ilkokulevim", school: "İlkokul Evim · Ücretsiz Denemeler", city: "Türkiye geneli · 3. sınıf konularıyla tekrar",
    page: "https://www.ilkokulevim.com/",
    base: "https://www.ilkokulevim.com/wp-content/uploads/",
    years: [
      { y: "Hazır Bulunuşluk Sınavı 2 · 45 soru (4. sınıfa başlarken)", id: "hb2", min: 75, q: "4.sinifa-gecenlere-45-soruluk-turkiye-geneli-hazir-bulunusluluk-sinavi-2.pdf" }
    ]
  },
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
      { y: "2024 Ağustos", a: "2024_08/30171019_projeortaokul2024cevapanahtari.xlsx" },
      { y: "2024 Mayıs", q: "2024_06/03155021_2024mayis.pdf", a: "2024_06/03161328_2024mayiscevapanahtari.png" },
      { y: "2023 Ağustos", q: "2024_04/24141721_2023agustos.pdf", a: "2024_05/18124840_2023agustoscevapanahtari.png" },
      { y: "2023 Mayıs", q: "2024_03/28111214_5.siniflar20232024sorukitapcigi.pdf", a: "2024_05/22220608_2023mayiscevapanahtari.xlsx" },
      { y: "2022", q: "2024_04/24130330_20222023.pdf", a: "2024_05/22220907_2022cevapanahtari.xlsx" }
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
  }
];
