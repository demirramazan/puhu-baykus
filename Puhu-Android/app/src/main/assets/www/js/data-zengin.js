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
  }
};
