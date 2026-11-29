// Ek sorular, ek konu anlatımları ve "Yeni Nesil" konular. Hepsi özgün olarak yazılmıştır.
// { s, t, lesson:[...eklenecek bölümler], qs:[...eklenecek sorular] }  ya da  { s, topic:{yeni konu} }
// Her sorunun ilk şıkkı doğru cevaptır (uygulama şıkları karıştırır).
window.EXTRA = [
  // ===================== MATEMATİK =====================
  { s: "mat", t: "m1",
    lesson: [{ h: "🔢 Altı Basamaklı Sayılar", x: "4. sınıfta sayılar <b>yüz binler</b> basamağına kadar büyür: yüz binler, on binler, binler | yüzler, onlar, birler.", ex: "352 847 → üç yüz elli iki bin sekiz yüz kırk yedi. Yüz binler basamağında 3 vardır.", tip: "Altı basamaklı en küçük sayı 100 000, en büyük sayı 999 999'dur." }],
    qs: [
      { q: "Altı basamaklı en küçük doğal sayı kaçtır?", o: ["100 000", "999 999", "10 000", "111 111"], e: "1'in yanına beş tane 0 yazarız: 100 000." },
      { q: "352 847 sayısının yüz binler basamağındaki rakam kaçtır?", o: ["3", "5", "2", "8"], e: "En soldaki basamak yüz binler basamağıdır: 3." },
      { q: "Okunuşu \"iki yüz beş bin kırk\" olan sayı hangisidir?", o: ["205 040", "205 400", "250 040", "200 540"], e: "İki yüz beş bin → 205, kırk → 040. Sayı: 205 040." },
      { q: "7 ? 4 2 dört basamaklı sayısı en yakın yüzlüğe yuvarlandığında 7 600 oluyor. ? yerine hangi rakam gelmelidir?", o: ["6", "5", "7", "4"], e: "Onlar basamağı 4 (5'ten küçük) olduğu için aşağı yuvarlanır. 7 600 olması için yüzler basamağı 6 olmalıdır: 7 642 → 7 600." },
      { q: "4 binlik + 3 yüzlük + 15 birlik kaç eder?", o: ["4 315", "4 330", "4 150", "43 015"], e: "4 000 + 300 + 15 = 4 315." },
      { q: "0, 3, 5, 8 rakamlarının her biri bir kez kullanılarak yazılabilecek dört basamaklı en küçük sayı hangisidir?", o: ["3 058", "0 358", "3 085", "3 508"], e: "Başa 0 yazılamaz; en küçük sıfırdan farklı rakam 3'tür. Sonra kalanları küçükten büyüğe yazarız: 3 058." },
      { q: "1, 2, 4, 7, 11, 16, ? örüntüsünde ? yerine hangi sayı gelmelidir?", o: ["22", "21", "23", "20"], e: "Farklar 1, 2, 3, 4, 5 diye artıyor. Sonraki fark 6: 16 + 6 = 22." }
    ] },
  { s: "mat", t: "m2",
    lesson: [{ h: "🧠 Çözümlü Problem", x: "<b>Problem:</b> Bir manavda 1 250 kg domates vardı. Sabah 487 kg, öğleden sonra 396 kg satıldı. Kaç kg kaldı?<br><b>1. adım:</b> Satılanları topla: 487 + 396 = 883 kg<br><b>2. adım:</b> Baştakinden çıkar: 1 250 − 883 = 367 kg<br><b>Kontrol:</b> 367 + 883 = 1 250 ✔", ex: "", tip: "İki ya da daha fazla işlem gereken problemlerde her adımı ayrı ayrı yaz." }],
    qs: [
      { q: "Bir manavda 1 250 kg domates vardı. Sabah 487 kg, öğleden sonra 396 kg satıldı. Akşam kaç kg domates kaldı?", o: ["367", "883", "467", "357"], e: "Satılan: 487 + 396 = 883 kg. Kalan: 1 250 − 883 = 367 kg." },
      { q: "Toplamları 1 000 olan iki sayıdan biri diğerinden 200 fazladır. Büyük sayı kaçtır?", o: ["600", "400", "800", "500"], e: "Farkı çıkarıp ikiye böleriz: (1 000 − 200) ÷ 2 = 400 küçük sayı. Büyük sayı 400 + 200 = 600." },
      { q: "? − 3 456 = 2 544 işleminde ? yerine hangi sayı gelmelidir?", o: ["6 000", "1 088", "5 000", "6 100"], e: "Eksilen = Fark + Çıkan: 2 544 + 3 456 = 6 000." },
      { q: "Bir otobüste 38 yolcu vardı. İlk durakta 12 kişi indi, 9 kişi bindi. İkinci durakta 7 kişi indi. Otobüste kaç yolcu kaldı?", o: ["28", "30", "24", "35"], e: "38 − 12 = 26, 26 + 9 = 35, 35 − 7 = 28 yolcu." },
      { q: "4 785 + 1 999 işlemini zihinden kolayca yapmak için hangisi doğru bir yoldur?", o: ["4 785 + 2 000 − 1", "4 785 + 2 000 + 1", "4 785 − 2 000 + 1", "4 785 + 1 000 − 1"], e: "1 999, 2 000'den 1 eksiktir. 2 000 ekleyip 1 çıkarırız: 6 785 − 1 = 6 784." },
      { q: "Ece 350 sayfalık bir kitabın ilk gün 85, ikinci gün 120 sayfasını okudu. Kitabı bitirmesi için kaç sayfa daha okumalıdır?", o: ["145", "205", "155", "265"], e: "Okunan: 85 + 120 = 205. Kalan: 350 − 205 = 145 sayfa." }
    ] },
  { s: "mat", t: "m3",
    qs: [
      { q: "Bir kutuda 12 kalem vardır. 25 kutuda kaç kalem vardır?", o: ["300", "37", "250", "310"], e: "25 × 12 = 300 kalem." },
      { q: "15 × 4 × 25 işleminin sonucu kaçtır?", o: ["1 500", "1 000", "600", "1 250"], e: "Önce 4 × 25 = 100, sonra 15 × 100 = 1 500. (Çarpanların yerini değiştirmek işi kolaylaştırır.)" },
      { q: "Bir sayının 8 katı 96'dır. Bu sayının 5 katı kaçtır?", o: ["60", "480", "12", "40"], e: "Sayı: 96 ÷ 8 = 12. 5 katı: 12 × 5 = 60." },
      { q: "Bir kitapçı tanesi 45 TL olan hikâye kitaplarından 30 tane sattı. Kaç TL kazandı?", o: ["1 350", "1 300", "75", "1 450"], e: "45 × 30 = 1 350 TL." },
      { q: "Çarpımları 36 olan iki doğal sayının toplamı en az kaçtır?", o: ["12", "13", "15", "37"], e: "36'yı veren çarpımlar: 1×36 (37), 2×18 (20), 3×12 (15), 4×9 (13), 6×6 (12). En küçük toplam 12." }
    ] },
  { s: "mat", t: "m4",
    qs: [
      { q: "312 öğrenci 8 eşit gruba ayrılıyor. Her grupta kaç öğrenci olur?", o: ["39", "38", "304", "40"], e: "312 ÷ 8 = 39. Sağlama: 39 × 8 = 312 ✔" },
      { q: "Bir bölme işleminde bölüm 25, bölen 7, kalan 6'dır. Bölünen kaçtır?", o: ["181", "175", "38", "182"], e: "25 × 7 + 6 = 175 + 6 = 181." },
      { q: "960 ÷ 10 = ?", o: ["96", "9 600", "960", "906"], e: "10'a bölerken sondaki bir sıfırı sileriz: 96." },
      { q: "Bir kırtasiyeci 135 kalemi 9'lu paketlere koyup her paketi 20 TL'ye satıyor. Hepsini satarsa kaç TL kazanır?", o: ["300", "150", "270", "155"], e: "Paket: 135 ÷ 9 = 15. Kazanç: 15 × 20 = 300 TL." },
      { q: "Bir sayı 6'ya bölündüğünde bölüm 14, kalan 5 oluyor. Bu sayı kaçtır?", o: ["89", "84", "90", "95"], e: "14 × 6 + 5 = 84 + 5 = 89." }
    ] },
  { s: "mat", t: "m5",
    lesson: [{ h: "📊 Kesir Problemlerinde Şekil Çiz", x: "Kesir problemlerinde bütünü bir şerit gibi çizip paydası kadar eş parçaya böl. Her parçanın değerini bul, sonra istenen parçaları say.", ex: "30 öğrencinin [[3/5]]'i kız: Şeridi 5 parçaya böl → her parça 30 ÷ 5 = 6. Kızlar 3 parça = 18, erkekler 2 parça = 12.", tip: "\"Kalan\" sorulursa: payda − pay kadar parçayı say!" }],
    qs: [
      { q: "30 kişilik bir sınıfın [[3/5]] kadarı kızdır. Sınıfta kaç erkek öğrenci vardır?", o: ["12", "18", "6", "15"], e: "Bir parça: 30 ÷ 5 = 6. Kızlar 3 parça = 18. Erkekler 2 parça = 12." },
      { q: "[[4/9]] ile [[4/7]] kesirlerinden hangisi daha büyüktür?", o: ["[[4/7]]", "[[4/9]]", "İkisi eşittir.", "Karşılaştırılamaz."], e: "Payları eşit kesirlerde paydası küçük olan daha büyüktür. 7 < 9 olduğu için [[4/7]] büyüktür." },
      { q: "1 tam [[2/5]] kesrinin bileşik kesir olarak yazılışı hangisidir?", o: ["[[7/5]]", "[[3/5]]", "[[12/5]]", "[[2/7]]"], e: "1 tam = [[5/5]]. [[5/5]] + [[2/5]] = [[7/5]]." },
      { q: "Bir saatin [[1/4]] kadarı kaç dakikadır?", o: ["15", "25", "4", "30"], e: "60 ÷ 4 = 15 dakika. Buna çeyrek saat denir." },
      { q: "6 eş parçaya bölünmüş bir şeklin 6 parçasının hepsi boyanmıştır. Boyalı kısmı gösteren kesir hangisidir?", o: ["[[6/6]]", "[[1/6]]", "[[6/1]]", "[[0/6]]"], e: "6 parçanın 6'sı boyalı: [[6/6]] = 1 bütün." },
      { q: "[[9/10]] − [[4/10]] + [[2/10]] = ?", o: ["[[7/10]]", "[[3/10]]", "[[15/10]]", "[[7/30]]"], e: "Paydalar eşit: 9 − 4 + 2 = 7 → [[7/10]]." }
    ] },
  { s: "mat", t: "m6",
    qs: [
      { q: "Bir yarışma 1 saat 25 dakika sürdü. Yarışma kaç dakika sürmüştür?", o: ["85", "125", "65", "95"], e: "1 saat = 60 dk. 60 + 25 = 85 dakika." },
      { q: "Ayşe 3 Mart'ta başladığı bir projeyi tam 2 hafta sonra bitirdi. Projeyi hangi tarihte bitirdi?", o: ["17 Mart", "14 Mart", "10 Mart", "24 Mart"], e: "2 hafta = 14 gün. 3 + 14 = 17 Mart." },
      { q: "365 günlük bir yılda kaç tam hafta vardır?", o: ["52", "53", "50", "48"], e: "365 ÷ 7 → bölüm 52, kalan 1. Yani 52 tam hafta ve 1 gün." },
      { q: "Ocak, şubat ve mart aylarının toplamı kaç gündür? (Şubat 28 gün çekiyor.)", o: ["90", "91", "89", "92"], e: "31 + 28 + 31 = 90 gün." },
      { q: "120 saniye kaç dakikadır?", o: ["2", "12", "20", "1"], e: "120 ÷ 60 = 2 dakika." }
    ] },
  { s: "mat", t: "m7",
    qs: [
      { q: "Bir dikdörtgenin uzun kenarı kısa kenarının 2 katıdır. Kısa kenarı 6 cm ise çevresi kaç cm'dir?", o: ["36", "18", "24", "72"], e: "Uzun kenar: 6 × 2 = 12 cm. Çevre: 2 × (12 + 6) = 36 cm." },
      { q: "Çevresi 30 cm olan bir eşkenar üçgenin bir kenarı kaç cm'dir?", o: ["10", "15", "27", "90"], e: "Eşkenar üçgenin 3 kenarı eşittir: 30 ÷ 3 = 10 cm." },
      { q: "Alanı 36 birim kare olan bir karenin bir kenarı kaç birimdir?", o: ["6", "9", "4", "18"], e: "Karenin alanı = kenar × kenar. 6 × 6 = 36." },
      { q: "Saat tam 6.00'da akrep ile yelkovan arasındaki açı hangisidir?", o: ["Doğru açı (180°)", "Dik açı", "Dar açı", "Geniş açı"], e: "Yelkovan 12'de, akrep 6'da: ikisi bir doğru oluşturur, açı 180°'dir." },
      { q: "Bir karenin kaç simetri ekseni vardır?", o: ["4", "2", "1", "8"], e: "Kare; yatay, dikey ve iki köşegen boyunca katlanınca üst üste gelir: 4 simetri ekseni." },
      { q: "Kenarlarının hepsi 7 cm olan bir üçgen için hangisi doğrudur?", o: ["Eşkenar üçgendir.", "Çeşitkenar üçgendir.", "Kenarları farklıdır.", "Çevresi 14 cm'dir."], e: "Tüm kenarları eşit olan üçgen eşkenar üçgendir. Çevresi 21 cm'dir." }
    ] },
  { s: "mat", t: "m8",
    qs: [
      { q: "Yarım kilogram kaç gramdır?", o: ["500", "50", "5 000", "250"], e: "1 kg = 1 000 g. Yarısı 500 g'dır." },
      { q: "2 L 750 mL kaç mL'dir?", o: ["2 750", "2 075", "275", "27 500"], e: "2 L = 2 000 mL. 2 000 + 750 = 2 750 mL." },
      { q: "Boyu 15 cm olan 8 kalem uç uca eklenirse toplam uzunluk ne olur?", o: ["1 m 20 cm", "12 m", "1 m 2 cm", "120 m"], e: "8 × 15 = 120 cm = 1 m 20 cm." },
      { q: "3 ton 400 kg kaç kilogramdır?", o: ["3 400", "3 040", "340", "34 000"], e: "3 ton = 3 000 kg. 3 000 + 400 = 3 400 kg." }
    ] },
  { s: "mat", t: "m9",
    qs: [
      { p: "<b>Kütüphaneden alınan kitap sayıları</b><table class='dt'><tr><th>Gün</th><th>Kitap</th></tr><tr><td>Pazartesi</td><td>24</td></tr><tr><td>Salı</td><td>18</td></tr><tr><td>Çarşamba</td><td>30</td></tr><tr><td>Perşembe</td><td>15</td></tr><tr><td>Cuma</td><td>26</td></tr></table>", q: "Tabloya göre en az kitap hangi gün alınmıştır?", o: ["Perşembe", "Salı", "Pazartesi", "Cuma"], e: "15 kitap ile en az perşembe günü alınmıştır." },
      { p: "<b>Kütüphaneden alınan kitap sayıları</b><table class='dt'><tr><th>Gün</th><th>Kitap</th></tr><tr><td>Pazartesi</td><td>24</td></tr><tr><td>Salı</td><td>18</td></tr><tr><td>Çarşamba</td><td>30</td></tr><tr><td>Perşembe</td><td>15</td></tr><tr><td>Cuma</td><td>26</td></tr></table>", q: "Çarşamba günü alınan kitap sayısı, perşembe günü alınanın kaç katıdır?", o: ["2", "3", "15", "45"], e: "30 ÷ 15 = 2 kat." },
      { p: "<b>Kütüphaneden alınan kitap sayıları</b><table class='dt'><tr><th>Gün</th><th>Kitap</th></tr><tr><td>Pazartesi</td><td>24</td></tr><tr><td>Salı</td><td>18</td></tr><tr><td>Çarşamba</td><td>30</td></tr><tr><td>Perşembe</td><td>15</td></tr><tr><td>Cuma</td><td>26</td></tr></table>", q: "Beş günde toplam kaç kitap alınmıştır?", o: ["113", "103", "123", "98"], e: "24 + 18 + 30 + 15 + 26 = 113 kitap." }
    ] },
  { s: "mat", topic: { key: "m11", name: "Yeni Nesil Problemler", emoji: "🚀",
    lesson: [
      { h: "🚀 Yeni Nesil Soru Nedir?", x: "Proje okulu ve bursluluk sınavlarında sorular genellikle <b>günlük hayattan bir durum</b> anlatır ve <b>birden fazla işlem</b> ister. Bilgiler bazen tabloda, bazen metnin içinde saklıdır.", ex: "", tip: "" },
      { h: "🧭 4 Adımda Çözüm", x: "1️⃣ <b>Anla:</b> Soruyu iki kez oku. Ne soruluyor? Altını çiz.<br>2️⃣ <b>Planla:</b> Verilenleri listele. Hangi işlemler gerekiyor?<br>3️⃣ <b>Çöz:</b> Adım adım işlem yap, her adımı yaz.<br>4️⃣ <b>Kontrol et:</b> Sonuç mantıklı mı? Tersine işlemle sağlama yap.", ex: "", tip: "Şıklara bakmadan önce kendi cevabını bul; sonra şıklarda ara. 🔍" },
      { h: "⏱️ Sınav Taktikleri", x: "• Önce bildiğin soruları çöz, zor soruyu işaretleyip sonra dön.<br>• Yanlışlar doğruyu götürmüyorsa <b>hiçbir soruyu boş bırakma</b>.<br>• Mantıksız şıkları ele, kalanlar arasından seç.<br>• Her 10 soruda bir saate bak.", ex: "", tip: "" }
    ],
    qs: [
      { q: "Sinema bileti 85 TL, mısır 45 TL'dir. 4 kişilik bir aile 4 bilet ve 2 mısır alıp 500 TL veriyor. Kaç TL para üstü alır?", o: ["70", "30", "160", "430"], e: "Biletler: 4 × 85 = 340 TL. Mısırlar: 2 × 45 = 90 TL. Toplam 430 TL. Para üstü: 500 − 430 = 70 TL." },
      { q: "Bir merdivenin her basamağı 20 cm yüksekliğindedir. Ali 15 basamak çıktıktan sonra 4 basamak indi. Ali başladığı yerden kaç cm yüksektedir?", o: ["220", "300", "380", "80"], e: "15 − 4 = 11 basamak yukarıda. 11 × 20 = 220 cm." },
      { p: "<b>Kırtasiye fiyat listesi</b><table class='dt'><tr><th>Ürün</th><th>Fiyat</th></tr><tr><td>Defter</td><td>25 TL</td></tr><tr><td>Kalem</td><td>10 TL</td></tr><tr><td>Silgi</td><td>5 TL</td></tr></table>", q: "Zeynep 3 defter, 4 kalem ve 2 silgi alıp 200 TL verdi. Kaç TL para üstü almalıdır?", o: ["75", "125", "85", "65"], e: "Defter 75 + kalem 40 + silgi 10 = 125 TL. Para üstü: 200 − 125 = 75 TL." },
      { q: "Bir saat her saat başında saati kaçı gösteriyorsa o kadar kez çalıyor (saat 3'te 3 kez). Saat 1.00'den 6.00'ya kadar (ikisi de dahil) toplam kaç kez çalar?", o: ["21", "15", "6", "20"], e: "1 + 2 + 3 + 4 + 5 + 6 = 21 kez." },
      { q: "Bir kenarı 10 m olan kare şeklindeki bir bahçenin çevresine 2 metrede bir ağaç dikilecek. Kaç ağaç gerekir?", o: ["20", "24", "22", "40"], e: "Çevre: 4 × 10 = 40 m. Kapalı bir şeklin çevresinde ağaç sayısı = çevre ÷ aralık: 40 ÷ 2 = 20." },
      { q: "Bir tren saatte 90 km yol gidiyor. Bu tren 3 saat 30 dakikada kaç km yol gider?", o: ["315", "270", "300", "360"], e: "3 saatte 270 km. Yarım saatte 90'ın yarısı 45 km. Toplam 270 + 45 = 315 km." },
      { q: "Elif ile kardeşinin yaşlarının toplamı 16, farkı 4'tür. Elif kardeşinden büyük olduğuna göre kaç yaşındadır?", o: ["10", "12", "6", "8"], e: "Küçük: (16 − 4) ÷ 2 = 6. Elif: 6 + 4 = 10 yaşında." },
      { q: "Bir pastanın [[3/8]]'ini Ali, [[2/8]]'sini Ayşe yedi. Kalan pasta 3 dilim ise pasta başlangıçta kaç dilimdi?", o: ["8", "5", "3", "16"], e: "Yenen [[5/8]], kalan [[3/8]]. [[3/8]] = 3 dilim olduğuna göre [[1/8]] = 1 dilim. Bütün 8 dilimdir." },
      { q: "Bir otoparkta otomobil ve motosikletler vardır. Toplam 10 araç ve 32 tekerlek vardır. Kaç otomobil vardır?", o: ["6", "4", "5", "8"], e: "Hepsi motosiklet olsaydı 20 tekerlek olurdu. Fazla 12 tekerlek, her otomobil 2 tekerlek fazla → 6 otomobil." }
    ] } },

  // ===================== TÜRKÇE =====================
  { s: "tr", t: "t1",
    lesson: [
      { h: "📚 Metin Türleri", x: "• <b>Hikâye:</b> Yaşanmış ya da yaşanabilir olayları anlatır.<br>• <b>Masal:</b> Olağanüstü olaylar ve kahramanlar içerir, \"Bir varmış bir yokmuş\" diye başlayabilir.<br>• <b>Fabl:</b> Hayvanların konuşup davrandığı, sonunda ders veren kısa hikâyedir.<br>• <b>Şiir:</b> Dizelerden oluşur, ahenklidir.<br>• <b>Bilgilendirici metin:</b> Bir konu hakkında gerçek bilgiler verir.", ex: "\"Kaplumbağa ile Tavşan\" bir fabldır.", tip: "" },
      { h: "🎭 Hikâye Unsurları", x: "Bir hikâyede şu unsurlar bulunur: <b>Olay</b> (ne oldu?), <b>Kişiler</b> (kimler?), <b>Yer</b> (nerede?), <b>Zaman</b> (ne zaman?).", ex: "", tip: "Sorularda \"hangisine ulaşılamaz\" deniyorsa, metinde gerçekten yazıp yazmadığını kontrol et!" }
    ],
    qs: [
      { p: "Kaplumbağa ile tavşan bir yarış yapmaya karar verdi. Tavşan çok hızlı koşuyordu. Yolun yarısında, \"Nasılsa kazanırım.\" diyerek bir ağacın gölgesinde uyudu. Kaplumbağa ise hiç durmadan, yavaş yavaş yürüdü. Tavşan uyandığında kaplumbağanın çoktan bitiş çizgisine ulaştığını gördü.", q: "Bu metnin ana fikri hangisidir?", o: ["Azim ve sabırla çalışan başarıya ulaşır.", "Tavşanlar kaplumbağalardan hızlıdır.", "Ağaç gölgesinde uyumak dinlendiricidir.", "Yarışlar çok eğlencelidir."], e: "Yavaş ama durmadan çalışan kaplumbağa kazanmıştır." },
      { p: "Kaplumbağa ile tavşan bir yarış yapmaya karar verdi. Tavşan çok hızlı koşuyordu. Yolun yarısında, \"Nasılsa kazanırım.\" diyerek bir ağacın gölgesinde uyudu. Kaplumbağa ise hiç durmadan, yavaş yavaş yürüdü. Tavşan uyandığında kaplumbağanın çoktan bitiş çizgisine ulaştığını gördü.", q: "Tavşanın yarışı kaybetmesinin sebebi nedir?", o: ["Kendine çok güvenip yolda uyuması", "Yavaş koşması", "Yolu bilmemesi", "Kaplumbağanın hile yapması"], e: "\"Nasılsa kazanırım.\" diyerek uyuması, aşırı güvendiğini gösterir." },
      { p: "Kaplumbağa ile tavşan bir yarış yapmaya karar verdi. Tavşan çok hızlı koşuyordu. Yolun yarısında, \"Nasılsa kazanırım.\" diyerek bir ağacın gölgesinde uyudu. Kaplumbağa ise hiç durmadan, yavaş yavaş yürüdü. Tavşan uyandığında kaplumbağanın çoktan bitiş çizgisine ulaştığını gördü.", q: "Bu metin hangi türe örnektir?", o: ["Fabl", "Şiir", "Mektup", "Haber"], e: "Hayvanların konuştuğu ve ders veren kısa hikâyelere fabl denir." },
      { p: "Su, canlılar için en önemli ihtiyaçtır. Dünya'daki suyun büyük bölümü tuzludur ve içilemez. İçebildiğimiz tatlı su ise çok azdır. Bu yüzden suyu dikkatli kullanmalıyız. Dişlerimizi fırçalarken musluğu kapatmak, kısa duş almak ve damlatan muslukları tamir ettirmek suyu korumanın yollarıdır.", q: "Bu metnin konusu nedir?", o: ["Suyun önemi ve dikkatli kullanılması", "Denizlerin tuzlu olması", "Duş almanın faydaları", "Musluk tamiri"], e: "Metin suyun önemini ve tasarruf yollarını anlatır." },
      { p: "Su, canlılar için en önemli ihtiyaçtır. Dünya'daki suyun büyük bölümü tuzludur ve içilemez. İçebildiğimiz tatlı su ise çok azdır. Bu yüzden suyu dikkatli kullanmalıyız. Dişlerimizi fırçalarken musluğu kapatmak, kısa duş almak ve damlatan muslukları tamir ettirmek suyu korumanın yollarıdır.", q: "Bu metinde aşağıdaki sorulardan hangisinin cevabı yoktur?", o: ["Dünya'da kaç ülke vardır?", "Dünya'daki suyun büyük bölümü nasıldır?", "Suyu korumak için neler yapabiliriz?", "İçebildiğimiz su miktarı fazla mıdır?"], e: "Metinde ülkelerden hiç söz edilmez." },
      { p: "Su, canlılar için en önemli ihtiyaçtır. Dünya'daki suyun büyük bölümü tuzludur ve içilemez. İçebildiğimiz tatlı su ise çok azdır. Bu yüzden suyu dikkatli kullanmalıyız. Dişlerimizi fırçalarken musluğu kapatmak, kısa duş almak ve damlatan muslukları tamir ettirmek suyu korumanın yollarıdır.", q: "Bu metin hangi türe örnektir?", o: ["Bilgilendirici metin", "Masal", "Fabl", "Şiir"], e: "Metin bir konu hakkında gerçek bilgiler veriyor." }
    ] },
  { s: "tr", t: "t2",
    qs: [
      { q: "\"Kara\" kelimesi hangi cümlede \"siyah\" anlamında kullanılmıştır?", o: ["Kara kedi bahçede uyuyordu.", "Gemi sonunda karaya ulaştı.", "Kara yoluyla seyahat ettik.", "Karada yaşayan hayvanları inceledik."], e: "\"Kara kedi\" siyah renkli kedidir. Diğerlerinde kara, toprak parçası (deniz olmayan yer) anlamındadır." },
      { q: "\"Sevinç\" kelimesinin zıt anlamlısı hangisidir?", o: ["Üzüntü", "Mutluluk", "Neşe", "Coşku"], e: "Sevinç ↔ üzüntü." },
      { q: "\"İhtiyar\" kelimesinin eş anlamlısı hangisidir?", o: ["Yaşlı", "Genç", "Çocuk", "Hasta"], e: "İhtiyar ve yaşlı aynı anlamdadır." },
      { q: "\"Yüksek\" kelimesinin zıt anlamlısı hangisidir?", o: ["Alçak", "Uzun", "Büyük", "Geniş"], e: "Yüksek ↔ alçak." },
      { q: "Hangi cümlede \"çay\" kelimesi \"küçük akarsu\" anlamında kullanılmıştır?", o: ["Köyün yanından küçük bir çay akıyordu.", "Kahvaltıda sıcak çay içtik.", "Çay bardağını masaya koydu.", "Annem misafirlere çay ikram etti."], e: "\"Çay akıyordu\" ifadesinde çay, küçük bir akarsudur." }
    ] },
  { s: "tr", t: "t3",
    qs: [
      { q: "Aşağıdaki cümlelerden hangisinin sonuna soru işareti konmalıdır?", o: ["Bu kitabı sen mi okudun", "Bugün hava çok güzel", "Eyvah, otobüsü kaçırdık", "Kalemimi masaya koydum"], e: "\"mi\" soru eki olan cümle bir soru sorar." },
      { q: "Hangisinde nokta doğru kullanılmıştır?", o: ["Ders saat 08.30'da başlar.", "Ders saat 08,30'da başlar.", "Ders saat 08?30'da başlar.", "Ders saat 08!30'da başlar."], e: "Saat ve dakika nokta ile ayrılır." },
      { q: "Sıra bildiren sayı hangi cümlede doğru yazılmıştır?", o: ["4. sınıfa gidiyorum.", "4 sınıfa gidiyorum.", "4, sınıfa gidiyorum.", "4: sınıfa gidiyorum."], e: "Sıra bildiren sayılardan sonra nokta konur: 4. sınıf (dördüncü sınıf)." },
      { q: "\"Ne kadar güzel bir manzara\" cümlesinin sonuna hangi işaret konmalıdır?", o: ["Ünlem ( ! )", "Soru işareti ( ? )", "Virgül ( , )", "İki nokta ( : )"], e: "Hayranlık ve beğeni duygusu ünlemle gösterilir." }
    ] },
  { s: "tr", t: "t4",
    qs: [
      { q: "Hangi cümlede \"de\" ayrı yazılması gerekirken bitişik yazılmıştır?", o: ["Kardeşimde benimle geldi.", "Kitap masada duruyor.", "Bahçede oynadık.", "Akşam evde kaldık."], e: "\"Kardeşim de benimle geldi.\" olmalıdır; \"de\" çıkarılınca anlam bozulmuyor." },
      { q: "Aşağıdaki kelimelerden hangisi doğru yazılmıştır?", o: ["yalnız", "yanlız", "yalınız", "yanız"], e: "Doğru yazım \"yalnız\"dır." },
      { q: "Hangisinde tarih doğru yazılmıştır?", o: ["23 Nisan 1920", "23 nisan 1920", "23 Nısan 1920", "23 nisan,1920"], e: "Belirli bir tarih bildiren ay adı büyük harfle başlar." },
      { q: "Hangi cümlede soru eki yanlış yazılmıştır?", o: ["Sende geliyormusun?", "Yarın gelecek misin?", "Bu kitap senin mi?", "Ödevini bitirdin mi?"], e: "Doğrusu: \"Sen de geliyor musun?\" Soru eki ayrı yazılır." }
    ] },
  { s: "tr", t: "t5",
    qs: [
      { q: "\"Bu çanta çok güzel.\" cümlesindeki \"bu\" kelimesi için ne söylenebilir?", o: ["İsmi işaret eden bir sıfattır.", "Bir zamirdir.", "Bir eylemdir.", "Bir özel isimdir."], e: "\"Hangi çanta?\" → bu çanta. İsmin önüne gelip onu işaret ettiği için sıfattır." },
      { q: "Aşağıdakilerden hangisi soyut bir isimdir?", o: ["umut", "masa", "ağaç", "kalem"], e: "Umut beş duyu ile algılanamaz." },
      { q: "\"Öğrenciler bahçede top oynadı.\" cümlesindeki çoğul isim hangisidir?", o: ["Öğrenciler", "bahçede", "top", "oynadı"], e: "\"-ler\" eki almış, birden çok öğrenciyi anlatıyor." },
      { q: "Aşağıdakilerden hangisi topluluk ismi değildir?", o: ["asker", "ordu", "sürü", "takım"], e: "Asker tek bir kişidir; ordu ise askerlerden oluşan topluluktur." }
    ] },
  { s: "tr", t: "t6",
    qs: [
      { q: "\"Dili tutulmak\" deyiminin anlamı nedir?", o: ["Şaşkınlıktan konuşamamak", "Çok konuşmak", "Dilini ısırmak", "Yabancı dil öğrenmek"], e: "Çok şaşırınca ya da heyecanlanınca konuşamamak demektir." },
      { q: "\"Eli açık\" olan biri nasıl biridir?", o: ["Cömert", "Cimri", "Tembel", "Korkak"], e: "Eli açık, cömert demektir." },
      { q: "\"Dost kara günde belli olur.\" atasözü neyi anlatır?", o: ["Gerçek arkadaş zor zamanda yardıma koşar.", "Arkadaşlar her gün görüşmelidir.", "Kötü günler çabuk geçer.", "Dostlar koyu renkler giymelidir."], e: "Gerçek dostluk zor günlerde ortaya çıkar." },
      { q: "\"Göz kulak olmak\" deyiminin anlamı nedir?", o: ["Gözetmek, korumak", "Gözünü kapatmak", "Dikkatle dinlemek", "Uyumak"], e: "\"Kardeşine göz kulak ol.\" → Ona dikkat et, koru." }
    ] },
  { s: "tr", t: "t7",
    qs: [
      { q: "Hangi cümlede amaç–sonuç ilişkisi vardır?", o: ["Sınavı kazanmak için çok çalıştı.", "Yağmur yağdığı için ıslandık.", "Bahçede kuşlar ötüyor.", "Kitabı okudum."], e: "Çalışmanın amacı sınavı kazanmaktır. (Yağmur örneğinde ise sebep–sonuç vardır.)" },
      { q: "Hangi cümle şimdiki zamanda olan bir olayı anlatır?", o: ["Kardeşim şu an resim yapıyor.", "Kardeşim dün resim yaptı.", "Kardeşim yarın resim yapacak.", "Kardeşim resim yapmayı sever."], e: "\"-yor\" eki şimdiki zaman bildirir." },
      { q: "Aşağıdaki cümlelerden hangisi olumsuzdur?", o: ["Bugün parka gitmedik.", "Bugün parka gittik.", "Parka gidelim mi?", "Ne güzel bir park!"], e: "\"-me\" eki olumsuzluk bildirir: gitmedik." }
    ] },
  { s: "tr", topic: { key: "t8", name: "Yeni Nesil Türkçe", emoji: "🚀",
    lesson: [
      { h: "🚀 Yeni Nesil Türkçe Soruları", x: "Bu sorular kurallar, afişler, konuşmalar, tablolar gibi <b>günlük hayattan metinler</b> verir. Senden metni okuyup <b>yorumlamanı</b> ister.", ex: "", tip: "Metindeki her bilgiyi şıklarla tek tek karşılaştır. Metinde olmayan bilgi \"doğru gibi\" görünse bile cevap olamaz!" },
      { h: "🔢 Cümle Sıralama", x: "Paragraf oluştururken önce <b>giriş</b> cümlesini bul (olayı başlatan, \"önce, bir gün\" gibi). Sonra olayları <b>oluş sırasına</b> göre diz, en sona <b>sonuç</b> cümlesini koy (\"en sonunda, böylece\").", ex: "", tip: "" }
    ],
    qs: [
      { p: "<b>Okul Kütüphanesi Kuralları</b><br>1. Kitaplar en fazla 15 gün ödünç alınır.<br>2. Aynı anda en fazla 2 kitap alınabilir.<br>3. Kütüphanede yüksek sesle konuşulmaz.<br>4. Kitaplar yıpratılmadan geri getirilir.", q: "Can 1 Mart'ta kütüphaneden 2 kitap aldı. Can'ın hangi davranışı kurallara uygundur?", o: ["Kitapları 15 Mart'ta teslim etmek", "Aynı gün üçüncü bir kitap daha almak", "Kütüphanede arkadaşına seslenmek", "Kitabın sayfalarını katlayarak işaretlemek"], e: "15 Mart, 15 günlük süre içindedir. Diğerleri 2., 3. ve 4. kurallara aykırıdır." },
      { p: "<b>Okul Kütüphanesi Kuralları</b><br>1. Kitaplar en fazla 15 gün ödünç alınır.<br>2. Aynı anda en fazla 2 kitap alınabilir.<br>3. Kütüphanede yüksek sesle konuşulmaz.<br>4. Kitaplar yıpratılmadan geri getirilir.", q: "Bu kurallara göre aşağıdakilerden hangisi söylenemez?", o: ["Kütüphaneye yiyecek getirmek yasaktır.", "Kütüphanede sessiz olunmalıdır.", "Bir öğrenci aynı anda 2 kitap alabilir.", "Kitaplar özenle kullanılmalıdır."], e: "Kurallarda yiyecekten hiç söz edilmiyor." },
      { p: "— Ece, yarın okula erken gelir misin?<br>— Neden ki?<br>— Sınıfımızı süsleyeceğiz, yarın 23 Nisan!<br>— Tamam, annemle konuşup sana haber veririm.", q: "Bu konuşma hangi gün yapılmaktadır?", o: ["22 Nisan", "23 Nisan", "24 Nisan", "29 Ekim"], e: "\"Yarın 23 Nisan\" deniyorsa bugün 22 Nisan'dır." },
      { p: "— Ece, yarın okula erken gelir misin?<br>— Neden ki?<br>— Sınıfımızı süsleyeceğiz, yarın 23 Nisan!<br>— Tamam, annemle konuşup sana haber veririm.", q: "Ece'nin son cevabından ne anlaşılır?", o: ["Kesin karar vermeden önce annesine danışacaktır.", "Okula gelmek istemiyor.", "23 Nisan'ı bilmiyor.", "Sınıfı süslemeyi sevmiyor."], e: "\"Annemle konuşup haber veririm\" diyerek karar vermeden önce annesine danışacağını belirtiyor." },
      { q: "I. Sonra fideleri toprağa dikti.<br>II. Ali önce bahçedeki toprağı kazdı.<br>III. En son fideleri güzelce suladı.<br>Bu cümlelerle anlamlı bir paragraf oluşturulursa sıralama nasıl olur?", o: ["II – I – III", "I – II – III", "III – I – II", "II – III – I"], e: "\"Önce\" (II) → \"Sonra\" (I) → \"En son\" (III)." },
      { p: "<b>🎨 RESİM YARIŞMASI</b><br>Konu: Doğayı Koruyalım<br>Kimler katılabilir: 3. ve 4. sınıf öğrencileri<br>Son teslim: 10 Mayıs<br>Ödül: Resim seti ve kitap", q: "Bu afişe göre aşağıdakilerden hangisi yanlıştır?", o: ["Yarışmaya tüm sınıflar katılabilir.", "Yarışmanın konusu doğayı korumaktır.", "Resimler 10 Mayıs'a kadar teslim edilmelidir.", "Kazanan resim seti ve kitap alacaktır."], e: "Yarışmaya sadece 3. ve 4. sınıflar katılabilir." }
    ] } },

  // ===================== FEN =====================
  { s: "fen", t: "f1", qs: [
    { q: "Dünya'nın Güneş etrafında dolanması sonucunda ne oluşur?", o: ["Yıllar", "Gece ve gündüz", "Ay'ın evreleri", "Rüzgârlar"], e: "Dolanma hareketi 365 gün 6 saat sürer ve yılları oluşturur." },
    { q: "Aşağıdakilerden hangisi bir kayaç örneğidir?", o: ["Mermer", "Su", "Hava", "Bulut"], e: "Mermer, yer kabuğunda bulunan bir kayaçtır." },
    { q: "Ayşe akşam yemeğini yerken Avustralya'daki kuzeninin sabah kahvaltısı yaptığını öğreniyor. Bunun sebebi nedir?", o: ["Dünya'nın kendi ekseni etrafında dönmesi", "Dünya'nın Güneş etrafında dolanması", "Ay'ın Dünya etrafında dolanması", "Mevsimlerin değişmesi"], e: "Dönme hareketi yüzünden Dünya'nın bir yüzünde gündüz, öbür yüzünde gece yaşanır." }
  ] },
  { s: "fen", t: "f2", qs: [
    { q: "Aşağıdaki kahvaltılıklardan hangisi protein bakımından en zengindir?", o: ["Yumurta", "Reçel", "Bal", "Tereyağı"], e: "Yumurta önemli bir protein kaynağıdır." },
    { q: "Sağlıklı büyümek için hangi alışkanlık doğrudur?", o: ["Düzenli uyumak ve spor yapmak", "Gece geç saatlere kadar ekran başında kalmak", "Öğün atlamak", "Çok tuzlu yiyecekler yemek"], e: "Düzenli uyku ve hareket büyümeyi destekler." },
    { q: "Sigaranın en çok zarar verdiği organlardan biri hangisidir?", o: ["Akciğerler", "Saçlar", "Tırnaklar", "Kulaklar"], e: "Sigara dumanı akciğerlere ciddi zarar verir." }
  ] },
  { s: "fen", t: "f3", qs: [
    { q: "Hangi olayda kuvvet cismin şeklini değiştirmiştir?", o: ["Boş bir plastik şişeyi sıkıp ezmek", "Topa vurup uzağa göndermek", "Bisikleti fren yaparak durdurmak", "Masayı iterek yerini değiştirmek"], e: "Şişe ezilince şekli değişir." },
    { q: "Mıknatısa yaklaştırıldığında hangisi çekilmez?", o: ["Alüminyum folyo", "Demir tozu", "Çelik ataş", "Demir çivi"], e: "Alüminyum bir metal olduğu hâlde mıknatıs tarafından çekilmez." },
    { q: "Bir mıknatısın çekme etkisi en fazla nerededir?", o: ["Kutuplarında", "Tam ortasında", "Her yerinde eşit", "Hiçbir yerinde"], e: "Mıknatısın çekim gücü uç kısımlarında (kutuplarında) en fazladır." }
  ] },
  { s: "fen", t: "f4", qs: [
    { q: "Hangisi katı maddelerin ortak özelliğidir?", o: ["Belirli bir şekilleri vardır.", "Konuldukları kabın şeklini alırlar.", "Bulundukları ortama yayılırlar.", "Akışkandırlar."], e: "Katıların belirli bir şekli ve hacmi vardır." },
    { q: "Çay süzgeci hangi ayırma yöntemine örnektir?", o: ["Süzme", "Buharlaştırma", "Mıknatısla ayırma", "Eritme"], e: "Süzgeç sıvıyı geçirir, çay yapraklarını tutar." },
    { q: "Un ve kepeği birbirinden ayırmak için hangisi kullanılır?", o: ["Elek", "Mıknatıs", "Termometre", "Ocak"], e: "Elek ince unu geçirir, iri kepeği tutar." }
  ] },
  { s: "fen", t: "f5", qs: [
    { q: "Aşağıdakilerden hangisi ses kirliliğinin insan sağlığına etkilerinden biri değildir?", o: ["Saçların uzaması", "Baş ağrısı", "Stres", "İşitme kaybı"], e: "Gürültü saç uzamasına neden olmaz." },
    { q: "Doğru aydınlatma için hangisi yapılmalıdır?", o: ["Işık sadece gereken yere yönlendirilmeli", "Tüm ışıklar gece boyunca açık bırakılmalı", "Işık gökyüzüne doğru tutulmalı", "Her yerde çok parlak lambalar kullanılmalı"], e: "Gereken yeri aydınlatmak ışık kirliliğini önler." },
    { q: "Ses kaynağından uzaklaştıkça sesin şiddeti nasıl değişir?", o: ["Azalır", "Artar", "Değişmez", "Önce artar sonra azalır"], e: "Uzaklaştıkça ses zayıflar." }
  ] },
  { s: "fen", t: "f6", qs: [
    { q: "Meyve ve sebze kabukları gibi organik atıklardan ne elde edilebilir?", o: ["Gübre (kompost)", "Cam şişe", "Plastik oyuncak", "Pil"], e: "Organik atıklar çürüyünce toprağa faydalı gübre olur." },
    { q: "Doğal kaynakları korumak için hangisi yapılmalıdır?", o: ["Alışverişte bez çanta kullanmak", "Her alışverişte yeni poşet almak", "Kâğıdın tek yüzünü kullanıp atmak", "Işıkları açık bırakmak"], e: "Bez çanta tekrar tekrar kullanılır." }
  ] },
  { s: "fen", t: "f7", qs: [
    { q: "Basit bir elektrik devresinde ampul yanmıyor. Bunun sebebi hangisi OLAMAZ?", o: ["Anahtarın kapalı olması", "Pilin bitmiş olması", "Ampulün patlak olması", "Kablonun kopuk olması"], e: "Anahtar kapalıyken devre tamamlanır ve ampul yanar; sorun bu olamaz." },
    { q: "Elektrik enerjisini ısı enerjisine dönüştüren araç hangisidir?", o: ["Ütü", "Vantilatör", "Radyo", "El feneri"], e: "Ütü elektrikle ısınır." }
  ] },
  { s: "fen", topic: { key: "f8", name: "Deney ve Yeni Nesil Fen", emoji: "🧫",
    lesson: [
      { h: "🧫 Deney Nasıl Yapılır?", x: "1️⃣ <b>Soru sor:</b> Bitkiler ışıksız büyür mü?<br>2️⃣ <b>Tahmin et (hipotez):</b> Bence ışıksız büyümez.<br>3️⃣ <b>Deney yap:</b> İki bitkiden birini ışıkta, birini karanlıkta beklet. <b>Diğer her şey aynı</b> olsun (su, toprak, saksı).<br>4️⃣ <b>Gözlemle ve kaydet.</b><br>5️⃣ <b>Sonuç çıkar.</b>", ex: "", tip: "Bir deneyde sadece <b>bir şey değiştirilir</b>; böylece sonucun neden değiştiğini anlarız." }
    ],
    qs: [
      { p: "Ayşe üç bitkiyi aynı toprağa dikiyor.<br>1. bitki: Güneşte, her gün sulanıyor.<br>2. bitki: Karanlıkta, her gün sulanıyor.<br>3. bitki: Güneşte, hiç sulanmıyor.", q: "Ayşe 1. ve 2. bitkileri karşılaştırarak neyi araştırmaktadır?", o: ["Bitkilerin büyümesi için ışığın gerekli olup olmadığını", "Suyun gerekli olup olmadığını", "Toprağın rengini", "Bitkilerin kokusunu"], e: "1. ve 2. bitki arasındaki tek fark ışıktır." },
      { p: "Ayşe üç bitkiyi aynı toprağa dikiyor.<br>1. bitki: Güneşte, her gün sulanıyor.<br>2. bitki: Karanlıkta, her gün sulanıyor.<br>3. bitki: Güneşte, hiç sulanmıyor.", q: "1. ve 3. bitkiler karşılaştırılırsa neyin etkisi anlaşılır?", o: ["Suyun", "Işığın", "Toprağın", "Saksının"], e: "1. ve 3. bitki arasındaki tek fark sulamadır." },
      { p: "<b>Mıknatıslara tutturulan ataş sayısı</b><table class='dt'><tr><th>Mıknatıs</th><th>Ataş</th></tr><tr><td>A</td><td>12</td></tr><tr><td>B</td><td>5</td></tr><tr><td>C</td><td>20</td></tr></table>", q: "Bu deneye göre hangi mıknatıs en güçlüdür?", o: ["C", "A", "B", "Hepsi eşit"], e: "En çok ataşı (20) C mıknatısı tutmuştur." },
      { q: "Zeynep kum ve tuz karışımından tuzu elde etmek istiyor. Hangi sıralama doğrudur?", o: ["Suya koyup karıştırmak → süzmek → suyu buharlaştırmak", "Mıknatısla ayırmak → elemek", "Buharlaştırmak → süzmek → suya koymak", "Elemek → mıknatısla ayırmak"], e: "Tuz suda çözünür, kum çözünmez. Süzünce kum kalır; tuzlu su buharlaşınca tuz kalır." },
      { q: "Bir öğrenci aynı ampulü önce 1 pille, sonra 2 pille yakıyor ve parlaklığı karşılaştırıyor. Bu deneyde değiştirilen şey nedir?", o: ["Pil sayısı", "Ampul türü", "Kablo rengi", "Odanın sıcaklığı"], e: "Ampul aynı kalmış, sadece pil sayısı değişmiştir." }
    ] } },

  // ===================== SOSYAL =====================
  { s: "sos", t: "s1", qs: [
    { q: "Aşağıdakilerden hangisi bir çocuk için sorumluluk değil, haktır?", o: ["Oyun oynamak", "Ödevini yapmak", "Okul kurallarına uymak", "Odasını toplamak"], e: "Oyun oynamak her çocuğun hakkıdır." },
    { q: "Duygularımızı ifade ederken hangisi doğru bir davranıştır?", o: ["Kızgın olduğumuzda nedenini sakin bir dille anlatmak", "Bağırmak", "Eşyaları fırlatmak", "Hiç konuşmamak"], e: "Duygularımızı sakin bir dille anlatmalıyız." }
  ] },
  { s: "sos", t: "s2", qs: [
    { q: "Aile büyüklerimizden dinlediğimiz çocukluk anıları bize ne kazandırır?", o: ["Geçmişi ve kültürümüzü tanımamızı sağlar.", "Matematik problemlerini çözmemizi sağlar.", "Hava durumunu öğretir.", "Hiçbir şey kazandırmaz."], e: "Anılar geçmişle bağ kurmamızı sağlar." },
    { q: "Aşağıdakilerden hangisi millî bayramlarımızdan biri değildir?", o: ["Ramazan Bayramı", "Cumhuriyet Bayramı", "Zafer Bayramı", "Ulusal Egemenlik ve Çocuk Bayramı"], e: "Ramazan Bayramı dinî bir bayramdır." }
  ] },
  { s: "sos", t: "s3", qs: [
    { q: "Sel tehlikesine karşı hangisi yapılmalıdır?", o: ["Dere yataklarına ev yapılmamalı", "Dere kenarında kamp kurulmalı", "Ağaçlar kesilmeli", "Su kanalları çöple doldurulmalı"], e: "Dere yatakları sel suyunun yoludur, oraya yapı yapılmamalıdır." },
    { q: "Ankara'dan bakıldığında İstanbul hangi yöndedir?", o: ["Kuzeybatı", "Güneydoğu", "Doğu", "Güney"], e: "İstanbul, Ankara'nın kuzeybatısındadır." },
    { q: "Haritada ve krokide yönleri göstermek için ne kullanılır?", o: ["Yön oku", "Ölçek", "Renkler", "Başlık"], e: "Yön oku (genelde kuzeyi gösteren ok) yönleri belirtir." }
  ] },
  { s: "sos", t: "s4", qs: [
    { q: "Hangisi bilimsel bir buluşun hayatımızı kolaylaştırmasına örnektir?", o: ["Çamaşır makinesinin elde yıkamanın yerini alması", "Ormanların yanması", "Trafik sıkışıklığı", "Çevre kirliliği"], e: "Çamaşır makinesi zaman ve emek kazandırır." },
    { q: "Teknolojik araçların bilinçsiz ve uzun süre kullanılması hangisine yol açabilir?", o: ["Göz ve duruş bozukluklarına", "Daha çok kitap okumaya", "Daha çok spor yapmaya", "Erken uyumaya"], e: "Uzun süre ekrana bakmak gözlere ve duruşa zarar verir." }
  ] },
  { s: "sos", t: "s5", qs: [
    { q: "Ankara'da en çok yetiştirilen tarım ürünlerinden biri hangisidir?", o: ["Buğday", "Çay", "Fındık", "Muz"], e: "Ankara ve çevresinde buğday tarımı yaygındır." },
    { q: "Bir ürünün üreticiden tüketiciye ulaştırılmasına ne denir?", o: ["Dağıtım", "İsraf", "Tasarruf", "Kira"], e: "Üretim → dağıtım → tüketim." },
    { q: "Hangisinde meslek ile verdiği hizmet doğru eşleştirilmiştir?", o: ["Doktor – sağlık hizmeti", "Öğretmen – ekmek üretimi", "Fırıncı – eğitim", "Çiftçi – ilaç üretimi"], e: "Doktorlar sağlık hizmeti verir." }
  ] },
  { s: "sos", t: "s6", qs: [
    { q: "TBMM hangi şehirdedir?", o: ["Ankara", "İstanbul", "İzmir", "Samsun"], e: "Türkiye Büyük Millet Meclisi başkentimiz Ankara'dadır." },
    { q: "Atatürk'ün babasının adı nedir?", o: ["Ali Rıza Efendi", "Abdullah Efendi", "Ahmet Efendi", "Mehmet Efendi"], e: "Atatürk'ün babası Ali Rıza Efendi'dir." },
    { q: "Aşağıdakilerden hangisi bir vatandaşlık görevidir?", o: ["Vergi vermek", "Tatile gitmek", "Televizyon izlemek", "Alışveriş yapmak"], e: "Vergi vermek her vatandaşın görevidir." }
  ] },
  { s: "sos", t: "s7", qs: [
    { q: "Türkiye'nin batısında hangi deniz bulunur?", o: ["Ege Denizi", "Karadeniz", "Akdeniz", "Hazar Denizi"], e: "Batımızda Ege Denizi vardır." },
    { q: "Aşağıdakilerden hangisi Türkiye'nin güneydoğu komşusudur?", o: ["Irak", "Bulgaristan", "Gürcistan", "Yunanistan"], e: "Irak, güneydoğu komşumuzdur." },
    { q: "Kültürümüzü başka ülkelerden insanlara tanıtmak için ne yapılabilir?", o: ["Geleneksel yemeklerimizi ve el sanatlarımızı tanıtmak", "Kendi kültürümüzü saklamak", "Diğer kültürleri küçümsemek", "Hiçbir şey yapmamak"], e: "Kültürel değerlerimizi tanıtmak ülkeler arasında dostluğu artırır." }
  ] },
  { s: "sos", topic: { key: "s8", name: "Yeni Nesil Sosyal", emoji: "🚀",
    lesson: [{ h: "🚀 Yeni Nesil Sosyal Soruları", x: "Bu sorularda harita, kroki, zaman şeridi veya tablo gibi bir <b>görsel bilgi</b> verilir. Önce görseli dikkatle incele, sonra soruyu oku.", ex: "", tip: "Zaman şeridinde olaylar soldan sağa doğru eskiden yeniye sıralanır." }],
    qs: [
      { p: "<b>Zaman şeridi</b><br>1919: Samsun'a çıkış → 1920: TBMM'nin açılışı → 1922: Büyük Zafer → 1923: Cumhuriyet'in ilanı", q: "Zaman şeridine göre TBMM açıldıktan kaç yıl sonra Cumhuriyet ilan edilmiştir?", o: ["3", "4", "2", "1"], e: "1923 − 1920 = 3 yıl." },
      { p: "<b>Okulun krokisi</b><br>Okulun kapısından girince: Sağda kütüphane, solda kantin var. Düz ilerleyince spor salonuna ulaşılıyor. Kütüphanenin yanında müdür odası bulunuyor.", q: "Kapıdan giren bir öğrenci müdür odasına gitmek için hangi tarafa yönelmelidir?", o: ["Sağa", "Sola", "Geriye", "Spor salonunun içine"], e: "Müdür odası, sağdaki kütüphanenin yanındadır." },
      { p: "<b>Elif'in haftalık bütçesi</b><table class='dt'><tr><th>Harcama</th><th>TL</th></tr><tr><td>Okul servisi</td><td>100</td></tr><tr><td>Kitap</td><td>60</td></tr><tr><td>Oyuncak</td><td>90</td></tr></table>Elif'in haftalık harçlığı 200 TL'dir.", q: "Elif bütçesini dengelemek için hangi harcamasından vazgeçmelidir?", o: ["Oyuncak", "Okul servisi", "Kitap", "Hiçbirinden"], e: "Toplam harcama 250 TL, harçlık 200 TL. İstek olan oyuncaktan vazgeçerse harcaması 160 TL olur." }
    ] } },

  // ===================== İNGİLİZCE =====================
  { s: "ing", t: "e1", qs: [
    { q: "Teacher: \"Stand up, please.\"<br>Öğretmen ne istiyor?", o: ["Ayağa kalkmamızı", "Oturmamızı", "Sessiz olmamızı", "Kapıyı açmamızı"], e: "Stand up = ayağa kalk." },
    { q: "\"Ninety\" hangi sayıdır?", o: ["90", "19", "9", "99"], e: "Ninety = 90, nineteen = 19." },
    { q: "\"Can I borrow your eraser?\" cümlesinin anlamı nedir?", o: ["Silgini ödünç alabilir miyim?", "Kalemini açabilir miyim?", "Dışarı çıkabilir miyim?", "Defterini görebilir miyim?"], e: "Borrow = ödünç almak, eraser = silgi." }
  ] },
  { s: "ing", t: "e2", qs: [
    { q: "\"I'm from Russia. I'm ______.\"", o: ["Russian", "Russia", "Rusish", "Spanish"], e: "Russia → Russian." },
    { q: "\"Spain\" ülkesinden olan birine İngilizcede ne denir?", o: ["Spanish", "Spain", "Spainish", "French"], e: "Spain → Spanish." }
  ] },
  { s: "ing", t: "e3", qs: [
    { q: "\"I can't swim.\" cümlesinin anlamı nedir?", o: ["Yüzemem.", "Yüzebilirim.", "Koşamam.", "Uçabilirim."], e: "Can't = -emez, swim = yüzmek." },
    { q: "\"Brave\" kelimesinin anlamı nedir?", o: ["Cesur", "Zeki", "Hızlı", "Güçlü"], e: "Brave = cesur." }
  ] },
  { s: "ing", t: "e4", qs: [
    { q: "\"Saturday\" hangi gündür?", o: ["Cumartesi", "Pazar", "Cuma", "Salı"], e: "Saturday = Cumartesi, Sunday = Pazar." },
    { q: "\"I get up at 7 o'clock.\" cümlesinin anlamı nedir?", o: ["Saat 7'de kalkarım.", "Saat 7'de yatarım.", "Saat 7'de okula giderim.", "Saat 7'de ödev yaparım."], e: "Get up = kalkmak." },
    { q: "\"Do homework\" ifadesinin anlamı nedir?", o: ["Ödev yapmak", "Ev temizlemek", "Ev ödevi almak", "Kitap okumak"], e: "Homework = ödev." }
  ] },
  { s: "ing", t: "e5", qs: [
    { q: "\"She works in a hospital. She helps sick people.\"<br>Bu kişinin mesleği hangisi olabilir?", o: ["Doctor", "Farmer", "Pilot", "Cook"], e: "Hastanede çalışıp hastalara yardım eden kişi doktordur." },
    { q: "\"It's sunny and hot. I need my ______.\"", o: ["sunglasses", "gloves", "scarf", "boots"], e: "Güneşli ve sıcak havada güneş gözlüğü (sunglasses) kullanırız." },
    { q: "\"I'm hungry.\" cümlesinin anlamı nedir?", o: ["Acıktım.", "Susadım.", "Yoruldum.", "Üşüdüm."], e: "Hungry = aç, thirsty = susamış." }
  ] },
  { s: "ing", topic: { key: "e6", name: "Fun with Science & My Friends", emoji: "🎨",
    lesson: [
      { h: "🎨 Fun with Science (Renkler)", x: "Mix <b>red</b> and <b>yellow</b> → <b>orange</b> (turuncu)<br>Mix <b>blue</b> and <b>yellow</b> → <b>green</b> (yeşil)<br>Mix <b>red</b> and <b>blue</b> → <b>purple</b> (mor)<br>Mix <b>red</b> and <b>white</b> → <b>pink</b> (pembe)", ex: "Mix → karıştır, cut → kes, fold → katla, draw → çiz", tip: "" },
      { h: "👫 My Friends", x: "She has got <b>long</b> hair. → Uzun saçı var.<br>He has got <b>curly</b> hair. → Kıvırcık saçı var.<br>She is <b>tall</b>. → O uzun boylu.<br>He has got <b>blue eyes</b>. → Mavi gözleri var.", ex: "", tip: "" }
    ],
    qs: [
      { q: "\"Mix red and yellow. What color is it?\"", o: ["Orange", "Green", "Purple", "Blue"], e: "Kırmızı + sarı = turuncu (orange)." },
      { q: "\"Mix blue and yellow. What color is it?\"", o: ["Green", "Orange", "Pink", "Brown"], e: "Mavi + sarı = yeşil (green)." },
      { q: "\"She has got curly hair.\" cümlesinin anlamı nedir?", o: ["Onun kıvırcık saçı var.", "Onun uzun saçı var.", "Onun kısa saçı var.", "Onun düz saçı var."], e: "Curly = kıvırcık." },
      { q: "\"Fold the paper.\" ne demektir?", o: ["Kâğıdı katla.", "Kâğıdı kes.", "Kâğıdı boya.", "Kâğıdı at."], e: "Fold = katlamak." }
    ] } },

  // ===================== DİN KÜLTÜRÜ =====================
  { s: "din", t: "d1", qs: [
    { q: "Yemekten sonra \"Elhamdülillah\" demek neyi gösterir?", o: ["Allah'a şükretmeyi", "Acıkmayı", "Sıkılmayı", "Uykusu gelmeyi"], e: "Elhamdülillah, verilen nimetler için şükür ifadesidir." },
    { q: "Hangisi temizlikle ilgili güzel bir davranıştır?", o: ["Yemekten önce ve sonra elleri yıkamak", "Çöpleri yere atmak", "Dişleri fırçalamamak", "Kirli kıyafet giymek"], e: "Temizlik sağlığımızı korur." }
  ] },
  { s: "din", t: "d2", qs: [
    { q: "Dedesi vefat ettikten sonra Hz. Muhammed'e yıllarca bakan amcası kimdir?", o: ["Ebû Talip", "Abdülmuttalip", "Abdullah", "Hamza"], e: "Amcası Ebû Talip ona yıllarca baktı ve onu korudu." },
    { q: "Hz. Muhammed hangi yılda doğmuştur?", o: ["571", "610", "622", "632"], e: "Hz. Muhammed 571 yılında Mekke'de doğdu." }
  ] },
  { s: "din", t: "d3", qs: [
    { q: "Kur'an-ı Kerim'in ilk inen ayetleri hangi emirle başlar?", o: ["Oku!", "Yaz!", "Dinle!", "Koş!"], e: "İlk inen ayetler \"Oku!\" emriyle başlar." },
    { q: "Aşağıdakilerden hangisi kul hakkına girer?", o: ["Arkadaşının kalemini izinsiz alıp geri vermemek", "Arkadaşına yardım etmek", "Ödünç aldığı kitabı geri vermek", "Sırasını beklemek"], e: "Başkasının malını izinsiz almak kul hakkı yemektir." }
  ] },

  // ===================== MANTIK =====================
  { s: "man", t: "l1", qs: [
    { q: "2, 6, 18, 54, ? örüntüsünde ? yerine hangi sayı gelmelidir?", o: ["162", "108", "72", "158"], e: "Her sayı bir öncekinin 3 katıdır: 54 × 3 = 162." },
    { q: "10, 9, 7, 4, ? örüntüsünde ? yerine hangi sayı gelmelidir?", o: ["0", "1", "2", "3"], e: "Sırayla 1, 2, 3, 4 azalıyor: 4 − 4 = 0." },
    { q: "▲■●▲■●▲■● ... örüntüsü böyle devam ederse 20. şekil hangisi olur?", o: ["■", "▲", "●", "◆"], e: "3'lü grup tekrar ediyor. 20 ÷ 3 → kalan 2 → grubun 2. şekli ■." }
  ] },
  { s: "man", t: "l2", qs: [
    { q: "Ayşe, Bora ve Cem'den biri öğretmen, biri doktor, biri pilottur. Ayşe doktor değildir. Bora pilottur. Ayşe'nin mesleği nedir?", o: ["Öğretmen", "Doktor", "Pilot", "Belirlenemez"], e: "Bora pilot. Ayşe doktor olmadığına göre öğretmendir. Cem de doktordur." },
    { q: "Bir saat her gün 2 dakika ileri gidiyor. 1 hafta sonra bu saat kaç dakika ileride olur?", o: ["14", "7", "2", "12"], e: "7 gün × 2 dakika = 14 dakika." },
    { q: "4 kedi 4 fareyi 4 dakikada yakalıyor. 8 kedi 8 fareyi kaç dakikada yakalar?", o: ["4", "8", "16", "2"], e: "Her kedi 1 fareyi 4 dakikada yakalıyor. 8 kedi aynı anda 8 fare yakalar: yine 4 dakika." }
  ] },
  { s: "man", t: "l3", qs: [
    { q: "Dikdörtgen bir masanın bir köşesini düz bir çizgiyle keserseniz masanın kaç köşesi olur?", o: ["5", "4", "3", "6"], e: "Kesilen 1 köşenin yerine 2 yeni köşe oluşur: 4 − 1 + 2 = 5." },
    { q: "Tüm yüzleri kırmızıya boyanmış bir küp 8 eş küçük küpe (2×2×2) kesiliyor. Her küçük küpün kaç yüzü boyalıdır?", o: ["3", "2", "1", "6"], e: "8 küçük küpün hepsi büyük küpün bir köşesindedir; her köşe küpün 3 yüzü dışarıda kalır." }
  ] }
];
