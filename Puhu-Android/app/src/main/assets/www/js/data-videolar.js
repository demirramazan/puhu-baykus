// Video dersler: YouTube oynatma listeleri (uygulama içinde gömülü oynatılır).
// item: { t: başlık, s: ders anahtarı ("gen" = sınav hazırlık / karışık), list: oynatma listesi kimliği }
// Tüm liste kimlikleri YouTube oEmbed ile doğrulanmıştır (Kasım 2026).
window.VIDEOS = [
  {
    name: "Mars Akademi", note: "Proje okulu hazırlık",
    items: [
      { t: "Proje Ortaokulları Sınavlarına Hazırlık (Türkçe, Mat, Fen, Sosyal soru çözümü)", s: "gen", list: "PL6h141xPAyVk2L6P6Ltw7VnIo8RPz_hrT" },
      { t: "4. Sınıf Matematik", s: "mat", list: "PL6h141xPAyVkfWDcNkum5jnM5OapKAkqa" },
      { t: "4. Sınıf Türkçe", s: "tr", list: "PL6h141xPAyVmUV6uCOQqrR2ljY0MfiOBe" },
      { t: "4. Sınıf Fen Bilimleri", s: "fen", list: "PL6h141xPAyVmMnpxVvuAvLuDxff-MHngY" },
      { t: "5. Sınıfa Hazırlık: Matematik", s: "mat", list: "PL6h141xPAyVm9XMxbGroi-cFD2IkFu07L" },
      { t: "5. Sınıfa Hazırlık: Türkçe", s: "tr", list: "PL6h141xPAyVlnw0CMX8juTC-HGUjzamnU" },
      { t: "5. Sınıfa Hazırlık: Fen Bilimleri", s: "fen", list: "PL6h141xPAyVkb7-WSkaPKtdA1VX46tqbp" },
      { t: "5. Sınıfa Hazırlık: Sosyal Bilgiler", s: "sos", list: "PL6h141xPAyVlVIQ0gPaxL3-r53v7LD087" },
      { t: "Mars Akademi · Tüm videolar", s: "gen", list: "UU6Yks5vydxn6eB1wCPXCWSA" }
    ]
  },
  {
    name: "İlkokul Destek Akademisi", note: "Proje ortaokulu & bursluluk",
    items: [
      { t: "5. Sınıfa, Proje Ortaokulu Girişe, Bursluluk ve Deneme Sınavlarına Hazırlık", s: "gen", list: "PLxHhKH3K0DVBsYk_J-YLSapapCyT2j2ko" },
      { t: "4. Sınıf Matematik – Geometri", s: "mat", list: "PLxHhKH3K0DVDYhgvGrYM8p6aL4iygfVTp" },
      { t: "4. Sınıf Türkçe – Dil Bilgisi", s: "tr", list: "PLxHhKH3K0DVCwmpyh6kzK9tEgq1aAbvRY" },
      { t: "4. Sınıf Fen Bilimleri", s: "fen", list: "PLxHhKH3K0DVAMDJpqJaRCBeup9finOrBJ" },
      { t: "4. Sınıf Sosyal Bilgiler", s: "sos", list: "PLxHhKH3K0DVCLRqBpg_G4A4lNWGIoTT8m" }
    ]
  },
  {
    name: "Tonguç 4. Sınıf", note: "Tüm dersler",
    items: [
      { t: "4. Sınıf Bursluluk Sınavına Hazırlık Kampı", s: "gen", list: "PLOHUltWl0X3Qvyqnccnfi5_LLYwYCpvZ8" },
      { t: "4'ten 5'e Hazırlık Yaz Kampı", s: "gen", list: "PLOHUltWl0X3S94uF5LmcNngEcVBeLIjUg" },
      { t: "1. Dönem Full Tekrar", s: "gen", list: "PLOHUltWl0X3T-vp2dhs18L0V3egdzXAce" },
      { t: "4. Sınıf Matematik Konu Anlatımı", s: "mat", list: "PLOHUltWl0X3R-xKITYSm1z29Pc-5AIdVD" },
      { t: "4. Sınıf Türkçe Konu Anlatımı", s: "tr", list: "PLOHUltWl0X3Tu1MlNUmEsrjbebBWIPb_z" },
      { t: "4. Sınıf Fen Bilimleri Konu Anlatımı", s: "fen", list: "PLOHUltWl0X3TlhScPakus28lgCYQrrcfH" },
      { t: "4. Sınıf Sosyal Bilgiler Konu Anlatımı", s: "sos", list: "PLOHUltWl0X3TpLAn_jfL79RUpUq6hFjIZ" },
      { t: "4. Sınıf İngilizce Konu Anlatımı", s: "ing", list: "PLOHUltWl0X3RjMhg0uHDy759JwReGQAh4" },
      { t: "4. Sınıf Din Kültürü ve Ahlak Bilgisi", s: "din", list: "PLOHUltWl0X3SAEMi95C9pvcut8SRkSrAv" }
    ]
  },
  {
    name: "Üçgen Akademi", note: "Konu anlatımı",
    items: [
      { t: "4. Sınıf Matematik Konu Anlatımı", s: "mat", list: "PL1_KrP57VwEb92wIyzzTj7Oi0ReqH3qWm" },
      { t: "4. Sınıf Türkçe Konu Anlatımı", s: "tr", list: "PL1_KrP57VwEYC-Xioy4JTzCMQiXEOFuzU" },
      { t: "4. Sınıf Türkçe Okuma – Anlama", s: "tr", list: "PL1_KrP57VwEb4v0V5zjvt7ZuP-WrqkYzQ" },
      { t: "4. Sınıf Fen Bilimleri Deneyleri", s: "fen", list: "PL1_KrP57VwEbsrmRbNmzwDfmT5S9ju3k5" }
    ]
  },
  {
    name: "Diğer Kanallar", note: "Matematik ve deneme",
    items: [
      { t: "Sevimli Matematik · 4. Sınıf Tüm Konular ve Soru Çözümleri", s: "mat", list: "PL5OWPUiqjoJ0tOJeq7xvIy2w36ts4QJKP" },
      { t: "Setenay Öğretmen · 4. Sınıf Matematik", s: "mat", list: "PLQZg5TFilLOE71zyoO1_j4nGeDMnAP6IG" },
      { t: "Çalışkan Okul · 4. Sınıf Genel Deneme Sınavları", s: "gen", list: "PLizbCewqf1f9FvnvxZ05dgE3kfwg4iBsn" },
      { t: "Ckmk Akademi · 4. Sınıf Konu Anlatımı", s: "gen", list: "PLM2zs2bTyLSateWoUpiyydz2TcC8t8zzB" }
    ]
  }
];
