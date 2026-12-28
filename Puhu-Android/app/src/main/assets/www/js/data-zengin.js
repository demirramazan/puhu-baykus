// Zenginleştirilmiş konu anlatımı (yeni şablon). Bütün metinler ve sorular özgündür.
// Alanlar: goals (bu konuda neler öğreneceğim), fig {bölüm no: şekil}, chk {bölüm no: mini kontrol sorusu},
// life (günlük hayatta), oops (sık yapılan hatalar), fact (biliyor muydun), exam (sınavda nasıl sorulur),
// sum (özet kartı), links (bağlantılı konular "ders.konu"). Mini kontrol ve sınav sorularında a = doğru şıkkın sırası.
window.ZENGIN = {
  "mat.m1": {
    goals: ["Altı basamaklı sayıları okuyup yazmayı", "Bir rakamın sayı değeri ile basamak değerini ayırmayı", "Sayıları karşılaştırmayı, sıralamayı ve yuvarlamayı"],
    fig: { 0: "basamak" },
    chk: {
      1: { q: "4 729 sayısında 7 rakamının basamak değeri kaçtır?", o: ["700", "7", "70", "7 000"], a: 0, e: "7 yüzler basamağında: 7 × 100 = 700." },
      3: { q: "Hangisi en büyüktür?", o: ["90 100", "89 999", "9 999", "90 010"], a: 0, e: "Basamak sayısı en çok olanlara bak, sonra soldan karşılaştır: 90 100 > 90 010." },
      4: { q: "348 en yakın onluğa yuvarlanınca kaç olur?", o: ["350", "340", "300", "400"], a: 0, e: "Birler basamağı 8, yani 5 ve üstü: yukarı yuvarlanır → 350." },
      5: { q: "5, 12, 19, 26, … örüntüsünde sıradaki sayı kaçtır?", o: ["33", "32", "31", "34"], a: 0, e: "Kural: her adımda 7 eklenir. 26 + 7 = 33." }
    },
    life: "Bir maçı 52 348 kişi izlediyse haberlerde “yaklaşık 52 bin kişi” denir. Market fiyatları, şehirlerin nüfusu ve yolların uzunluğu hep büyük sayılarla yazılır.",
    oops: [
      ["3 528'de 5'in değeri 5'tir.", "5'in sayı değeri 5, basamak değeri 500'dür."],
      ["“Kırk bin beş” sayısını 4 005 diye yazmak.", "Boş basamaklara 0 yazılır: 40 005."],
      ["Yuvarlarken yuvarlanacak basamağın kendisine bakmak.", "En yakın onluğa yuvarlarken birler basamağına, yüzlüğe yuvarlarken onlar basamağına bakılır."]
    ],
    fact: "Türkiye'nin nüfusu 85 milyonun üzerindedir. Bu sayı tam 8 basamaklıdır! 4. sınıfta 6 basamaklı sayılara kadar çalışırız.",
    exam: { q: "Rakamları birbirinden farklı, 6 basamaklı en küçük doğal sayı kaçtır?", o: ["102 345", "100 000", "123 456", "101 234"], a: 0, e: "En soldaki basamağa 0 yazılamaz, bu yüzden 1 yazılır. Kalan en küçük rakamlar sırayla dizilir: 0, 2, 3, 4, 5 → 102 345. “Rakamları farklı” ifadesine dikkat!" },
    sum: ["Sağdan sola: birler, onlar, yüzler, binler, on binler, yüz binler", "Üç basamak bir bölük yapar: birler bölüğü, binler bölüğü", "Basamak değeri = rakam × bulunduğu basamak", "Karşılaştırırken önce basamak sayısına, sonra soldan rakamlara bak", "Yuvarlamada bakılan rakam 5 ve üstüyse yukarı, değilse aşağı"],
    links: ["mat.m2", "mat.m9"]
  },

  "mat.m5": {
    goals: ["Bir bütünü eş parçalara bölüp kesirle göstermeyi", "Birim, basit, bileşik ve tam sayılı kesirleri tanımayı", "Kesirleri karşılaştırmayı, bir çokluğun kesrini bulmayı ve paydaları eşit kesirlerle işlem yapmayı"],
    fig: { 0: "pizza", 3: "serit" },
    chk: {
      0: { q: "Bir pastayı 6 eş parçaya bölüp 1 parçasını yedin. Yediğin kısım hangi kesirle gösterilir?", o: ["[[1/6]]", "[[6/1]]", "[[5/6]]", "[[1/5]]"], a: 0, e: "Payda: bütün kaç eş parçaya bölündü (6). Pay: kaç parça alındı (1)." },
      2: { q: "Hangisi en büyüktür?", o: ["[[1/3]]", "[[1/5]]", "[[1/8]]", "[[1/10]]"], a: 0, e: "Payları eşit kesirlerde paydası küçük olan büyüktür: bütün daha az parçaya bölündükçe her parça büyür." },
      3: { q: "24 cevizin [[1/4]]'ü kaç cevizdir?", o: ["6", "4", "8", "20"], a: 0, e: "24 ÷ 4 = 6." },
      4: { q: "[[2/7]] + [[3/7]] = ?", o: ["[[5/7]]", "[[5/14]]", "[[6/7]]", "[[1/7]]"], a: 0, e: "Paydalar eşit: yalnızca paylar toplanır, payda aynı kalır." }
    },
    life: "Pizzayı arkadaşlarınla paylaşırken, “yarım saat” ya da “çeyrek saat” derken, tarifte “yarım bardak süt” okurken hep kesir kullanırsın.",
    oops: [
      ["[[1/8]], [[1/3]]'ten büyüktür çünkü 8 büyük.", "Bütün ne kadar çok parçaya bölünürse bir parça o kadar küçülür: [[1/3]] > [[1/8]]."],
      ["[[1/5]] + [[2/5]] = [[3/10]] (paydaları da toplamak).", "Paydalar eşitse yalnızca paylar toplanır: [[3/5]]."],
      ["Eş olmayan parçalara bölünmüş şekli kesirle göstermek.", "Kesirde parçalar eş, yani aynı büyüklükte olmalıdır."]
    ],
    fact: "Saatte “çeyrek” dediğimizde aslında [[1/4]] kesrini söyleriz: 1 saatin dörtte biri 15 dakikadır. “Yarım saat” de [[1/2]] saat, yani 30 dakikadır.",
    exam: { q: "Bir sınıftaki 28 öğrencinin [[3/7]]'si kızdır. Bu sınıfta kaç erkek öğrenci vardır?", o: ["16", "12", "4", "21"], a: 0, e: "28 ÷ 7 = 4 (bir parça). Kızlar 3 parça: 3 × 4 = 12. Erkekler: 28 − 12 = 16. Soru kızları değil erkekleri soruyor; 12'yi işaretleme tuzağına düşme!" },
    sum: ["Payda: bütün kaç eş parçaya bölündü · Pay: kaç parça alındı", "Birim kesrin payı 1'dir", "Paydalar eşitse payı büyük olan büyüktür", "Paylar eşitse paydası küçük olan büyüktür", "Çokluğun kesri: önce paydaya böl, sonra payla çarp", "Paydalar eşitse yalnızca paylar toplanır ya da çıkarılır"],
    links: ["mat.m4", "mat.m6"]
  },

  "tr.t1": {
    goals: ["Bir metnin konusunu ve ana fikrini bulmayı", "Metne uygun başlık seçmeyi", "5N1K sorularıyla metni anlamayı ve metin türlerini ayırt etmeyi"],
    fig: { 3: "5n1k" },
    chk: {
      0: { p: "Arılar çiçekten çiçeğe konarak bal yapar. Bu sırada çiçek tozlarını taşıyarak bitkilerin meyve vermesine de yardım ederler. Arılar olmasaydı birçok meyveyi yiyemezdik.", q: "Bu metnin konusu nedir?", o: ["Arıların doğadaki önemi", "Balın tadı", "Meyve çeşitleri", "Çiçeklerin renkleri"], a: 0, e: "Metin baştan sona arıların yaptığı işleri ve bunların önemini anlatıyor." },
      1: { p: "Küçük karınca bütün yaz kış için yiyecek taşıdı. Ağustos böceği ise yalnızca şarkı söyledi. Kış gelince karıncanın yuvası doluydu, ağustos böceği ise aç kaldı.", q: "Bu metnin ana fikri hangisidir?", o: ["Geleceğe hazırlıklı olmak için çalışmalıyız.", "Şarkı söylemek eğlencelidir.", "Kış mevsimi çok soğuktur.", "Karıncalar küçük hayvanlardır."], a: 0, e: "Ana fikir metnin bize verdiği derstir: bugünden çalışan, yarın rahat eder." },
      4: { p: "Bir varmış bir yokmuş, gökyüzünde konuşan bir ay varmış. Her gece uyumayan çocuklara masal anlatırmış…", q: "Bu metin hangi türe örnektir?", o: ["Masal", "Fabl", "Haber", "Anı"], a: 0, e: "“Bir varmış bir yokmuş” girişi ve konuşan ay gibi olağanüstü olaylar masalın özelliğidir." }
    },
    life: "Bir oyunun kurallarını, ilaç kutusundaki talimatı ya da bir haberi okurken “Ne anlatılıyor? Benden ne isteniyor?” diye düşünmek okuduğunu anlamaktır.",
    oops: [
      ["Konu ile ana fikri karıştırmak.", "Konu “Ne anlatılıyor?”, ana fikir “Bize ne öğretiliyor?” sorusunun cevabıdır."],
      ["Metinde geçen tek bir ayrıntıyı ana fikir sanmak.", "Ana fikir metnin bütününü kapsar, tek bir cümleye takılmaz."],
      ["Soruyu dikkatli okumadan cevap aramak.", "Önce soruyu oku; “değildir, yoktur, ulaşılamaz” gibi olumsuz sözcüklerin altını çiz."]
    ],
    fact: "Okumaya başlamadan önce başlığa ve resimlere bakıp “Bu metin ne anlatıyor olabilir?” diye tahmin etmek, okuduğunu çok daha iyi anlamanı sağlar.",
    exam: { p: "Ece, kütüphaneden aldığı kitabı okurken bir sayfasını yanlışlıkla yırttı. Önce kimse görmeden kitabı geri bırakmayı düşündü. Sonra kütüphaneciye gidip olanı anlattı ve özür diledi. Kütüphaneci onun dürüstlüğüne çok sevindi.", q: "Bu metinden çıkarılabilecek en uygun ana fikir hangisidir?", o: ["Hatalarımızı saklamak yerine dürüstçe söylemeliyiz.", "Kütüphanelerde çok kitap vardır.", "Kitap okumak eğlencelidir.", "Kitapların sayfaları kolay yırtılır."], a: 0, e: "Metin bir olaydan yola çıkarak dürüst olmanın önemini anlatıyor. Diğer seçenekler metnin bütününü kapsamıyor." },
    sum: ["Konu: Metin ne hakkında?", "Ana fikir: Metin bize ne öğretiyor?", "Başlık: Konuyu kısa ve ilgi çekici söyler", "5N1K: Ne? Nerede? Ne zaman? Nasıl? Neden? Kim?", "Hikâye unsurları: olay, kişiler, yer, zaman"],
    links: ["tr.t6", "tr.t8"]
  },

  "fen.f1": {
    goals: ["Dünya'nın katmanlarını (yer kabuğu, manto, çekirdek) tanımayı", "Kayaç, maden ve fosillerin nasıl oluştuğunu açıklamayı", "Dünya'nın dönme ve dolanma hareketleri arasındaki farkı kavramayı"],
    fig: { 0: "katman", 4: "hareket" },
    chk: {
      0: { q: "Dünya'yı bir şeftaliye benzetirsek erimiş kayaçlardan (magma) oluşan manto şeftalinin neresine benzer?", o: ["Meyve (etli) kısmına", "İnce dış kabuğuna", "En içteki çekirdeğine", "Sapına"], a: 0, e: "Kabuk → yer kabuğu, meyve kısmı → manto, çekirdek → çekirdek!" },
      2: { q: "Milyonlarca yıl önce yaşamış canlıların kayaçlar içinde korunmuş iz ve kalıntılarına ne denir?", o: ["Fosil", "Maden", "Magma", "Erozyon"], a: 0, e: "Fosiller geçmişte yaşamış canlılar hakkında bilgi verir; onları inceleyen bilim insanlarına paleontolog denir." },
      4: { q: "Gece ve gündüzün art arda oluşmasının nedeni nedir?", o: ["Dünya'nın kendi ekseni etrafında dönmesi", "Dünya'nın Güneş etrafında dolanması", "Ay'ın Dünya etrafında dolanması", "Güneş'in kendi etrafında dönmesi"], a: 0, e: "Dünya kendi ekseni etrafında batıdan doğuya 24 saatte döner; Güneş'e bakan yüzde gündüz, diğer yüzde gece olur." },
      5: { q: "4 yılda bir Şubat ayının 29 gün çekmesinin (artık yıl) nedeni nedir?", o: ["Her yıl artan 6 saatlerin 4 yılda 1 gün (24 saat) etmesi", "Dünya'nın daha yavaş dönmesi", "Ay'ın 29 günde dolanması", "Mevsimlerin değişmesi"], a: 0, e: "Dünya Güneş etrafında 365 gün 6 saatte dolanır: 4 × 6 saat = 24 saat = 1 gün!" }
    },
    life: "Sabah uyanıp okula giderken, akşam güneş batarken Dünya'nın kendi etrafında döndüğünü yaşarsın. Bir doğum gününden diğerine geçtiğinde ise Dünya Güneş'in etrafında tam bir tur (1 yıl) atmış olur!",
    oops: [
      ["Dünya'nın en sıcak katmanı mantodur.", "Manto çok sıcaktır ama en sıcak ve en içteki katman çekirdektir."],
      ["Gece ve gündüz, Dünya'nın Güneş etrafında dolanmasıyla oluşur.", "Gece-gündüz kendi ekseni etrafında dönme (24 saat), yıl ise Güneş etrafında dolanma (365 gün 6 saat) ile oluşur."],
      ["Her kayaç aynı zamanda bir madendir.", "Ekonomik değeri olan, işimize yarayan özel kayaç ve minerallere maden denir (bor, demir, bakır gibi)."]
    ],
    fact: "Dünya kendi ekseni etrafında Ekvator'da saatte yaklaşık 1.670 km hızla döner; ama her şey (hava, denizler ve biz) onunla birlikte döndüğü için bu hızı hiç hissetmeyiz!",
    exam: { q: "Aşağıdaki eşleştirmelerden hangisi yanlıştır?", o: ["Dolanma hareketi – Gece ve gündüz oluşur", "Dönme hareketi – 24 saatte tamamlanır", "Yer kabuğu – Üzerinde yaşadığımız en dış katmandır", "Fosil – Geçmişteki canlılar hakkında bilgi verir"], a: 0, e: "Gece ve gündüz dönme hareketiyle oluşur; dolanma hareketi 365 gün 6 saatte tamamlanır ve 1 yılı oluşturur." },
    sum: ["Katmanlar (dıştan içe): Yer kabuğu → Manto (magma) → Çekirdek (en sıcak)", "Şeftali benzetmesi: kabuk = yer kabuğu, meyve = manto, çekirdek = çekirdek", "Maden: değerli ve sınırlı kayaç/mineraller (Türkiye bor zengini!)", "Fosil: geçmiş canlıların taşlaşmış kalıntı veya izleri", "Dönme: 24 saat (1 gün) → gece ve gündüz", "Dolanma: 365 gün 6 saat (1 yıl) → 4 yılda bir artık yıl (Şubat 29)"],
    links: ["fen.f3", "fen.f6"]
  },

  "fen.f2": {
    goals: ["Besinlerdeki temel maddeleri (karbonhidrat, yağ, protein, vitamin, mineral, su) tanımayı", "Her besin grubunun vücudumuzdaki görevini açıklamayı", "Dengeli beslenmenin ve bilinçli tüketimin önemini kavramayı"],
    fig: { 3: "besin" },
    chk: {
      0: { q: "Koşu yarışından önce vücuda hızlı enerji sağlamak için hangisi en uygundur?", o: ["Tam buğday ekmeği", "Su", "Tuz", "Vitamin hapı"], a: 0, e: "Ekmek karbonhidrat bakımından zengindir; karbonhidratlar temel enerji kaynağımızdır." },
      2: { q: "Büyüme çağındaki çocukların gelişmesi ve vücudun onarılması için en çok hangisine ihtiyaç vardır?", o: ["Proteinler", "Yağlar", "Su", "Mineraller"], a: 0, e: "Proteinler büyüme ve gelişmeyi sağlar, vücudun onarılmasına yardım eder." },
      3: { q: "Kemik ve diş sağlığı için önemli olan kalsiyum en çok hangisinde bulunur?", o: ["Süt ve peynir", "Şeker", "Patates kızartması", "Gazlı içecek"], a: 0, e: "Süt ve süt ürünleri kalsiyum bakımından zengindir." },
      5: { q: "Hangisi dengeli beslenmeye uygun bir davranıştır?", o: ["Öğünlerde farklı besin gruplarından yemek", "Yalnızca sevdiğimiz yiyecekleri yemek", "Kahvaltıyı atlamak", "Bol şekerli içecekler içmek"], a: 0, e: "Dengeli beslenme, her besin grubundan yeterli miktarda yemektir." }
    },
    life: "Kahvaltıda peynir (protein ve mineral), ekmek (karbonhidrat), domates ve salatalık (vitamin), zeytin (yağ) yediğinde farkında olmadan dengeli beslenmiş olursun!",
    oops: [
      ["Yağ tamamen zararlıdır.", "Yağ enerji verir ve vücudu soğuktan korur; zararlı olan fazlasıdır."],
      ["Vitaminler vücuda enerji verir.", "Vitaminler enerji vermez; hastalıklara karşı direnç kazandırır. Enerjiyi karbonhidrat ve yağlar verir."],
      ["Susamadıkça su içmeye gerek yoktur.", "Vücudumuzun büyük kısmı sudur; gün boyunca düzenli su içmeliyiz."]
    ],
    fact: "Vücudumuzun yaklaşık üçte ikisi sudur. İnsan yemek yemeden haftalarca yaşayabilir ama susuz ancak birkaç gün dayanabilir.",
    exam: { q: "Aşağıdaki besin–görev eşleştirmelerinden hangisi yanlıştır?", o: ["Vitamin – Vücuda enerji verir", "Protein – Büyümeyi sağlar", "Karbonhidrat – Enerji verir", "Kalsiyum – Kemikleri güçlendirir"], a: 0, e: "Vitaminler enerji vermez; hastalıklara karşı direnç kazandırır. Sınavlarda “hangisi yanlıştır” sorularında soru kökünün altını çizmeyi unutma!" },
    sum: ["Karbonhidrat: temel enerji (ekmek, pirinç, patates)", "Yağ: enerji ve ısı (tereyağı, zeytinyağı, ceviz)", "Protein: büyüme ve onarım (et, yumurta, süt, mercimek)", "Vitamin: hastalıklara direnç (meyve, sebze)", "Mineral: kemik ve diş sağlığı (süt, peynir)", "Su: vücudumuzun yaklaşık üçte ikisi", "Dengeli beslenme: her gruptan yeterli miktarda"],
    links: ["fen.f6"]
  },

  "sos.s10": {
    goals: ["Dağ, ova, plato ve vadiyi birbirinden ayırmayı", "Bir yerin neden kalabalık ya da tenha olduğunu", "Hava olaylarını gözlemleyip resimli grafikle göstermeyi"],
    chk: {
      0: { q: "Hangisi yüksekte kalan bir düzlüktür?", o: ["Plato", "Ova", "Vadi", "Dağ"], a: 0, e: "Plato yüksekte, ova alçakta kalan düzlüktür." },
      1: { q: "Fiziki haritada kahverengi görünen bir yer için ne söylenir?", o: ["Yüksektir", "Alçaktır", "Kalabalıktır", "Çöldür"], a: 0, e: "Kahverengi yüksek yerleri gösterir. Fiziki haritadaki renkler nüfusu anlatmaz." },
      3: { q: "Hangisi bir yerin nüfusunu artırır?", o: ["Yeni iş yerlerinin açılması", "Yolların sık sık kapanması", "Toprakların verimsizleşmesi", "Halkın başka yere göç etmesi"], a: 0, e: "İş imkânı olan yerler göç alır ve nüfusu artar." },
      5: { q: "Buz taneleri hâlinde yağan yağış hangisidir?", o: ["Dolu", "Kar", "Sis", "Yağmur"], a: 0, e: "Dolu buz taneleri, kar ise yumuşak kristaller hâlinde yağar." },
      6: { q: "Her simge 4 günü gösteriyorsa ☁️☁️☁️ kaç gündür?", o: ["12", "3", "7", "4"], a: 0, e: "3 simge × 4 gün = 12 gün. 7 bulan, çarpmak yerine toplamıştır." }
    },
    life: "Yolculukta pencereden bak: Düzlükte misin, dağları mı aşıyorsun? Tünel ve köprüler çoğaldıysa arazi engebelidir. Sabah hava durumuna bakıp giyinmek de bu konunun günlük hayattaki hâlidir.",
    oops: [
      ["Fiziki haritadaki yeşili orman sanmak.", "Yeşil, alçak yerleri gösterir. Renkler yüksekliği anlatır."],
      ["Her düzlüğe ova demek.", "Alçaktaki düzlük ova, akarsuların derin yardığı yüksekteki düzlük platodur."],
      ["Resimli grafikte yalnızca simgeleri saymak.", "Simge sayısı, bir simgenin gösterdiği gün sayısıyla çarpılır."]
    ],
    fact: "Ağrı Dağı 5 137 metredir ve ülkemizin en yüksek dağıdır. Zirvesindeki kar ve buz yazın bile erimez.",
    exam: { q: "“Köyümüz yüksek bir düzlüktedir. Irmak, köyün çok aşağısında derin bir yarıktan akar.” Bu köy nerede kurulmuştur?", o: ["Platoda", "Ovada", "Vadide", "Dağın zirvesinde"], a: 0, e: "Yüksekte kalan ve akarsuyla derince yarılan düzlük platodur. Köy vadide olsaydı ırmak hemen yanından akardı." },
    sum: ["Dağ: yüksek ve eğimli", "Ova: alçakta geniş düzlük", "Plato: yüksekte düzlük", "Vadi: akarsuyun açtığı çukurluk", "Yeşil alçak, kahverengi yüksek yer", "Nüfus: bir yerde yaşayan insan sayısı", "Gün sayısı = simge sayısı × simgenin değeri"],
    links: ["sos.s3", "mat.m9"]
  },

  "sos.s9": {
    goals: ["Millî Mücadele'nin neden ve nasıl başladığını", "TBMM'nin açılışını, cepheleri ve kazanılan zaferleri", "Cumhuriyetin ilanını ve getirdiği yenilikleri"],
    fig: { 3: "zaman" },
    chk: {
      1: { q: "TBMM hangi tarihte açılmıştır?", o: ["23 Nisan 1920", "19 Mayıs 1919", "29 Ekim 1923", "30 Ağustos 1922"], a: 0, e: "TBMM 23 Nisan 1920'de Ankara'da açıldı." },
      3: { q: "Büyük Taarruz ile kazanılan zafer her yıl hangi bayramla kutlanır?", o: ["30 Ağustos Zafer Bayramı", "23 Nisan Ulusal Egemenlik ve Çocuk Bayramı", "19 Mayıs Gençlik ve Spor Bayramı", "29 Ekim Cumhuriyet Bayramı"], a: 0, e: "Büyük Zafer 30 Ağustos 1922'de kazanıldı." },
      5: { q: "Cumhuriyet hangi tarihte ilan edilmiştir?", o: ["29 Ekim 1923", "23 Nisan 1920", "13 Ekim 1923", "30 Ağustos 1922"], a: 0, e: "Cumhuriyet 29 Ekim 1923'te ilan edildi." },
      6: { q: "İstiklal Marşı'mızın şairi kimdir?", o: ["Mehmet Âkif Ersoy", "Ziya Gökalp", "Yunus Emre", "Namık Kemal"], a: 0, e: "İstiklal Marşı, Mehmet Âkif Ersoy'un şiiridir; 12 Mart 1921'de kabul edildi." }
    },
    life: "Her yıl 23 Nisan, 19 Mayıs, 30 Ağustos ve 29 Ekim'de kutladığımız bayramlar Millî Mücadele'nin önemli günlerini hatırlatır. Okulda İstiklal Marşı'nı söylerken de bu mücadeleyi anarız.",
    oops: [
      ["23 Nisan'ı Cumhuriyetin ilanı sanmak.", "23 Nisan 1920'de TBMM açıldı; Cumhuriyet 29 Ekim 1923'te ilan edildi."],
      ["Ankara'nın 29 Ekim'de başkent olduğunu sanmak.", "Ankara 13 Ekim 1923'te başkent oldu; Cumhuriyet iki hafta sonra ilan edildi."],
      ["Millî Mücadele'yi yalnızca askerlerin kazandığını düşünmek.", "Kadın, çocuk, yaşlı; bütün millet görev aldı."]
    ],
    fact: "TBMM'nin açıldığı 23 Nisan, dünyada çocuklara armağan edilmiş ilk bayramdır. Bu yüzden adı Ulusal Egemenlik ve Çocuk Bayramı'dır.",
    exam: { q: "Aşağıdaki olaylardan hangisi diğerlerinden önce gerçekleşmiştir?", o: ["Mustafa Kemal'in Samsun'a çıkması", "TBMM'nin açılması", "Cumhuriyetin ilanı", "Büyük Zafer"], a: 0, e: "Sıralama: Samsun'a çıkış (19 Mayıs 1919) → TBMM (23 Nisan 1920) → Büyük Zafer (30 Ağustos 1922) → Cumhuriyet (29 Ekim 1923). Tarih sıralama soruları sınavlarda çok çıkar; zaman şeridini hatırla!" },
    sum: ["19 Mayıs 1919: Millî Mücadele başladı (Samsun)", "23 Nisan 1920: TBMM açıldı", "12 Mart 1921: İstiklal Marşı kabul edildi", "30 Ağustos 1922: Büyük Zafer", "13 Ekim 1923: Ankara başkent oldu", "29 Ekim 1923: Cumhuriyet ilan edildi"],
    links: ["sos.s2", "sos.s6"]
  },

  "fen.f3": {
    goals: ["İtme ve çekme kuvvetinin cisimler üzerindeki 5 etkisini tanımayı", "Mıknatısın çektiği ve çekmediği maddeleri ayırt etmeyi", "Aynı kutupların birbirini ittiğini, zıt kutupların çektiğini kavramayı"],
    fig: { 2: "miknatis" },
    chk: {
      1: { q: "Oyun hamuruna bastırıp şeklini değiştirmek kuvvetin hangi etkisidir?", o: ["Şekil değiştirme", "Durdurma", "Hızlandırma", "Yön değiştirme"], a: 0, e: "Kuvvet esnek ya da yumuşak cisimlerin şeklini değiştirebilir." },
      2: { q: "İki mıknatısın N ve S kutupları yaklaştırılırsa ne olur?", o: ["Birbirlerini çekerler", "Birbirlerini iterler", "Hiçbir şey olmaz", "Kutupları kaybolur"], a: 0, e: "Zıt kutuplar (N–S) birbirini çeker, aynı kutuplar (N–N, S–S) birbirini iter." }
    },
    life: "Buzdolabı kapağının sıkıca kapanması, pusulanın kuzeyi göstermesi ve hurdalıklarda demirlerin ayrılması hep mıknatıs sayesinde olur.",
    oops: [
      ["Mıknatıs bütün metalleri çeker.", "Mıknatıs demir, nikel ve kobaltı çeker; bakır, alüminyum ve altını çekmez!"],
      ["Mıknatıs ikiye kırılırsa tek kutuplu olur.", "Kırılan her parça yeniden hem N hem S kutuplu küçük bir mıknatıs olur."]
    ],
    fact: "Dünya'nın kendisi de dev bir mıknatıs gibidir! Pusulanın ibresi bu yüzden hep kuzey-güney doğrultusunu gösterir.",
    exam: { q: "Aşağıdakilerden hangisi mıknatıs tarafından çekilmez?", o: ["Alüminyum folyo", "Demir çivi", "Toplu iğne", "Çelik ataş"], a: 0, e: "Alüminyum bir metal olmasına rağmen mıknatıs tarafından çekilmez." },
    sum: ["Kuvvet = itme veya çekme", "5 etki: hareket ettirme, durdurma, hızlandırma/yavaşlatma, yön değiştirme, şekil değiştirme", "Mıknatıs: demir, nikel, kobaltı çeker", "Aynı kutup iter · Zıt kutup çeker"],
    links: ["fen.f4", "fen.f7"]
  },

  "fen.f4": {
    goals: ["Katı, sıvı ve gaz hâllerinin özelliklerini ayırt etmeyi", "Kütle (terazi) ve hacim (dereceli kap) ölçmeyi", "Karışımları ayırma yöntemlerini (mıknatıs, eleme, süzme, buharlaştırma) seçmeyi"],
    fig: { 1: "madde" },
    chk: {
      1: { q: "Konulduğu kabın şeklini alan ama belirli bir hacmi olan madde hâli hangisidir?", o: ["Sıvı", "Katı", "Gaz", "Kayaç"], a: 0, e: "Sıvılar akışkandır, konulduğu kabın şeklini alır." },
      3: { q: "Tuzlu sudan tuzu geri elde etmek için hangi yöntem kullanılır?", o: ["Buharlaştırma", "Eleme", "Süzme", "Mıknatısla ayırma"], a: 0, e: "Tuz suda çözünür; su buharlaşınca tuz kapta kalır." }
    },
    life: "Çay demlerken süzgeçle yaprakları ayırmak (süzme), makarnayı süzmek, unu elemek (eleme) günlük hayattaki karışım ayırma yöntemleridir.",
    oops: [
      ["Tuzlu suyu süzgeçle ayırabiliriz.", "Tuz suda çözündüğü için süzgeçten geçer; yalnızca buharlaştırmayla ayrılır."],
      ["Küçük taneli katılar (tuz, kum, pirinç) sıvıdır.", "Konuldukları kabın şeklini alsalar da her bir taneciğin şekli sabittir; yani katıdırlar!"]
    ],
    fact: "Su doğada aynı anda hem katı (buz), hem sıvı (deniz), hem gaz (su buharı) hâlinde bulunabilen çok özel bir maddedir.",
    exam: { q: "Demir tozu + kum + su karışımından demir tozunu ayırmak için önce hangi yöntem kullanılır?", o: ["Mıknatısla ayırma", "Eleme", "Buharlaştırma", "Karıştırma"], a: 0, e: "Mıknatıs demir tozlarını hemen çeker." },
    sum: ["Katı: şekli ve hacmi belli", "Sıvı: kabın şeklini alır, hacmi belli", "Gaz: ortama yayılır", "Kütle → terazi (g, kg) · Hacim → dereceli kap (mL, L)", "Ayırma: mıknatıs, eleme, süzme, buharlaştırma"],
    links: ["fen.f3", "fen.f6"]
  },

  "fen.f5": {
    goals: ["Doğal ve yapay ışık kaynaklarını ayırmayı", "Işık ve ses kirliliğinin zararlarını ve çözümlerini bilmeyi", "Sesin titreşimle oluştuğunu kavramayı"],
    fig: { 0: "isik" },
    chk: {
      0: { q: "Aşağıdakilerden hangisi ışık kaynağı DEĞİLDİR?", o: ["Ay", "Güneş", "Ateş böceği", "LED ampul"], a: 0, e: "Ay kendi ışığını üretmez, Güneş'ten aldığı ışığı yansıtır." },
      2: { q: "Aşağıdakilerden hangisi ışık kirliliğinin bir sonucudur?", o: ["Gece yıldızları görememek", "Havanın soğuması", "Ağaçların büyümesi", "Sesin azalması"], a: 0, e: "Gereksiz ve yanlış yönlendirilmiş ışıklar gökyüzünü aydınlatır, yıldızları gizler." }
    },
    life: "Sokak lambalarının üstüne şapka takılarak ışığın sadece yere verilmesi hem gökyüzünü korur hem elektrik tasarrufu sağlar.",
    oops: [
      ["Ay doğal bir ışık kaynağıdır.", "Ay ışık kaynağı değildir! Güneş'in ışığını yansıtır."],
      ["Ne kadar çok ışık olursa o kadar iyi görürüz.", "Gereğinden fazla ve göze vuran ışık gözü yorar ve ışık kirliliği yapar."]
    ],
    fact: "Göçmen kuşlar ve yumurtadan yeni çıkan deniz kaplumbağaları (caretta caretta) gece yönlerini ay ışığıyla bulur; kıyıdaki parlak ışıklar yollarını şaşırtır.",
    exam: { q: "Aşağıdakilerden hangisi hem enerji tasarrufu sağlar hem de ışık kirliliğini azaltır?", o: ["Işığı yere yönlendiren LED armatür kullanmak", "Gündüz de lambaları yakmak", "Gökyüzüne projektör tutmak", "Eski tip akkor ampul kullanmak"], a: 0, e: "LED ampuller az enerji harcar ve ışığın yere yönlenmesi kirliliği önler." },
    sum: ["Doğal ışık: Güneş, yıldızlar, ateş böceği, şimşek", "Yapay ışık: ampul, LED, mum, el feneri", "Ay ışık kaynağı değildir!", "Ses titreşimle oluşur · Gürültü ses kirliliği yapar"],
    links: ["fen.f6", "fen.f7"]
  },

  "fen.f6": {
    goals: ["Bilinçli tüketici davranışlarını (TSE, SKT, fiş) uygulamayı", "Geri dönüştürülebilen atıkları ve atık pilleri doğru ayırmayı", "Su ve elektrik tasarrufu alışkanlığı kazanmayı"],
    fig: { 1: "geridonusum" },
    chk: {
      1: { q: "Biten piller nereye atılmalıdır?", o: ["Atık pil toplama kutusuna", "Mutfak çöpüne", "Kâğıt kutusuna", "Toprağa"], a: 0, e: "Atık piller ağır metaller içerir, toprağı ve suyu zehirler." }
    },
    life: "Diş fırçalarken musluğu kapattığında tek seferde yaklaşık 10–15 litre suyu kurtarmış olursun!",
    oops: [
      ["Meyve ve sebze kabukları geri dönüşüm kutusuna atılır.", "Yiyecek artıkları organik atıktır; geri dönüşüm kutusuna kâğıt, cam, plastik ve metal atılır."]
    ],
    fact: "1 ton atık kâğıdın geri dönüştürülmesi tam 17 yetişkin ağacın kesilmesini önler!",
    exam: { q: "Bilinçli bir tüketici alışverişte aşağıdakilerden hangisine dikkat ETMEZ?", o: ["Reklamının çok renkli olmasına", "Son kullanma tarihine", "TSE damgasına", "Fiş veya fatura almaya"], a: 0, e: "Bilinçli tüketici reklama göre değil ihtiyaca, kaliteye ve son kullanma tarihine göre alışveriş yapar." },
    sum: ["Bilinçli tüketici: ihtiyaç kadar alır, SKT ve TSE'ye bakar, fiş ister", "Geri dönüşüm: kâğıt, cam, plastik, metal", "Atık piller → atık pil kutusuna!", "Su ve elektriği tasarruflu kullan"],
    links: ["fen.f5", "fen.f2"]
  },

  "fen.f7": {
    goals: ["Basit elektrik devresinin 4 elemanını (pil, ampul, anahtar, kablo) tanımayı", "Anahtar açık/kapalı olduğunda ampulün neden yanıp söndüğünü kavramayı", "Elektriği güvenli kullanma kurallarını uygulamayı"],
    fig: { 0: "devre" },
    chk: {
      0: { q: "Basit bir elektrik devresinde ampulün yanması için anahtar nasıl olmalıdır?", o: ["Kapalı (devre tamamlanmış)", "Açık", "Kablodan kopuk", "Pilsiz"], a: 0, e: "Anahtar kapalı olunca elektrik yolu kesintisiz tamamlanır ve ampul yanar." }
    },
    life: "Odanın duvarındaki ışık düğmesine bastığında aslında gizli bir anahtarı kapatıp elektrik devresini tamamlamış olursun!",
    oops: [
      ["Anahtar 'açık' olunca ampul yanar.", "Dikkat! Günlük dilde 'ışığı aç' desek de fen bilimlerinde anahtar KAPALI olunca devre tamamlanır ve ampul yanar; anahtar AÇIK olunca devre kesilir ve ampul söner!"]
    ],
    fact: "Evdeki prizlerdeki elektrik (220 Volt) çok tehlikelidir; bu yüzden okul ve ev deneyleri her zaman küçük pillerle (1,5 Volt) yapılır.",
    exam: { q: "Pil, kablo, ampul ve kapalı bir anahtardan oluşan devrede ampul yanmıyorsa sebebi hangisi OLABİLİR?", o: ["Pilin bitmiş olması veya ampulün patlak olması", "Anahtarın kapalı olması", "Kablonun sağlam olması", "Pilin (+) ve (−) kutuplarının doğru bağlanması"], a: 0, e: "Enerji kaynağı (pil) bitmişse veya ampul arızalıysa devre çalışmaz." },
    sum: ["Pil: enerji kaynağı (+ ve −)", "Ampul: elektriği ışığa çevirir", "Anahtar: devreyi açar/kapatır", "Kapalı anahtar = YANAR · Açık anahtar = SÖNER", "Islak elle prize dokunma, deneyleri pille yap"],
    links: ["fen.f5", "fen.f3"]
  },

  "mat.m2": {
    goals: ["Dört basamaklı sayılarla eldeli toplama ve onluk bozarak çıkarma yapmayı", "Zihinden toplama/çıkarma ve tahmin stratejilerini kullanmayı"],
    fig: { 0: "toplama" },
    chk: {
      0: { q: "3 468 + 1 542 işleminin sonucu kaçtır?", o: ["5 010", "4 910", "5 000", "4 900"], a: 0, e: "Birlerden başlayıp eldeleri ekleyelim: 8+2=10 (elde 1), 6+4+1=11 (elde 1), 4+5+1=10 (elde 1), 3+1+1=5 → 5 010." }
    },
    life: "Alışverişte toplam tutarı ve para üstünü hesaplarken her gün toplama ve çıkarma yaparız.",
    oops: [
      ["Elde kalan 1'i yan basamağa eklemeyi unutmak.", "Her basamakta toplam 10 veya büyükse onlar basamağını hemen sol sütunun tepesine küçükçe yaz!"]
    ],
    fact: "Çıkarma işleminin doğruluğunu kontrol etmek için çıkan ile farkı toplayabilirsin: sonuç eksileni vermelidir!",
    exam: { q: "Bir eksilen 4 000, çıkan 1 275 ise fark kaçtır?", o: ["2 725", "2 825", "3 725", "2 735"], a: 0, e: "Kontrol: 2 725 + 1 275 = 4 000 ✓" },
    sum: ["Aynı basamakları alt alta hizala", "İşleme hep birler basamağından başla", "Çıkarma kontrolü: Çıkan + Fark = Eksilen"],
    links: ["mat.m1", "mat.m3"]
  },

  "mat.m3": {
    goals: ["Üç basamaklı sayıları iki basamaklı sayılarla çarpmayı", "10, 100 ve 1000 ile kısa yoldan zihinden çarpmayı"],
    fig: { 0: "carpma" },
    chk: {
      0: { q: "37 × 100 işleminin kısa yoldan sonucu kaçtır?", o: ["3 700", "370", "37 000", "3 070"], a: 0, e: "100 ile çarparken sayının sağına 2 sıfır eklenir: 3 700." }
    },
    life: "Her kutuda 24 kalem varsa 10 kutuda kaç kalem olduğunu uzun uzun toplamak yerine 24 × 10 = 240 diye saniyede bulursun.",
    oops: [
      ["İki basamaklı çarpmada ikinci satırı bir basamak sola kaydırmayı unutmak.", "Onlar basamağıyla çarparken sonuç onlar basamağının altına yazılır!"]
    ],
    fact: "Çarpma işleminde sayıların yeri değişse de sonuç değişmez: 7 × 8 = 8 × 7 = 56.",
    exam: { q: "Bir okulda 18 sınıf ve her sınıfta 25 öğrenci vardır. Okulda toplam kaç öğrenci vardır?", o: ["450", "400", "425", "475"], a: 0, e: "18 × 25 = 450 (Kısa yol: 25 × 4 = 100, 18 × 25 = 9 × 50 = 450)." },
    sum: ["Çarpma = kısa yoldan tekrarlı toplama", "× 10 → 1 sıfır · × 100 → 2 sıfır · × 1000 → 3 sıfır", "Çarpanların yeri değişse de çarpım değişmez"],
    links: ["mat.m2", "mat.m4"]
  },

  "mat.m4": {
    goals: ["Kalanlı ve kalansız bölme işlemi yapmayı", "Kalan < Bölen kuralını ve bölme sağlamasını kullanmayı"],
    fig: { 0: "bolme" },
    chk: {
      0: { q: "Bölenin 6 olduğu bir bölme işleminde kalan EN FAZLA kaç olabilir?", o: ["5", "6", "7", "4"], a: 0, e: "Kalan her zaman bölenden küçük olmalıdır: 6'dan küçük en büyük sayı 5'tir." }
    },
    life: "30 çileği 4 arkadaşa eşit paylaştırırken herkes 7 çilek alır, 2 çilek artar (kalan 2).",
    oops: [
      ["Kalanı bölenden büyük veya eşit bırakmak.", "Kalan bölenden büyükse bölme bitmemiştir; bir kez daha böl!"]
    ],
    fact: "Bölme işleminin sağlamasını çarpma ve toplama ile yapabilirsin: (Bölen × Bölüm) + Kalan = Bölünen.",
    exam: { q: "Bir bölme işleminde bölen 7, bölüm 14 ve kalan 3 ise bölünen kaçtır?", o: ["101", "98", "95", "104"], a: 0, e: "7 × 14 = 98 · 98 + 3 = 101." },
    sum: ["Bölünen = (Bölen × Bölüm) + Kalan", "Kalan her zaman bölenden küçüktür", "10, 100, 1000'e bölerken sondan sıfır silinir"],
    links: ["mat.m3", "mat.m5"]
  },

  "mat.m6": {
    goals: ["Saat, dakika, saniye ile yıl, ay, hafta, gün dönüşümlerini yapmayı", "Zaman problemlerini çözmeyi"],
    fig: { 0: "saat" },
    chk: {
      0: { q: "2 saat 15 dakika toplam kaç dakikadır?", o: ["135 dakika", "125 dakika", "75 dakika", "115 dakika"], a: 0, e: "2 saat = 2 × 60 = 120 dk · 120 + 15 = 135 dk." }
    },
    life: "Film 14.20'de başlayıp 1 saat 45 dakika sürüyorsa kaçta biteceğini zaman toplama ile bulursun (16.05).",
    oops: [
      ["1 saati 100 dakika sanmak.", "Saat sisteminde 1 saat = 60 dakikadır; 60 dakikayı geçince 1 saat eklenir!"]
    ],
    fact: "Bir yılda 365 gün (artık yılda 366 gün), 12 ay ve 52 hafta vardır.",
    exam: { q: "Saat 09.40'ta derse başlayan Zeynep 50 dakika çalışırsa saat kaçta bitirir?", o: ["10.30", "10.20", "09.90", "10.40"], a: 0, e: "40 + 50 = 90 dk = 1 saat 30 dk → 09.00 + 1 saat 30 dk = 10.30." },
    sum: ["1 saat = 60 dk · 1 dk = 60 sn", "1 gün = 24 saat · 1 hafta = 7 gün · 1 yıl = 12 ay = 52 hafta", "Öğleden sonra saatler +12 eklenerek okunur"],
    links: ["fen.f1", "mat.m2"]
  },

  "mat.m7": {
    goals: ["Dar, dik, geniş ve doğru açıları tanıyıp ölçmeyi", "Kare, dikdörtgen ve üçgenlerin kenar-açı özelliklerini bilmeyi"],
    fig: { 0: "aci" },
    chk: {
      0: { q: "Ölçüsü 115° olan bir açı hangi açı çeşididir?", o: ["Geniş açı", "Dar açı", "Dik açı", "Doğru açı"], a: 0, e: "90° ile 180° arasındaki açılar geniş açıdır." }
    },
    life: "Kapıyı az araladığında dar açı, tam köşe yaptığında dik açı, sonuna kadar açtığında geniş açı oluşur!",
    oops: [
      ["90°'yi geniş açı sanmak.", "Tam 90° dik açıdır; 91° ve üstü (179°'ye kadar) geniş açıdır."]
    ],
    fact: "Kare ve dikdörtgenin bütün köşeleri 90° (dik açı) olduğu için 4 açısının toplamı 360° eder.",
    exam: { q: "En büyük dar açı ile en küçük geniş açının farkı kaç derecedir?", o: ["2°", "1°", "90°", "10°"], a: 0, e: "En büyük tam sayı dar açı 89°, en küçük geniş açı 91°'dir. 91 − 89 = 2°." },
    sum: ["Dar açı: 1°–89° · Dik açı: 90°", "Geniş açı: 91°–179° · Doğru açı: 180°", "Kare: 4 kenarı eşit · Dikdörtgen: karşılıklı kenarları eşit"],
    links: ["mat.m8", "man.l3"]
  },

  "tr.t2": {
    goals: ["Eş anlamlı, zıt anlamlı ve eş sesli (sesteş) kelimeleri ayırt etmeyi", "Cümledeki anlama göre doğru kelimeyi seçmeyi"],
    fig: { 0: "anlam" },
    chk: {
      0: { q: "Aşağıdaki kelime çiftlerinden hangisi EŞ ANLAMLIDIR?", o: ["konuk – misafir", "sıcak – soğuk", "gelmek – gelmemek", "gül – gül"], a: 0, e: "Konuk ve misafir yazılışları farklı ama anlamları aynı kelimelerdir." }
    },
    life: "Kompozisyon yazarken aynı kelimeyi tekrar etmek yerine eş anlamlısını (örneğin 'öğrenci' yerine 'talebe' veya 'yurt' yerine 'vatan') kullanmak yazını güzelleştirir.",
    oops: [
      ["Bir kelimenin olumsuzunu zıt anlamlısı sanmak ('gelmek – gelmemek').", "Olumsuzluk (-ma/-me) zıt anlam değildir! 'Gelmek' fiilinin zıttı 'gitmek'tir."]
    ],
    fact: "'Yüz' kelimesi tam 3 farklı anlamda kullanılabilen meşhur bir eş seslidir: sayı (100), insan yüzü ve suda yüzmek!",
    exam: { q: "“Yaz mevsiminde bahçedeki gülü suladım.” cümlesinde hangi kelimeler eş seslidir?", o: ["Yaz ve gül", "Mevsim ve bahçe", "Suladım ve bahçe", "Sadece mevsim"], a: 0, e: "Yaz (mevsim / yazmak) ve gül (çiçek / gülmek) eş seslidir." },
    sum: ["Eş anlamlı: yazılış farklı, anlam aynı (al = kırmızı)", "Zıt anlamlı: anlamca ters (uzun ↔ kısa)", "Eş sesli: yazılış aynı, anlam farklı (çay, kaz, yüz)", "Olumsuzluk zıt anlam değildir!"],
    links: ["tr.t1", "tr.t6"]
  },

  "tr.t3": {
    goals: ["Nokta, virgül, soru işareti, ünlem, kesme işareti ve iki noktayı doğru yerde kullanmayı"],
    fig: { 0: "nokta" },
    chk: {
      0: { q: "“Eyvah, kalemimi evde unuttum( )” cümlesinin sonuna hangi işaret gelmelidir?", o: ["Ünlem (!)", "Soru işareti (?)", "Virgül (,)", "İki nokta (:)"], a: 0, e: "Telaş ve şaşırma bildiren cümlelerin sonuna ünlem (!) konur." }
    },
    life: "Mesajlaşırken tek bir virgül anlamı değiştirebilir: “Elif, öğretmen geldi.” cümlesinde Elif'e haber veriyoruz; “Elif öğretmen geldi.” cümlesinde ise gelen kişi, adı Elif olan öğretmendir!",
    oops: [
      ["Özel isimlere gelen yapım eklerini kesme işaretiyle ayırmak (Türk'çe ❌).", "Yapım ekleri kesme işaretiyle AYRILMAZ: Türkçe, İzmirli, Ankaralı ✅."]
    ],
    fact: "Tarih yazarken gün, ay ve yıl arasına nokta konur (29.10.1923); saat ve dakika arasına da tek nokta konur (14.30)!",
    exam: { q: "Aşağıdakilerin hangisinde kesme işareti (') YANLIŞ kullanılmıştır?", o: ["İzmir'li arkadaşım geldi.", "Ankara'ya yarın gideceğiz.", "Atatürk'ün sözünü okuduk.", "Türkiye'nin başkenti Ankara'dır."], a: 0, e: "'-li' yapım ekidir, özel isimden kesme işaretiyle ayrılmaz: İzmirli." },
    sum: ["Nokta (.): cümle sonu, tarih, saat, sıra (4.)", "Soru (?): soru cümlesi · Ünlem (!): duygu, seslenme", "Virgül (,): eş görevli kelimeleri ayırır", "Kesme ('): özel isim + çekim eki (yapım ekinde kullanılmaz!)"],
    links: ["tr.t4", "tr.t7"]
  },

  "sos.s3": {
    goals: ["Ana ve ara yönleri pusula ve doğadaki ipuçlarıyla bulmayı", "Deprem, sel, heyelan gibi doğal afetlere karşı hazırlıklı olmayı"],
    fig: { 0: "pusula" },
    chk: {
      0: { q: "Sağ kolumuzu Güneş'in doğduğu yöne uzatırsak yüzümüz hangi yönü gösterir?", o: ["Kuzey", "Güney", "Batı", "Doğu"], a: 0, e: "Sağ kol Doğu, sol kol Batı, önümüz Kuzey, arkamız Güney olur." }
    },
    life: "Doğada yürüyüş yaparken ağaçların yosunlu tarafı (kuzey), karınca yuvalarının ağzı (güney) ve Kutup Yıldızı (kuzey) pusulasız yön bulmanı sağlar.",
    oops: [
      ["Deprem anında merdivenlere veya asansöre koşmak.", "Deprem anında merdiven/asansör en tehlikeli yerdir! Sağlam bir eşyanın yanında ÇÖK–KAPAN–TUTUN yapmalıyız."]
    ],
    fact: "Kutup Yıldızı gökyüzünde yeri değişmeyen tek yıldız gibidir ve her zaman tam kuzeyi gösterir.",
    exam: { q: "Deprem anında yapılması gereken doğru davranış hangisidir?", o: ["Sağlam bir eşyanın yanında çök-kapan-tutun yapmak", "Asansöre binip aşağı inmek", "Balkondan atlamak", "Pencere kenarında beklemek"], a: 0, e: "Çök–Kapan–Tutun hareketi düşen cisimlerden korunmamızı sağlar." },
    sum: ["Ana yönler: Kuzey, Güney, Doğu, Batı", "Ara yönler: KD, KB, GD, GB", "Kutup Yıldızı ve yosunlar → Kuzey", "Deprem anında: ÇÖK – KAPAN – TUTUN · Deprem çantası hazırla"],
    links: ["sos.s10", "fen.f1"]
  },

  "ing.e1": {
    goals: ["Sınıf içi İngilizce yönergeleri (Stand up, Sit down, Open/Close, Be quiet) anlamayı", "1'den 50'ye kadar İngilizce sayıları söylemeyi"],
    fig: { 0: "ing_sinif" },
    chk: {
      0: { q: "Öğretmenin “Be quiet, please!” dediğinde ne yapmalısın?", o: ["Sessiz olmalısın", "Tahtayı silmelisin", "Pencereyi açmalısın", "Ayağa kalkmalısın"], a: 0, e: "Be quiet = Sessiz ol! Please = Lütfen." }
    },
    life: "İngilizce oyunlarda ve derslerde 'Give me the pencil, please' veya 'May I come in?' gibi kalıpları her gün kullanabilirsin.",
    oops: [
      ["'Close' ile 'Open' kelimelerini karıştırmak.", "Open = Aç (O harfi açık bir ağız gibi!), Close = Kapat."]
    ],
    fact: "İngilizcede bir şey isterken cümlenin sonuna 'please' (lütfen) eklemek çok kibar bir davranıştır.",
    exam: { q: "“May I come in?” sorusunun Türkçe anlamı nedir?", o: ["İçeri girebilir miyim?", "Dışarı çıkabilir miyim?", "Oturabilir miyim?", "Kalemini alabilir miyim?"], a: 0, e: "Come in = içeri girmek · May I ...? = ...ebilir miyim?" },
    sum: ["Stand up (Kalk) · Sit down (Otur)", "Open (Aç) · Close (Kapat) · Be quiet (Sessiz ol)", "May I come in? (İçeri girebilir miyim?)", "Give me ..., please. (Bana ... ver lütfen.)"],
    links: ["ing.e2", "ing.e3"]
  },

  "din.d1": {
    goals: ["Günlük hayatta kullandığımız dinî ifadeleri (Besmele, Selam, Hamd, Şükür, Dua) doğru yerde kullanmayı"],
    fig: { 0: "selam" },
    chk: {
      0: { q: "Yemek yedikten sonra Allah'a teşekkür etmek için hangi ifadeyi söyleriz?", o: ["Elhamdülillah", "İnşallah", "Maşallah", "Estağfurullah"], a: 0, e: "Elhamdülillah = Allah'a hamdolsun / şükürler olsun." }
    },
    life: "Sabah evden çıkarken 'Bismillah', bir arkadaşımızla karşılaşınca 'Selamünaleyküm', güzel bir şey görünce 'Maşallah' demek günlük hayatımızı güzelleştirir.",
    oops: [
      ["'İnşallah' ile 'Maşallah'ı karıştırmak.", "İnşallah = Allah dilerse (gelecekteki işler için), Maşallah = Allah korusun / ne güzel (beğenilen şeyler için)."]
    ],
    fact: "Selam vermek sünnet, verilen selamı 'Aleykümselam' diyerek almak ise çok güzel bir sorumluluktur ve insanlar arasında sevgiyi artırır.",
    exam: { q: "Gelecekte yapmayı planladığımız bir iş için hangi ifadeyi kullanırız?", o: ["İnşallah", "Elhamdülillah", "Sübhanallah", "Aleykümselam"], a: 0, e: "İnşallah, 'Allah izin verirse' demektir." },
    sum: ["Besmele: hayırlı işlere başlarken", "Elhamdülillah: şükrederken", "İnşallah: gelecek planlarda · Maşallah: güzel bir şey görünce", "Selamlaşmak sevgi ve barışı artırır"],
    links: ["din.d4", "din.d6"]
  },

  "man.l1": {
    goals: ["Sayı ve şekil örüntülerinde artış/azalış kuralını bulmayı", "Harf-sayı şifrelerini adım adım çözmeyi"],
    fig: { 0: "oruntu" },
    chk: {
      0: { q: "3, 7, 11, 15, ? örüntüsünde '?' yerine hangi sayı gelmelidir?", o: ["19", "18", "20", "17"], a: 0, e: "Her adımda +4 artıyor: 15 + 4 = 19." }
    },
    life: "Takvimdeki günler, müzikteki ritimler ve halı desenleri hep birer örüntüdür!",
    oops: [
      ["Sadece ilk iki sayıya bakıp kuralı kesinleştirmek.", "Kuralı mutlaka en az 3 ardışık terimde doğrula (bazen +2, +4, +6 gibi artabilir!)."]
    ],
    fact: "Doğadaki ayçiçeği çekirdekleri ve çam kozalakları bile matematiksel bir örüntü (Fibonacci) ile dizilir!",
    exam: { q: "2, 4, 8, 16, ? örüntüsünde sıradaki sayı kaçtır?", o: ["32", "24", "20", "30"], a: 0, e: "Her sayı bir öncekinin 2 katı (×2): 16 × 2 = 32." },
    sum: ["Ardışık sayılar arasındaki farka (+, −) veya kata (×) bak", "Kuralı en az 3 adımda kontrol et", "Şifre sorularında aynı harflerin aynı rakama geldiğini yakala"],
    links: ["man.l2", "mat.m1"]
  }
};
