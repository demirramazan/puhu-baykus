// Konu konu video dersler (YouTube video kimlikleri oEmbed ile doğrulanmıştır, Aralık 2026).
// Anahtar = konu anahtarı (data-*.js içindeki "key"). v = video kimliği, t = başlık, a = kanal
// Seçim: 4. sınıf düzeyine uygun, tanınmış eğitim kanallarından (Tonguç, İlkokul Destek Akademisi,
// Setenay Öğretmen, Ms. Jasmin ELT, Çalışkan Okul, Selin Öğretmen vb.) konu anlatımları; kısa/alakasız videolar yok.
window.TOPIC_VIDEOS = {
  t1: [
    { v: "12IiozluYXk", t: "Ana Duygu ve Ana Düşünce", a: "tonguç 4. SINIF" },
    { v: "LfJQdtz4cRo", t: "Metinde Konu ve Ana Fikir", a: "tonguç 4. SINIF" },
    { v: "owPYufWJu0I", t: "5N1K Soruları", a: "tonguç 4. SINIF" },
    { v: "pCNwFCREPlg", t: "Metinde Konu ve Ana Düşünce, Şiirde Konu ve Ana Duygu", a: "İlkokul Destek Akademisi" }
  ],
  t2: [
    { v: "IlcMQq_G3q0", t: "Eş ve Zıt Anlam, Eş Sesli Sözcükler", a: "tonguç 4. SINIF" },
    { v: "kY3-thg_U5M", t: "Eş Anlamlı, Zıt Anlamlı ve Eş Sesli Kelimeler", a: "İlkokul Destek Akademisi" },
    { v: "_6S7ohgVloc", t: "Eş Sesli Kelimeler (Sesteş Kelimeler)", a: "Çalışkan Okul" },
    { v: "TfkvaIOQ_P8", t: "Eş Anlamlı Kelimeler", a: "Çalışkan Okul" }
  ],
  t3: [
    { v: "xpZlb7MB5RM", t: "Noktalama İşaretleri - 1", a: "tonguç 4. SINIF" },
    { v: "GjgKaMS8mzQ", t: "Noktalama İşaretleri - 2", a: "tonguç 4. SINIF" },
    { v: "wjYwkFw0oDw", t: "Noktalama İşaretleri - 3 (Uygulama)", a: "tonguç 4. SINIF" },
    { v: "BxWSdUZdtMU", t: "Noktalama İşaretleri (Tek Videoda)", a: "tonguç 4. SINIF" }
  ],
  t4: [
    { v: "WxhVRh-W3h0", t: "Yazım Kuralları", a: "tonguç 4. SINIF" },
    { v: "W5U06aDF7ek", t: "Ki ve De'nin Yazılışı", a: "tonguç 4. SINIF" },
    { v: "k5KGIYw28qc", t: "Büyük Harflerin Yazımı", a: "İlkokul Destek Akademisi" },
    { v: "wZIrODb5Y7I", t: "Sayıların, Saat ve Tarihlerin, \"De\" ve \"Mi\"nin Yazımı", a: "İlkokul Destek Akademisi" },
    { v: "e0nKGcHiBEs", t: "Pekiştirmeli Sözcüklerin Yazımı", a: "Çalışkan Okul" }
  ],
  t5: [
    { v: "SEHa8-Agksw", t: "Sözcük Türleri (İsim, Fiil, Sıfat, Zamir)", a: "Sınıfım" },
    { v: "Nwv9fBX41V0", t: "İsimler (Adlar)", a: "İbrahim Hoca" },
    { v: "_QcCgZfL1Yg", t: "Varlıkların Özelliklerini Belirten Sözcükler (Sıfatlar)", a: "İlkokul Destek Akademisi" },
    { v: "jXSXQfIUA1Y", t: "Zamirler (Adıllar)", a: "Serhat Öğretmenim" }
  ],
  t6: [
    { v: "dYscUSQIGig", t: "Deyimler ve Atasözleri", a: "tonguç 4. SINIF" },
    { v: "AhqlefT-SkA", t: "Atasözü ve Deyimler (Kısa Tekrar)", a: "tonguç 4. SINIF" },
    { v: "XyAAEoTj-wc", t: "Atasözleri ve Anlamları", a: "İlkokul Destek Akademisi" },
    { v: "fpbasMKKMPk", t: "Deyimler", a: "Çalışkan Okul" },
    { v: "ynt0-4eS5WE", t: "Atasözleri", a: "Çalışkan Okul" }
  ],
  t7: [
    { v: "OSUtj5txeFY", t: "Cümle Bilgisi - 1", a: "tonguç 4. SINIF" },
    { v: "mF2T6nT8bVE", t: "Cümle Bilgisi - 2", a: "tonguç 4. SINIF" },
    { v: "LJX8tJWzBnc", t: "Kurallı ve Devrik Cümle, Soru ve Ünlem Cümleleri", a: "tonguç 4. SINIF" },
    { v: "KSDUAdfkEyQ", t: "Sebep - Sonuç Cümleleri", a: "İlkokul Destek Akademisi" }
  ],
  t9: [
    { v: "wlvuhnoKsT8", t: "Sözcük Bilgisi", a: "tonguç 4. SINIF" },
    { v: "7gUEa5EwAdg", t: "Gerçek, Mecaz ve Terim Anlamlı Sözcükler", a: "tonguç 4. SINIF" },
    { v: "7GkPQ1ROhs8", t: "Alfabetik Sıralama (Sözlük Sırası)", a: "Setenay Öğretmen" },
    { v: "0L2ey-h6rhA", t: "Sözcükte Anlam", a: "tonguç 4. SINIF" },
    { v: "dSdhe2bITGA", t: "Yapısına Göre Kelimeler ve Ekler", a: "Çalışkan Okul" },
    { v: "ac5J2YoZ-dA", t: "Sesli ve Sessiz Harfler", a: "Çalışkan Okul" }
  ],
  t8: [
    { v: "tFW91sXsUWc", t: "Görsel Okuma", a: "tonguç 4. SINIF" },
    { v: "U1DxWOErevg", t: "Bursluluk Sınavına Hazırlık: Bölüm 1", a: "tonguç 4. SINIF" },
    { v: "chd_l25leQ4", t: "Türkçe Genel Deneme Sınavı 2026", a: "Çalışkan Okul" }
  ],
  m1: [
    { v: "bSb0PJt1QE0", t: "Doğal Sayılar", a: "tonguç 4. SINIF" },
    { v: "YsFNPQvaRis", t: "Doğal Sayıların Basamak Adları ve Değerleri", a: "İlkokul Destek Akademisi" },
    { v: "ZD-TEJwMRy8", t: "En Yakın Onluğa ve Yüzlüğe Yuvarlama", a: "İlkokul Destek Akademisi" },
    { v: "xlZCmUdnaVM", t: "Sayı Örüntüleri", a: "İlkokul Destek Akademisi" },
    { v: "xuZ3a8-7v80", t: "4, 5 ve 6 Basamaklı Doğal Sayılar", a: "Çalışkan Okul" },
    { v: "FpJydTkeA4w", t: "Bölükler, Basamaklar ve Basamak Değerleri", a: "Çalışkan Okul" },
    { v: "3Zc3_YV1Tq8", t: "En Yakın Onluğa ve Yüzlüğe Yuvarlama (Kısa)", a: "Çalışkan Okul" },
    { v: "wmNpidS9Ois", t: "Doğal Sayıları Sıralama", a: "Çalışkan Okul" },
    { v: "u8xZfu2VDJc", t: "Basamak Adı ve Basamak Değeri (Selin Öğretmen)", a: "Selin Öğretmen" },
    { v: "aJNhlR6K9r8", t: "4, 5 ve 6 Basamaklı Sayıların Okunuşu ve Yazılışı (Selin Öğretmen)", a: "Selin Öğretmen" },
    { v: "c8nSpM-NT-4", t: "Doğal Sayıları Karşılaştırma ve Sıralama (Selin Öğretmen)", a: "Selin Öğretmen" },
    { v: "vlVAlQVkDCk", t: "Doğal Sayıları Yuvarlama (Selin Öğretmen)", a: "Selin Öğretmen" },
    { v: "3KeDn5V8FU0", t: "Sayı Örüntüleri (Selin Öğretmen)", a: "Selin Öğretmen" }
  ],
  m2: [
    { v: "gORUj5m-1_A", t: "Doğal Sayılarla Toplama ve Çıkarma", a: "tonguç 4. SINIF" },
    { v: "cL-xw5nMqNQ", t: "Toplama ve Çıkarma Problemleri", a: "İlkokul Destek Akademisi" },
    { v: "aPSjNr6HJ3Q", t: "Toplama İşlemi Problemleri", a: "Setenay Öğretmen" },
    { v: "lbk0uFpLo9U", t: "Dört Basamaklı Sayılarda Toplama", a: "Çalışkan Okul" },
    { v: "1Q5GHOWo8Cc", t: "Dört Basamaklı Sayılarda Çıkarma", a: "Çalışkan Okul" },
    { v: "U8bYrzJ2rzY", t: "Toplama İşlemi Gerektiren Problemler", a: "Çalışkan Okul" },
    { v: "zSGymvXZI8c", t: "Çıkarma İşlemi Gerektiren Problemler", a: "Çalışkan Okul" }
  ],
  m3: [
    { v: "pCkMXPCy_6w", t: "Çarpma İşlemi", a: "tonguç 4. SINIF" },
    { v: "53uuTbVIXcg", t: "Kısa Yoldan Çarpma İşlemi", a: "tonguç 4. SINIF" },
    { v: "T2si0FAtfjs", t: "Çarpma İşlemi Problemleri", a: "İlkokul Destek Akademisi" },
    { v: "F7lPQ12fBHw", t: "Çarpma İşlemi Problemleri (Setenay Öğretmen)", a: "Setenay Öğretmen" },
    { v: "captFckWADM", t: "Bir ve İki Basamaklı Sayılarla Çarpma", a: "Çalışkan Okul" },
    { v: "Pq4g4CAGjKI", t: "Çarpanların Yer Değiştirmesi", a: "Çalışkan Okul" },
    { v: "N1XLzsx9eR8", t: "Çarpma Sonucunu Tahmin Etme", a: "Çalışkan Okul" },
    { v: "wW0ZztBDiGo", t: "Çarpma İşlemi Gerektiren Problemler", a: "Çalışkan Okul" }
  ],
  m4: [
    { v: "DufgNI-PKdc", t: "Bölme İşlemi", a: "tonguç 4. SINIF" },
    { v: "ybxcPP2WyNc", t: "Bölme İşlemi (Setenay Öğretmen)", a: "Setenay Öğretmen" },
    { v: "6sMW8-ZlKf0", t: "Bölme İşlemi Problemleri", a: "İlkokul Destek Akademisi" },
    { v: "tr31JAQ0N3U", t: "Bölme İşlemi Problemleri (Setenay Öğretmen)", a: "Setenay Öğretmen" },
    { v: "TLLdfjhiEU0", t: "Bölme İşlemi (Selin Öğretmen)", a: "Selin Öğretmen" }
  ],
  m5: [
    { v: "ucZVHGeNV1k", t: "Kesirler", a: "tonguç 4. SINIF" },
    { v: "0I1DqF45Q4Q", t: "Basit, Bileşik ve Tam Sayılı Kesirler", a: "Setenay Öğretmen" },
    { v: "SUJIeW4NX2w", t: "Kesirlerle İşlemler", a: "tonguç 4. SINIF" },
    { v: "FVEmXpvlMtY", t: "Kesirler ve Kesir Çeşitleri", a: "Çalışkan Okul" },
    { v: "VehJhydt5yE", t: "Kesir Problemleri", a: "Çalışkan Okul" },
    { v: "lm-NWjcrh5w", t: "Basit, Bileşik ve Tam Sayılı Kesirler (Selin Öğretmen)", a: "Selin Öğretmen" }
  ],
  m6: [
    { v: "oRwaZKDSflA", t: "Zaman Ölçme", a: "tonguç 4. SINIF" },
    { v: "4z3MPMcNKL8", t: "Saatler", a: "Setenay Öğretmen" },
    { v: "f2xISi7Nt80", t: "Zaman Ölçme Birimleri ve Problemleri", a: "İlkokul Destek Akademisi" },
    { v: "TqyZPoX-8RM", t: "Zaman Ölçme Problemleri", a: "Setenay Öğretmen" }
  ],
  m7: [
    { v: "Ki4kLs4hEzI", t: "Düzlem ve Açı", a: "tonguç 4. SINIF" },
    { v: "7EagHpxUOeQ", t: "Açılar", a: "Setenay Öğretmen" },
    { v: "4yJDITCgLZI", t: "Üçgen, Kare, Dikdörtgen", a: "tonguç 4. SINIF" },
    { v: "Q2MrCEtIVac", t: "Çevre Ölçme", a: "tonguç 4. SINIF" },
    { v: "Ne3YLAZqXuY", t: "Alan Ölçme", a: "tonguç 4. SINIF" }
  ],
  m8: [
    { v: "jxaOTYQjp9I", t: "Uzunluk Ölçme", a: "tonguç 4. SINIF" },
    { v: "Unp4SrrPKg4", t: "Uzunluk Ölçme (Setenay Öğretmen)", a: "Setenay Öğretmen" },
    { v: "lzm3Gf3TLoU", t: "Tartma", a: "tonguç 4. SINIF" },
    { v: "iygyRkWUwB8", t: "Sıvı Ölçme", a: "tonguç 4. SINIF" }
  ],
  m9: [
    { v: "7Lv5IASgsMs", t: "Veri Toplama ve Değerlendirme", a: "tonguç 4. SINIF" },
    { v: "U_5iMAw2r14", t: "Sütun Grafiği", a: "tonguç 4. SINIF" },
    { v: "GhFftU82oA0", t: "Veri ile Problem Çözme ve Problem Kurma", a: "İlkokul Destek Akademisi" }
  ],
  m10: [
    { v: "LqoCS3vqjjo", t: "Zihinden Toplama", a: "tonguç 4. SINIF" },
    { v: "o2eM-vycHVw", t: "Zihinden Çıkarma", a: "tonguç 4. SINIF" },
    { v: "_P6NxzJTomc", t: "Zihinden Çarpma", a: "Renkli Okul" },
    { v: "53uuTbVIXcg", t: "Kısa Yoldan Çarpma", a: "tonguç 4. SINIF" },
    { v: "Dad6f9mi07I", t: "Zihinden Toplama (Kısa)", a: "Çalışkan Okul" },
    { v: "8uQYtN0nvwE", t: "Zihinden Çıkarma (Kısa)", a: "Çalışkan Okul" },
    { v: "qB3q2QIE4Pc", t: "Zihinden Çarpma (Kısa)", a: "Çalışkan Okul" },
    { v: "hx3D96Hseg4", t: "Kısa Yoldan Çarpma (Kısa)", a: "Çalışkan Okul" }
  ],
  m11: [
    { v: "Pk7aWoGDmKA", t: "Problemler", a: "tonguç 4. SINIF" },
    { v: "hdG6a48PV1c", t: "Gerçek Yaşam Problemleri", a: "tonguç 4. SINIF" },
    { v: "Cv8Mf4TM7Ak", t: "Toplama ve Çıkarma Gerektiren Problemler", a: "tonguç 4. SINIF" },
    { v: "vtVfBeV991s", t: "Matematik Genel Deneme Sınavı 2026", a: "Çalışkan Okul" }
  ],
  m12: [
    { v: "SlZlqQfKyK8", t: "Geometrik Cisimler ve Şekiller", a: "tonguç 4. SINIF" },
    { v: "Ji_leHYZ0iw", t: "Geometrik Cisimler (Kısa Tekrar)", a: "tonguç 4. SINIF" },
    { v: "HHI5HYM2nbY", t: "Simetri", a: "tonguç 4. SINIF" },
    { v: "f2fz-bq7uLc", t: "Simetri (Setenay Öğretmen)", a: "Setenay Öğretmen" }
  ],
  f1: [
    { v: "J8XSM5OMHro", t: "Yer Kabuğunun Yapısı", a: "tonguç 4. SINIF" },
    { v: "z5llO3slDzQ", t: "Dünyamızın Hareketleri", a: "tonguç 4. SINIF" },
    { v: "xzFYjnDoPEg", t: "Dünya'nın Hareketleri", a: "İlkokul Destek Akademisi" },
    { v: "mn3_gq5VmII", t: "Dönme ve Dolanma Hareketi", a: "Çalışkan Okul" },
    { v: "O5y9Bj9v5aU", t: "Fosiller Nasıl Oluşur?", a: "Çalışkan Okul" },
    { v: "ECKV67lgkf0", t: "Madenler", a: "Çalışkan Okul" },
    { v: "rgwg1cVnnsM", t: "Yer Kabuğu ve Dünyamızın Hareketleri (Selin Öğretmen)", a: "Selin Öğretmen" }
  ],
  f2: [
    { v: "LJ8L1hF2DDc", t: "Besinler ve Özellikleri", a: "tonguç 4. SINIF" },
    { v: "cBEKs8QTboI", t: "Besinler ve Özellikleri (İlkokul Destek Akademisi)", a: "İlkokul Destek Akademisi" },
    { v: "4kPHemwh74o", t: "Besinler ve Özellikleri (Çalışkan Okul)", a: "Çalışkan Okul" },
    { v: "aN5UzR-xniA", t: "Sağlıklı Yaşam İçin Besinlerin Önemi", a: "Çalışkan Okul" },
    { v: "4xBOs6C32sQ", t: "Beslenme ve Sağlık", a: "Çalışkan Okul" },
    { v: "JWKGaORNdzw", t: "Sigaranın Zararları", a: "Çalışkan Okul" },
    { v: "oH-r0sjpW-8", t: "Besinler ve Özellikleri (Selin Öğretmen)", a: "Selin Öğretmen" }
  ],
  f3: [
    { v: "mHcP3jQs4DY", t: "Kuvvetin Etkileri", a: "tonguç 4. SINIF" },
    { v: "ceENj_viZVE", t: "Kuvvetin Cisimler Üzerindeki Etkileri", a: "İlkokul Destek Akademisi" },
    { v: "U4_mt1oMt8s", t: "Kuvvetin Etkileri (Esra Demir İnal)", a: "Esra DEMİR İNAL" },
    { v: "EA0EFfB_13c", t: "Mıknatıs ve Etkileri", a: "tonguç 4. SINIF" },
    { v: "ThSDZ45OnIY", t: "Kuvvetin Yön Değiştirici Etkisi", a: "Çalışkan Okul" },
    { v: "KD9Gq7mLgaQ", t: "Kuvvetin Etkileri (Selin Öğretmen)", a: "Selin Öğretmen" }
  ],
  f4: [
    { v: "U0XIK0hKohk", t: "Maddeyi Niteleyen ve Ölçülebilir Özellikler", a: "tonguç 4. SINIF" },
    { v: "lQTk_LbWeLc", t: "Maddenin Halleri", a: "tonguç 4. SINIF" },
    { v: "aD7EHg4NPHI", t: "Saf Madde ve Karışım", a: "tonguç 4. SINIF" },
    { v: "Vq0fZnbRLb8", t: "Maddenin Isı ile Etkileşimi", a: "tonguç 4. SINIF" },
    { v: "EpqfY0m9U24", t: "Maddenin Özellikleri (Selin Öğretmen)", a: "Selin Öğretmen" }
  ],
  f5: [
    { v: "lp5PJjAIAIU", t: "Aydınlatma Teknolojileri ve Uygun Aydınlatma", a: "tonguç 4. SINIF" },
    { v: "cLOdOK2tD3g", t: "Işık Kirliliği", a: "tonguç 4. SINIF" },
    { v: "lmYaGcPT2YU", t: "Ses Teknolojileri", a: "tonguç 4. SINIF" }
  ],
  f6: [
    { v: "xAJ33Yb3GmI", t: "İnsan ve Çevre", a: "tonguç 4. SINIF" },
    { v: "_Z----wuLR8", t: "Bilinçli Tüketici", a: "tonguç 4. SINIF" },
    { v: "L3XMD3aOb-M", t: "İnsan ve Çevre (Kısa Tekrar)", a: "tonguç 4. SINIF" },
    { v: "jX5Kr7ijwIA", t: "Suyun Tasarruflu Kullanımı", a: "Çalışkan Okul" }
  ],
  f7: [
    { v: "asy4V06EsqQ", t: "Basit Elektrik Devreleri", a: "tonguç 4. SINIF" },
    { v: "eKSc35KmS9k", t: "Basit Elektrik Devreleri (Detaylı)", a: "tonguç 4. SINIF" },
    { v: "ZrtNTIzAHVI", t: "Basit Elektrik Devresi (Serhat Öğretmenim)", a: "Serhat Öğretmenim" }
  ],
  f8: [
    { v: "GlTHJpLPOQg", t: "Fen 1. Dönem Full Tekrar", a: "tonguç 4. SINIF" },
    { v: "Ery0HRty94k", t: "Maddenin Doğası (4'ten 5'e Hazırlık)", a: "tonguç 4. SINIF" },
    { v: "Qgz2qRevho4", t: "Fen Bilimleri Genel Deneme Sınavı 2026", a: "Çalışkan Okul" }
  ],
  s1: [
    { v: "Ht_HctWc1Zo", t: "Birey ve Toplum", a: "tonguç 4. SINIF" },
    { v: "6VbrCTZlRMg", t: "Bireyler Arası Farklılıklar", a: "İlkokul Destek Akademisi" },
    { v: "JQHHhrMxhg8", t: "Herkesin Bir Kimliği Var", a: "Çalışkan Okul" },
    { v: "WO2NTqyWDFw", t: "Kendimi Tanıyorum, Toplumun Parçasıyım", a: "Çalışkan Okul" },
    { v: "UlqZWTJdvrA", t: "Farklıyım, Farkındayım", a: "Çalışkan Okul" },
    { v: "hAA_bi5hwT8", t: "Ben Olsaydım (Empati)", a: "Çalışkan Okul" },
    { v: "oOpEvwVM9yg", t: "Benim Kronolojim", a: "Çalışkan Okul" }
  ],
  s2: [
    { v: "snvaA2DAdVw", t: "Millî Kültür Ögelerimiz", a: "İlkokul Destek Akademisi" },
    { v: "YwAcpqFb7wI", t: "Kültür ve Miras", a: "YÜZLÜK SORULAR" },
    { v: "MBHkX6P_jUA", t: "Ailemin Tarihi", a: "İlkokul Destek Akademisi" },
    { v: "c5DLb0RJt7o", t: "Millî Kültürümüzü Öğreniyorum", a: "Çalışkan Okul" },
    { v: "BCZlAAibCog", t: "Aile Tarihimi Yazıyorum", a: "Çalışkan Okul" },
    { v: "f2OJti5pv1Y", t: "Geleneksel Oyunlar", a: "Çalışkan Okul" }
  ],
  s3: [
    { v: "D6v1u6udDvg", t: "Yönlerimiz", a: "tonguç 4. SINIF" },
    { v: "MTN88kEDzDc", t: "Yön Bulma Yöntemleri", a: "İlkokul Destek Akademisi" },
    { v: "8E1skhqvudM", t: "Kroki Çiziyorum", a: "İlkokul Destek Akademisi" },
    { v: "Bge917tkSiI", t: "Doğal Afetler", a: "İlkokul Destek Akademisi" },
    { v: "Kuw_rp6VP-8", t: "Doğal Afetlere Hazır Olalım", a: "tonguç 4. SINIF" },
    { v: "TtZBTA_8uE8", t: "Yönümü Buluyorum: Ana ve Ara Yönler", a: "Çalışkan Okul" }
  ],
  s4: [
    { v: "ZeoenVDKM0Q", t: "Bilim, Teknoloji ve Toplum", a: "tonguç 4. SINIF" },
    { v: "gNCQBt1HKBM", t: "Bilim, Teknoloji ve Toplum (Detaylı)", a: "tonguç 4. SINIF" },
    { v: "q_fdO9aX9EY", t: "Zaman İçinde Teknoloji", a: "İlkokul Destek Akademisi" },
    { v: "3n1ofNwm4pA", t: "İcat Çıkaralım: İcatlar ve Mucitleri", a: "Çalışkan Okul" }
  ],
  s5: [
    { v: "ICIUrgLEkFQ", t: "Üretim, Dağıtım ve Tüketim (İsraf, Aile Bütçesi)", a: "tonguç 4. SINIF" },
    { v: "gZo57eFXtGM", t: "İstek, İhtiyaç ve Aile Ekonomisi", a: "tonguç 4. SINIF" },
    { v: "DqVKpJjCLMQ", t: "Bilinçli Tüketici", a: "tonguç 4. SINIF" }
  ],
  s6: [
    { v: "R80d36j-SDc", t: "Etkin Vatandaşlık", a: "tonguç 4. SINIF" },
    { v: "wi-eurQRNhk", t: "Etkin Vatandaşlık (Detaylı)", a: "tonguç 4. SINIF" },
    { v: "MqdxJ1FmRzs", t: "Hak, Özgürlük ve Sorumluluk", a: "Çalışkan Okul" },
    { v: "3pUFBTsIIQk", t: "İnsanım, Sorumluyum", a: "Çalışkan Okul" },
    { v: "_y9BQL2T3wM", t: "Sorumluluk Üstleniyorum", a: "Çalışkan Okul" }
  ],
  s7: [
    { v: "kXgqfwYdRNo", t: "Küresel Bağlantılar", a: "tonguç 4. SINIF" },
    { v: "YyChywbSgj4", t: "Küresel Bağlantılar (Detaylı)", a: "tonguç 4. SINIF" }
  ],
  s10: [
    { v: "Z_3v9PwcTyA", t: "Yaşadığımız Yerin Özellikleri ve Haritalar", a: "Serhat Öğretmenim" },
    { v: "MWboucJcHzs", t: "Harita ve Yeryüzü Şekilleri", a: "Videokul" },
    { v: "8EvoEUJzAyw", t: "Hava Olayları ve Hava Grafiği", a: "Ali ŞAHİN" },
    { v: "vO2zEZPImGI", t: "Hava Durumu", a: "Renkli Okul" }
  ],
  s9: [
    { v: "B_YuLkSJs-Y", t: "Bir Kahramanlık Destanı: Millî Mücadele", a: "tonguç 4. SINIF" },
    { v: "3O3LbFbEEyA", t: "Millî Mücadele: Cepheler ve Kahramanlar", a: "YÜZLÜK SORULAR" },
    { v: "2JvL0UHcWTI", t: "Cumhuriyet'in Kurucusu Mustafa Kemal Atatürk", a: "Tarih Yazan Çocuklar" },
    { v: "27sKWsx_piI", t: "Atatürk'ün Hayatı: Çocukluk Dönemi", a: "Nesillerce Atatürk" },
    { v: "6WVQdsh7EEI", t: "İstiklal Kahramanlarıyla Millî Mücadele", a: "Çalışkan Okul" }
  ],
  s8: [
    { v: "wdLbX6a_Sag", t: "Sosyal Bilgiler Genel Deneme Sınavı 2026", a: "Çalışkan Okul" }
  ],
  e1: [
    { v: "Mwe9Nntsa7o", t: "Classroom Rules", a: "tonguç 4. SINIF" },
    { v: "Sq4vemNn2n8", t: "Classroom Rules: Kelimeler ve Konu", a: "Ms. Jasmin ELT" }
  ],
  e2: [
    { v: "Am54tkpYp68", t: "Nationality", a: "tonguç 4. SINIF" },
    { v: "2am_7zEOdqE", t: "Nationality: Kelimeler ve Konu", a: "Ms. Jasmin ELT" }
  ],
  e3: [
    { v: "QUW6u-UgHWc", t: "Cartoon Characters", a: "tonguç 4. SINIF" },
    { v: "-coF1VEFTAU", t: "Can / Can't", a: "Ms. Jasmin ELT" }
  ],
  e4: [
    { v: "bmGeCw9fDV0", t: "Free Time", a: "tonguç 4. SINIF" },
    { v: "NDMwALyBdIw", t: "Free Time: Konu Anlatımı", a: "Ms. Jasmin ELT" },
    { v: "pUM1VPEpLZU", t: "My Day", a: "tonguç 4. SINIF" },
    { v: "g5CBnpmmnW0", t: "My Day: Kelimeler ve Konu", a: "Ms. Jasmin ELT" }
  ],
  e5: [
    { v: "5L0qmhKSifQ", t: "Jobs", a: "tonguç 4. SINIF" },
    { v: "2-o_LdLBUs4", t: "Jobs: Kelimeler ve Konu", a: "Ms. Jasmin ELT" },
    { v: "mTjJzQDh5FQ", t: "My Clothes", a: "tonguç 4. SINIF" },
    { v: "V8OBjw18l0c", t: "My Clothes: Kelimeler ve Konu", a: "Ms. Jasmin ELT" },
    { v: "-FLDpQ0eBV4", t: "Food and Drinks", a: "tonguç 4. SINIF" }
  ],
  e6: [
    { v: "rnN7AoI6pVk", t: "Fun with Science", a: "tonguç 4. SINIF" },
    { v: "7cArui_TZZQ", t: "Fun with Science: Kelimeler ve Konu", a: "Ms. Jasmin ELT" },
    { v: "AZHuG__qOaI", t: "My Friends", a: "tonguç 4. SINIF" }
  ],
  d1: [
    { v: "01JrmiUjtNw", t: "Günlük Hayattaki Dinî İfadeler", a: "tonguç 4. SINIF" },
    { v: "0EHDDlzjS3U", t: "Dilek ve Dualarda Kullanılan Dinî İfadeler", a: "tonguç 4. SINIF" },
    { v: "gFvNqqkOyTo", t: "Günlük Konuşmalarda Dinî İfadeler", a: "Çalışkan Okul" },
    { v: "sXnjTeY_tYE", t: "Dilek ve Dualarda Geçen Dinî İfadeler", a: "Çalışkan Okul" },
    { v: "gZ4OUjFGGQE", t: "Günlük Hayattaki Dinî İfadeler (Ders Kitabı Anlatımı)", a: "ÖZGÜN AKADEMİ" }
  ],
  d4: [
    { v: "iF9-4vSbWpE", t: "İslam'ı Tanıyalım (Ders Kitabı Anlatımı)", a: "ÖZGÜN AKADEMİ" }
  ],
  d5: [
    { v: "ieFdFs4vZdo", t: "Hz. Muhammed'i Tanıyalım (Ders Kitabı Anlatımı)", a: "ÖZGÜN AKADEMİ" }
  ],
  d6: [
    { v: "tWP_wLofLVo", t: "Din Güzel Ahlaktır", a: "tonguç 4. SINIF" },
    { v: "d_yPFHxO-5s", t: "Güzel Ahlak (Ders Kitabı Anlatımı)", a: "ÖZGÜN AKADEMİ" }
  ],
  d2: [
    { v: "6FjBlCvfO78", t: "Hz. Muhammed'in Doğduğu Çevre ve Ailesi", a: "tonguç 4. SINIF" },
    { v: "SorrPyZJY2o", t: "Hz. Muhammed'in Doğumu, Çocukluk ve Gençlik Yılları", a: "tonguç 4. SINIF" },
    { v: "VQW-kb8BC-A", t: "Hz. Muhammed'in Mekke ve Medine Yılları", a: "tonguç 4. SINIF" },
    { v: "ieFdFs4vZdo", t: "Hz. Muhammed'i Tanıyalım (Ders Kitabı Anlatımı)", a: "ÖZGÜN AKADEMİ" }
  ],
  d3: [
    { v: "8cP9yfp3RTY", t: "Kur'an-ı Kerim'in Kavramları", a: "tonguç 4. SINIF" },
    { v: "ixGEErefqi4", t: "Fatiha Suresi ve Anlamı", a: "tonguç 4. SINIF" },
    { v: "tWP_wLofLVo", t: "Din Güzel Ahlaktır", a: "tonguç 4. SINIF" },
    { v: "d_yPFHxO-5s", t: "Güzel Ahlak (Ders Kitabı Anlatımı)", a: "ÖZGÜN AKADEMİ" },
    { v: "Y5j-fvsCE2Y", t: "Din ve Temizlik (Ders Kitabı Anlatımı)", a: "ÖZGÜN AKADEMİ" }
  ],
  l1: [
    { v: "2X8x7awr0e8", t: "Doğal Sayılarla Örüntü", a: "tonguç 4. SINIF" },
    { v: "RHg_97T0cIg", t: "Sayı Örüntüleri", a: "Setenay Öğretmen" },
    { v: "fSLT8zDbPyA", t: "Sayı Örüntüleri (Kısa)", a: "Çalışkan Okul" }
  ],
  l2: [
    { v: "BwemyNphAwI", t: "Mantık Muhakeme Soruları - 1", a: "Baba Oğul Eğitim" },
    { v: "6ofCug_Nt_U", t: "Mantık Muhakeme Soruları - 2", a: "Baba Oğul Eğitim" }
  ],
  l3: [
    { v: "zgb7dHjRZQA", t: "Uzamsal İlişkiler (Simetri)", a: "tonguç 4. SINIF" },
    { v: "3JQU5DYtQDo", t: "Küpün Açılımı ve Sorular", a: "Bulbulogretmen" }
  ]
};
