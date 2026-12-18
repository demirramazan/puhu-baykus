// Matematik — 4. sınıf. Her sorunun ilk şıkkı doğru cevaptır (uygulama şıkları karıştırır).
window.SUBJECTS = window.SUBJECTS || [];
SUBJECTS.push({
  key: "mat", name: "Matematik", emoji: "🔢", color: "#118AB2",
  topics: [
    {
      key: "m1", name: "Doğal Sayılar", emoji: "🔟", gen: ["basamak", "yuvarlama"],
      lesson: [
        { h: "🏠 Basamaklar ve Bölükler", x: "Sayılardaki her rakamın bir evi vardır. Bu evlere <b>basamak</b> denir. Sağdan sola doğru: <b>birler, onlar, yüzler, binler, on binler</b>.<br>Sağdan üçer basamak bir <b>bölük</b> oluşturur: birler bölüğü ve binler bölüğü.", ex: "45 728 sayısında: 4 → on binler, 5 → binler, 7 → yüzler, 2 → onlar, 8 → birler basamağında. Binler bölüğü: 45, birler bölüğü: 728.", tip: "Okurken önce binler bölüğünü okuyup \"bin\" deriz, sonra birler bölüğünü okuruz." },
        { h: "💎 Sayı Değeri ve Basamak Değeri", x: "<b>Sayı değeri</b>: Rakamın kendisidir.<br><b>Basamak değeri</b>: Rakamın bulunduğu basamağa göre değeridir.", ex: "45 728 sayısında 5'in sayı değeri 5, basamak değeri 5 000'dir. 7'nin basamak değeri 700'dür.", tip: "Basamak değerini bulmak için rakamın sağındaki basamak sayısı kadar sıfır ekle!" },
        { h: "📖 Okuma ve Yazma", x: "Sayıyı yazarken boş kalan basamaklara <b>0</b> yazarız.", ex: "\"Otuz bin dört yüz beş\" → 30 405 (binler basamağı ve onlar basamağı boş olduğu için 0 yazılır).", tip: "" },
        { h: "⚖️ Sayıları Karşılaştırma", x: "Basamak sayısı fazla olan sayı daha büyüktür. Basamak sayıları eşitse <b>en soldaki</b> basamaktan başlayarak karşılaştırırız.", ex: "60 210 ile 60 120: On binler (6=6), binler (0=0), yüzler (2 > 1) → 60 210 daha büyüktür.", tip: "Büyüktür işareti ( > ) ağzını her zaman büyük sayıya açar, timsah gibi! 🐊" },
        { h: "🎯 Yuvarlama", x: "En yakın <b>onluğa</b> yuvarlarken birler basamağına, en yakın <b>yüzlüğe</b> yuvarlarken onlar basamağına bakarız. Bu rakam <b>5 veya daha büyükse</b> yukarı, <b>5'ten küçükse</b> aşağı yuvarlarız.", ex: "347 → en yakın onluk 350, en yakın yüzlük 300.<br>4 685 → en yakın yüzlük 4 700.", tip: "" },
        { h: "🔁 Örüntüler", x: "Belli bir kurala göre devam eden sayı dizilerine <b>örüntü</b> denir. Kuralı bulmak için ardışık iki sayı arasındaki farka bakarız.", ex: "5, 12, 19, 26, ... → her adımda 7 artıyor. Sonraki sayı 33.", tip: "" }
      ],
      qs: [
        { q: "58 316 sayısında 8 rakamının basamak değeri kaçtır?", o: ["8 000", "800", "80 000", "8"], e: "8 rakamı binler basamağındadır: 8 × 1 000 = 8 000." },
        { q: "\"Yetmiş iki bin beş yüz dokuz\" sayısının rakamla yazılışı hangisidir?", o: ["72 509", "72 590", "7 259", "720 509"], e: "Yetmiş iki bin → 72, beş yüz dokuz → 509. Onlar basamağı boş olduğu için 0 yazılır: 72 509." },
        { q: "Rakamları birbirinden farklı beş basamaklı en büyük doğal sayı hangisidir?", o: ["98 765", "99 999", "98 760", "987 654"], e: "En büyük rakamları soldan sağa büyükten küçüğe dizeriz: 9, 8, 7, 6, 5 → 98 765." },
        { q: "Rakamları birbirinden farklı beş basamaklı en küçük doğal sayı hangisidir?", o: ["10 234", "10 000", "12 345", "01 234"], e: "En soldaki basamağa 0 yazılamaz, 1 yazarız. Sonra en küçük rakamları sıralarız: 0, 2, 3, 4 → 10 234." },
        { q: "4 685 sayısı en yakın yüzlüğe yuvarlanırsa hangi sayı elde edilir?", o: ["4 700", "4 600", "4 690", "5 000"], e: "Yüzlüğe yuvarlarken onlar basamağına bakılır. Onlar basamağı 8, yani 5'ten büyük → yukarı yuvarlanır: 4 700." },
        { q: "Aşağıdaki sayılardan hangisi en büyüktür?", o: ["60 210", "60 120", "6 999", "59 999"], e: "Beş basamaklılar dört basamaklıdan büyüktür. 60 210 ile 60 120'de yüzler basamağı 2 > 1 olduğu için 60 210 en büyüktür." },
        { q: "5, 12, 19, 26, ... örüntüsünde bir sonraki sayı kaçtır?", o: ["33", "32", "34", "31"], e: "Örüntü her adımda 7 artıyor: 26 + 7 = 33." },
        { q: "Binler basamağında 3, yüzler basamağında 0, onlar basamağında 6, birler basamağında 2 olan sayı hangisidir?", o: ["3 062", "3 602", "3 620", "3 026"], e: "Basamakları sırayla yazarız: 3 (binler) 0 (yüzler) 6 (onlar) 2 (birler) → 3 062." },
        { q: "38 456 sayısının binler bölüğündeki sayı kaçtır?", o: ["38", "456", "8", "3"], e: "Sağdan üç basamak (456) birler bölüğüdür. Kalan 38 ise binler bölüğüdür." },
        { q: "45 ile 60 arasında kaç tane çift sayı vardır?", o: ["7", "8", "6", "15"], e: "46, 48, 50, 52, 54, 56, 58 → 7 tane. (45 ve 60 \"arasında\" denildiği için 60 dahil değildir.)" },
        { q: "Bir sayı en yakın onluğa yuvarlandığında 250 oluyor. Bu sayı aşağıdakilerden hangisi olabilir?", o: ["246", "244", "255", "238"], e: "246'nın birler basamağı 6 (5 veya büyük) → yukarı yuvarlanır: 250. 255 ise 260'a yuvarlanır." },
        { q: "300, 275, 250, 225, ... örüntüsünde 6. sayı kaçtır?", o: ["175", "200", "150", "180"], e: "Her adımda 25 azalıyor: 300, 275, 250, 225, 200, 175. 6. sayı 175'tir." }
      ]
    },
    {
      key: "m2", name: "Toplama ve Çıkarma", emoji: "➕", gen: ["toplama", "cikarma"],
      lesson: [
        { h: "➕ Eldeli Toplama", x: "Sayıları alt alta, basamaklar aynı hizada olacak şekilde yazarız. İşleme <b>birler basamağından</b> başlarız. Toplam 10 veya daha büyükse onluğu bir sonraki basamağa <b>elde</b> olarak aktarırız.", ex: "2 458 + 1 376: 8+6=14 → 4 yaz, 1 elde. 5+7+1=13 → 3 yaz, 1 elde. 4+3+1=8. 2+1=3 → 3 834.", tip: "" },
        { h: "➖ Onluk Bozarak Çıkarma", x: "Üstteki rakam alttakinden küçükse soldaki basamaktan <b>1 onluk</b> (ya da yüzlük) alırız. O basamağın değeri 1 azalır.", ex: "52 − 27: 2'den 7 çıkmaz, 5 onluktan 1'ini bozarız → 12 − 7 = 5, 4 − 2 = 2 → 25.", tip: "Çıkarmanın sağlaması: Fark + Çıkan = Eksilen olmalı." },
        { h: "❓ Bilinmeyeni Bulma", x: "<b>? + 250 = 600</b> ise ? = 600 − 250 = 350.<br><b>800 − ? = 300</b> ise ? = 800 − 300 = 500.", ex: "Toplamdan bir toplananı çıkarırsak diğer toplananı buluruz.", tip: "" },
        { h: "🧩 Problem Çözme Adımları", x: "1️⃣ Problemi dikkatle oku.<br>2️⃣ Verilenleri ve isteneni bul.<br>3️⃣ Hangi işlemi yapacağına karar ver.<br>4️⃣ İşlemi yap ve sonucu kontrol et.", ex: "\"... fazla\" → genelde toplama, \"... eksik / kaç kaldı\" → genelde çıkarma.", tip: "Önemli sayıların altını çizmek işini kolaylaştırır." },
        { h: "🔍 Tahmin Etme", x: "Sayıları en yakın onluğa veya yüzlüğe yuvarlayarak sonucu tahmin edebiliriz.", ex: "398 + 503 ≈ 400 + 500 = 900", tip: "" }
      ],
      qs: [
        { q: "24 568 + 13 275 = ?", o: ["37 843", "37 833", "36 843", "37 743"], e: "Birlerden başlayarak toplarız: 8+5=13 (3 yaz, 1 elde), 6+7+1=14 (4 yaz, 1 elde), 5+2+1=8, 4+3=7, 2+1=3 → 37 843." },
        { q: "50 000 − 18 476 = ?", o: ["31 524", "32 524", "31 534", "41 524"], e: "Onluk bozarak çıkarırız. Sağlama: 31 524 + 18 476 = 50 000 ✔" },
        { q: "Bir kütüphanede 3 450 hikâye kitabı ve 2 875 ansiklopedi vardır. Kütüphanede toplam kaç kitap vardır?", o: ["6 325", "6 225", "5 325", "6 315"], e: "3 450 + 2 875 = 6 325" },
        { q: "Elif'in 1 250 lirası var. 375 liralık bir kask ve 480 liralık bir ayakkabı alıyor. Elif'in kaç lirası kalır?", o: ["395", "495", "405", "855"], e: "Harcanan: 375 + 480 = 855 lira. Kalan: 1 250 − 855 = 395 lira." },
        { q: "? + 2 340 = 7 000 işleminde ? yerine hangi sayı gelmelidir?", o: ["4 660", "5 660", "4 760", "9 340"], e: "Bilinmeyen toplananı bulmak için toplamdan diğer toplananı çıkarırız: 7 000 − 2 340 = 4 660." },
        { q: "Bir çiftlikte 1 245 tavuk vardır. Ördek sayısı tavuk sayısından 389 eksiktir. Çiftlikte toplam kaç tavuk ve ördek vardır?", o: ["2 101", "856", "1 634", "2 001"], e: "Ördek: 1 245 − 389 = 856. Toplam: 1 245 + 856 = 2 101." },
        { q: "398 + 503 işleminin sonucunu sayıları en yakın yüzlüğe yuvarlayarak tahmin edersek hangi sonucu buluruz?", o: ["900", "800", "1 000", "901"], e: "398 → 400, 503 → 500. Tahmini toplam: 400 + 500 = 900." },
        { q: "Bir okulda 1 236 kız öğrenci vardır. Erkek öğrenciler kız öğrencilerden 148 fazladır. Okulda toplam kaç öğrenci vardır?", o: ["2 620", "1 384", "2 520", "2 610"], e: "Erkek: 1 236 + 148 = 1 384. Toplam: 1 236 + 1 384 = 2 620." },
        { q: "8 000 − ? = 2 750 işleminde ? yerine hangi sayı gelmelidir?", o: ["5 250", "10 750", "5 350", "6 250"], e: "Eksilenden farkı çıkarırız: 8 000 − 2 750 = 5 250." },
        { q: "Ankara'dan yola çıkan bir otobüs önce 186 km, sonra 247 km yol gitti. Gideceği yol 600 km ise daha kaç km yolu kaldı?", o: ["167", "433", "177", "267"], e: "Gidilen: 186 + 247 = 433 km. Kalan: 600 − 433 = 167 km." },
        { q: "Rakamları farklı üç basamaklı en büyük sayı ile rakamları farklı üç basamaklı en küçük sayının farkı kaçtır?", o: ["885", "897", "999", "875"], e: "En büyük: 987, en küçük: 102. Fark: 987 − 102 = 885." },
        { q: "Bir toplama işleminde toplananlardan biri 4 500, toplam 9 200'dür. Diğer toplanan kaçtır?", o: ["4 700", "4 300", "13 700", "5 700"], e: "9 200 − 4 500 = 4 700" }
      ]
    },
    {
      key: "m3", name: "Çarpma İşlemi", emoji: "✖️", gen: ["carpma"],
      lesson: [
        { h: "✖️ Çarpma Nedir?", x: "Çarpma, aynı sayıyı tekrar tekrar toplamanın kısa yoludur.", ex: "4 + 4 + 4 = 3 × 4 = 12", tip: "Çarpım tablosunu ezbere bilmek her işlemi hızlandırır!" },
        { h: "🔟 10, 100, 1000 ile Çarpma", x: "Bir sayıyı 10 ile çarparken sağına <b>bir sıfır</b>, 100 ile çarparken <b>iki sıfır</b>, 1 000 ile çarparken <b>üç sıfır</b> ekleriz.", ex: "34 × 10 = 340, 34 × 100 = 3 400, 34 × 1 000 = 34 000", tip: "" },
        { h: "📝 İki Basamaklı Sayıyla Çarpma", x: "Önce çarpanın birler basamağıyla çarparız. Sonra onlar basamağıyla çarpıp sonucu <b>bir basamak sola kaydırarak</b> yazarız. En son iki sonucu toplarız.", ex: "46 × 23: 46 × 3 = 138, 46 × 20 = 920 → 138 + 920 = 1 058", tip: "" },
        { h: "⭐ Çarpmanın Özellikleri", x: "• Çarpanların yeri değişirse sonuç değişmez: 6 × 9 = 9 × 6<br>• Bir sayının 1 ile çarpımı kendisidir: 25 × 1 = 25<br>• Bir sayının 0 ile çarpımı 0'dır: 2 568 × 0 = 0", ex: "", tip: "" },
        { h: "🔁 Kat Kavramı", x: "Bir sayının 3 katı demek o sayının 3 ile çarpılması demektir.", ex: "15'in 4 katı = 15 × 4 = 60", tip: "" }
      ],
      qs: [
        { q: "34 × 100 = ?", o: ["3 400", "340", "34 000", "3 040"], e: "100 ile çarparken sayının sağına iki sıfır eklenir: 3 400." },
        { q: "125 × 8 = ?", o: ["1 000", "900", "1 080", "800"], e: "125 × 8 = 1 000" },
        { q: "46 × 23 = ?", o: ["1 058", "1 048", "938", "1 158"], e: "46 × 3 = 138, 46 × 20 = 920. 138 + 920 = 1 058." },
        { q: "Bir sinema salonunda 18 sıra, her sırada 24 koltuk vardır. Salonda kaç koltuk vardır?", o: ["432", "422", "42", "342"], e: "18 × 24 = 432 koltuk." },
        { q: "Tanesi 15 lira olan kalemlerden 12 tane ve 45 liralık bir defter alan Ali kaç lira öder?", o: ["225", "180", "215", "72"], e: "Kalemler: 12 × 15 = 180 lira. Toplam: 180 + 45 = 225 lira." },
        { q: "Aşağıdaki işlemlerden hangisinin sonucu diğerlerinden farklıdır?", o: ["7 × 8", "6 × 9", "27 × 2", "18 × 3"], e: "6 × 9, 27 × 2 ve 18 × 3 işlemlerinin sonucu 54'tür. 7 × 8 = 56 farklıdır." },
        { q: "Bir sayının 5 katı 75'tir. Bu sayının 3 katı kaçtır?", o: ["45", "225", "15", "25"], e: "Sayı: 75 ÷ 5 = 15. 3 katı: 15 × 3 = 45." },
        { q: "? × 7 = 63 işleminde ? yerine hangi sayı gelmelidir?", o: ["9", "8", "56", "70"], e: "63 ÷ 7 = 9" },
        { q: "Bir haftada 7 gün vardır. 12 haftada kaç gün vardır?", o: ["84", "72", "19", "94"], e: "12 × 7 = 84 gün." },
        { q: "2 568 × 0 = ?", o: ["0", "2 568", "1", "25 680"], e: "Bir sayının 0 ile çarpımı her zaman 0'dır." },
        { q: "Bir kutuda 24 yumurta vardır. Bir market 35 kutu yumurta aldı. Markette kaç yumurta oldu?", o: ["840", "740", "59", "830"], e: "35 × 24 = 840 yumurta." },
        { q: "Bir sayıyı 10 ile çarpınca 4 500 buluyoruz. Bu sayıyı 100 ile çarparsak kaç buluruz?", o: ["45 000", "450", "4 500", "450 000"], e: "Sayı: 4 500 ÷ 10 = 450. 450 × 100 = 45 000." }
      ]
    },
    {
      key: "m4", name: "Bölme İşlemi", emoji: "➗", gen: ["bolme"],
      lesson: [
        { h: "➗ Bölmenin Parçaları", x: "<b>Bölünen ÷ Bölen = Bölüm</b>, artan kısım ise <b>kalan</b>dır.", ex: "17 ÷ 5 → bölüm 3, kalan 2 (çünkü 3 × 5 = 15, 17 − 15 = 2)", tip: "Kalan her zaman bölenden küçük olmalıdır!" },
        { h: "✅ Bölmenin Sağlaması", x: "<b>Bölüm × Bölen + Kalan = Bölünen</b>", ex: "Bölen 6, bölüm 15, kalan 4 ise bölünen: 15 × 6 + 4 = 94", tip: "" },
        { h: "🔟 10, 100, 1000 ile Bölme", x: "Sonu sıfırla biten bir sayıyı 10'a bölerken bir sıfır, 100'e bölerken iki sıfır sileriz.", ex: "4 500 ÷ 10 = 450, 4 500 ÷ 100 = 45", tip: "" },
        { h: "🍰 Eşit Paylaştırma", x: "\"Eşit paylaştırmak\", \"her birine kaç düşer\", \"kaç gruba ayrılır\" gibi ifadeler bölme işlemi yapacağımızı gösterir.", ex: "144 öğrenci 4 kişilik masalara oturursa: 144 ÷ 4 = 36 masa.", tip: "" }
      ],
      qs: [
        { q: "96 ÷ 4 = ?", o: ["24", "23", "26", "22"], e: "96 ÷ 4 = 24. Sağlama: 24 × 4 = 96 ✔" },
        { q: "847 ÷ 7 = ?", o: ["121", "112", "120", "131"], e: "8 ÷ 7 = 1 (kalan 1), 14 ÷ 7 = 2, 7 ÷ 7 = 1 → 121." },
        { q: "Bir bölme işleminde bölen 6, bölüm 15, kalan 4'tür. Bölünen kaçtır?", o: ["94", "90", "25", "84"], e: "Bölünen = Bölüm × Bölen + Kalan = 15 × 6 + 4 = 94." },
        { q: "Böleni 8 olan bir bölme işleminde kalan en fazla kaç olabilir?", o: ["7", "8", "9", "0"], e: "Kalan, bölenden küçük olmalıdır. 8'den küçük en büyük sayı 7'dir." },
        { q: "4 500 ÷ 100 = ?", o: ["45", "450", "4 500", "405"], e: "100'e bölerken sondaki iki sıfırı sileriz: 45." },
        { q: "144 öğrenci 4 kişilik masalara oturacaktır. Kaç masa gerekir?", o: ["36", "34", "140", "48"], e: "144 ÷ 4 = 36 masa." },
        { q: "75 yumurta 6'lık kolilere konulacak. Kaç koli tam dolar ve kaç yumurta artar?", o: ["12 koli dolar, 3 yumurta artar", "13 koli dolar, hiç yumurta artmaz", "12 koli dolar, 6 yumurta artar", "11 koli dolar, 9 yumurta artar"], e: "75 ÷ 6 → bölüm 12, kalan 3. (12 × 6 = 72, 75 − 72 = 3)" },
        { q: "Ayşe 250 sayfalık kitabı her gün eşit sayfa okuyarak 10 günde bitirdi. Ayşe günde kaç sayfa okudu?", o: ["25", "240", "260", "20"], e: "250 ÷ 10 = 25 sayfa." },
        { q: "Can'ın yaşı, 36 yaşındaki babasının yaşının dörtte biri kadardır. Can kaç yaşındadır?", o: ["9", "8", "32", "12"], e: "Dörtte biri demek 4'e bölmek demektir: 36 ÷ 4 = 9." },
        { q: "56 cevizi 3 arkadaş eşit paylaşıyor. Her birine en fazla kaç ceviz düşer ve kaç ceviz artar?", o: ["18 ceviz düşer, 2 artar", "19 ceviz düşer, hiç artmaz", "18 ceviz düşer, 1 artar", "17 ceviz düşer, 5 artar"], e: "56 ÷ 3 → bölüm 18, kalan 2. (18 × 3 = 54)" },
        { q: "Bir bölme işleminde bölüm 12, bölen 9 ve kalan 0'dır. Bölünen kaçtır?", o: ["108", "21", "96", "117"], e: "12 × 9 + 0 = 108." },
        { q: "Bir manav 120 elmayı 8'erli poşetlere koydu. Her poşeti 20 liradan sattı. Manav toplam kaç lira kazandı?", o: ["300", "15", "160", "240"], e: "Poşet sayısı: 120 ÷ 8 = 15. Kazanç: 15 × 20 = 300 lira." }
      ]
    },
    {
      key: "m5", name: "Kesirler", emoji: "🍕", gen: ["kesir"],
      lesson: [
        { h: "🍕 Kesir Nedir?", x: "Bir bütünün <b>eş parçalarından</b> birini ya da birkaçını gösteren sayıya <b>kesir</b> denir.<br>Çizginin altındaki sayı <b>payda</b>: bütünün kaç eş parçaya bölündüğünü gösterir.<br>Çizginin üstündeki sayı <b>pay</b>: kaç parçanın alındığını gösterir.", ex: "Pizza 8 dilime bölündü, 3 dilimi yendi → [[3/8]] (pay 3, payda 8)", tip: "Payda = parçaların sayısı, Pay = aldığımız parçalar." },
        { h: "🧩 Kesir Çeşitleri", x: "• <b>Birim kesir</b>: Payı 1 olan kesir → [[1/5]]<br>• <b>Basit kesir</b>: Payı paydasından küçük → [[3/4]]<br>• <b>Bileşik kesir</b>: Payı paydasına eşit ya da büyük → [[7/4]]<br>• <b>Tam sayılı kesir</b>: Bir tam sayı ve bir basit kesirden oluşur → 1 tam [[3/4]]", ex: "[[7/3]] = 2 tam [[1/3]] (7'nin içinde 2 tane 3 var, 1 artar)", tip: "" },
        { h: "⚖️ Kesirleri Karşılaştırma", x: "• <b>Paydaları eşitse</b> payı büyük olan büyüktür: [[5/9]] > [[2/9]]<br>• <b>Payları eşitse</b> (birim kesirler gibi) paydası <b>küçük</b> olan büyüktür: [[1/3]] > [[1/8]]", ex: "Bir pizzayı 3 kişiyle paylaşırsan, 8 kişiyle paylaşmaktan daha büyük dilim alırsın! 🍕", tip: "" },
        { h: "🔢 Bir Çokluğun Kesri", x: "Bir sayının belli bir kesir kadarını bulmak için: önce <b>paydaya böl</b>, sonra <b>payla çarp</b>.", ex: "24'ün [[3/4]] kadarı: 24 ÷ 4 = 6, 6 × 3 = 18", tip: "\"Böl, sonra çarp\" kuralını unutma!" },
        { h: "➕ Paydaları Eşit Kesirlerle Toplama ve Çıkarma", x: "Paydalar eşitse <b>sadece payları</b> toplar ya da çıkarırız, payda aynı kalır.", ex: "[[2/7]] + [[3/7]] = [[5/7]]  ·  [[6/9]] − [[2/9]] = [[4/9]]", tip: "Paydaları asla toplamıyoruz!" }
      ],
      qs: [
        { q: "[[3/8]] kesrinin paydası kaçtır?", o: ["8", "3", "11", "5"], e: "Çizginin altındaki sayı paydadır: 8." },
        { q: "Aşağıdakilerden hangisi bir birim kesirdir?", o: ["[[1/7]]", "[[7/1]]", "[[2/7]]", "[[7/7]]"], e: "Payı 1 olan kesirlere birim kesir denir." },
        { q: "Aşağıdaki kesirlerden hangisi en büyüktür?", o: ["[[1/3]]", "[[1/5]]", "[[1/8]]", "[[1/10]]"], e: "Payları eşit kesirlerde paydası en küçük olan en büyüktür." },
        { q: "[[5/9]], [[2/9]], [[8/9]], [[4/9]] kesirlerinden en küçüğü hangisidir?", o: ["[[2/9]]", "[[4/9]]", "[[5/9]]", "[[8/9]]"], e: "Paydalar eşit olduğu için payı en küçük olan en küçüktür." },
        { q: "32 sayısının [[1/4]] kadarı kaçtır?", o: ["8", "4", "28", "128"], e: "32 ÷ 4 = 8, 8 × 1 = 8." },
        { q: "40 sayfalık bir kitabın [[3/5]] kadarını okuyan Zeynep kaç sayfa okumuştur?", o: ["24", "8", "16", "15"], e: "40 ÷ 5 = 8, 8 × 3 = 24 sayfa." },
        { q: "8 eş dilime bölünmüş bir pizzadan Ali 3, Ece 2 dilim yedi. Pizzanın kaçta kaçı yenmiştir?", o: ["[[5/8]]", "[[3/8]]", "[[5/3]]", "[[3/5]]"], e: "Yenen: 3 + 2 = 5 dilim. Bütün 8 dilim → [[5/8]]." },
        { q: "Aşağıdakilerden hangisi bileşik kesirdir?", o: ["[[7/4]]", "[[3/4]]", "[[1/4]]", "[[2/5]]"], e: "Payı paydasından büyük ya da paydasına eşit olan kesirler bileşik kesirdir. 7 > 4." },
        { q: "[[2/7]] + [[3/7]] = ?", o: ["[[5/7]]", "[[5/14]]", "[[6/7]]", "[[1/7]]"], e: "Paydalar eşit: paylar toplanır, payda aynı kalır → [[5/7]]." },
        { q: "28 kişilik bir sınıfın [[2/7]] kadarı gözlüklüdür. Sınıfta gözlüksüz kaç öğrenci vardır?", o: ["20", "8", "4", "24"], e: "Gözlüklü: 28 ÷ 7 = 4, 4 × 2 = 8. Gözlüksüz: 28 − 8 = 20." },
        { q: "[[7/3]] bileşik kesrinin tam sayılı kesir olarak yazılışı hangisidir?", o: ["2 tam [[1/3]]", "1 tam [[2/3]]", "3 tam [[1/7]]", "2 tam [[3/7]]"], e: "7'nin içinde 2 tane 3 vardır (6), 1 artar → 2 tam [[1/3]]." },
        { q: "[[8/10]] − [[3/10]] = ?", o: ["[[5/10]]", "[[5/0]]", "[[11/10]]", "[[5/20]]"], e: "Paydalar eşit: 8 − 3 = 5, payda 10 kalır → [[5/10]]." }
      ]
    },
    {
      key: "m6", name: "Zaman Ölçme", emoji: "⏰", gen: ["zaman"],
      lesson: [
        { h: "⏰ Saat, Dakika, Saniye", x: "1 saat = <b>60 dakika</b><br>1 dakika = <b>60 saniye</b><br>Yarım saat = 30 dakika, çeyrek saat = 15 dakika", ex: "2 saat 15 dakika = 2 × 60 + 15 = 135 dakika", tip: "Saatten dakikaya geçerken 60 ile çarp, dakikadan saate geçerken 60'a böl." },
        { h: "📅 Gün, Hafta, Ay, Yıl", x: "1 gün = <b>24 saat</b><br>1 hafta = <b>7 gün</b><br>1 ay ≈ 30 gün (ay adına göre 28, 29, 30 veya 31)<br>1 yıl = <b>12 ay</b> = <b>365 gün</b> (artık yıl 366 gün)<br>1 mevsim = 3 ay", ex: "3 hafta = 3 × 7 = 21 gün", tip: "Şubat ayı 28 gün, artık yıllarda 29 gündür." },
        { h: "🕘 Süre Hesaplama", x: "Bir olayın başlama ve bitiş saati arasındaki zaman farkına <b>süre</b> denir. Saatleri önce tam saate tamamlayarak hesaplamak kolaylık sağlar.", ex: "19.45 → 20.00 = 15 dk, 20.00 → 21.20 = 80 dk. Toplam: 95 dakika.", tip: "" }
      ],
      qs: [
        { q: "3 saat kaç dakikadır?", o: ["180", "300", "120", "160"], e: "3 × 60 = 180 dakika." },
        { q: "150 dakika kaç saat kaç dakikadır?", o: ["2 saat 30 dakika", "1 saat 50 dakika", "1 saat 30 dakika", "2 saat 50 dakika"], e: "150 dakikada 2 tane 60 var (120), 30 dakika artar → 2 saat 30 dakika." },
        { q: "4 dakika kaç saniyedir?", o: ["240", "400", "200", "260"], e: "4 × 60 = 240 saniye." },
        { q: "2 yıl kaç aydır?", o: ["24", "12", "20", "26"], e: "1 yıl 12 ay: 2 × 12 = 24 ay." },
        { q: "Bir ders 40 dakika, teneffüs 10 dakika sürmektedir. 09.00'da başlayan 1. dersten ve teneffüsten sonra başlayan 2. ders saat kaçta biter?", o: ["10.30", "10.20", "10.40", "10.10"], e: "1. ders 09.40'ta biter, teneffüs 09.50'de biter, 2. ders 40 dakika sonra 10.30'da biter." },
        { q: "5 hafta kaç gündür?", o: ["35", "30", "12", "40"], e: "5 × 7 = 35 gün." },
        { q: "Bir film 19.45'te başlayıp 21.20'de bitti. Film kaç dakika sürdü?", o: ["95", "85", "105", "135"], e: "19.45 → 20.00 = 15 dk, 20.00 → 21.20 = 80 dk. 15 + 80 = 95 dakika." },
        { q: "Şubat ayının 28 gün çektiği bir yıl kaç gündür?", o: ["365", "366", "360", "364"], e: "Normal bir yıl 365 gündür. Şubat 29 gün çekerse yıl 366 gün olur (artık yıl)." },
        { q: "72 saat kaç gündür?", o: ["3", "2", "4", "6"], e: "1 gün 24 saat: 72 ÷ 24 = 3 gün." },
        { q: "Bir yılda kaç mevsim vardır ve her mevsim kaç ay sürer?", o: ["4 mevsim, her biri 3 ay", "3 mevsim, her biri 4 ay", "4 mevsim, her biri 4 ay", "12 mevsim, her biri 1 ay"], e: "İlkbahar, yaz, sonbahar, kış → 4 mevsim. 12 ÷ 4 = 3 ay." },
        { q: "Ece her gün 25 dakika kitap okuyor. Ece bir haftada toplam kaç dakika kitap okur?", o: ["175", "150", "125", "200"], e: "7 × 25 = 175 dakika." },
        { q: "Saat 14.50'de yola çıkan bir tren 2 saat 25 dakika sonra varacağı yere ulaşıyor. Tren saat kaçta varır?", o: ["17.15", "16.75", "17.25", "16.15"], e: "14.50 + 2 saat = 16.50. 16.50 + 25 dk = 17.15." }
      ]
    },
    {
      key: "m7", name: "Geometri: Açılar ve Şekiller", emoji: "📐",
      lesson: [
        { h: "📐 Açılar", x: "İki ışının başlangıç noktalarının birleşmesiyle <b>açı</b> oluşur. Açılar derece (°) ile ölçülür.<br>• <b>Dar açı</b>: 90°'den küçük<br>• <b>Dik açı</b>: Tam 90° (kitap köşesi gibi)<br>• <b>Geniş açı</b>: 90°'den büyük, 180°'den küçük", ex: "Saat 3.00'te akrep ile yelkovan arasında dik açı oluşur.", tip: "Bir kâğıdın köşesi dik açıdır. Ondan küçükse dar, büyükse geniş açıdır." },
        { h: "🔺 Üçgenler", x: "<b>Kenarlarına göre:</b><br>• Eşkenar üçgen: 3 kenarı eşit<br>• İkizkenar üçgen: 2 kenarı eşit<br>• Çeşitkenar üçgen: Kenarlarının hepsi farklı<br><b>Açılarına göre:</b> dar açılı, dik açılı, geniş açılı üçgen", ex: "5 cm, 5 cm, 8 cm → ikizkenar üçgen", tip: "" },
        { h: "⬜ Kare ve Dikdörtgen", x: "• <b>Kare</b>: 4 kenarı eşit, 4 açısı dik açı<br>• <b>Dikdörtgen</b>: Karşılıklı kenarları eşit, 4 açısı dik açı", ex: "Her kare aynı zamanda bir dikdörtgendir, ama her dikdörtgen kare değildir.", tip: "" },
        { h: "📏 Çevre", x: "Bir şeklin <b>tüm kenar uzunluklarının toplamına</b> çevre uzunluğu denir.<br>• Kare çevresi = 4 × bir kenar<br>• Dikdörtgen çevresi = 2 × (uzun kenar + kısa kenar)", ex: "Kenarı 9 cm olan kare: 4 × 9 = 36 cm<br>12 m ve 7 m olan dikdörtgen: 2 × (12 + 7) = 38 m", tip: "" },
        { h: "🟦 Alan", x: "Bir şeklin kapladığı yüzeye <b>alan</b> denir. Birim karelerle ölçülür. Dikdörtgenin alanı = uzun kenar × kısa kenar.", ex: "8 birime 3 birimlik dikdörtgen: 8 × 3 = 24 birim kare", tip: "Çevre kenarları dolaşır, alan içini doldurur! 🐜" }
      ],
      qs: [
        { q: "Ölçüsü 90°'den küçük olan açıya ne ad verilir?", o: ["Dar açı", "Dik açı", "Geniş açı", "Doğru açı"], e: "90°'den küçük açılar dar açıdır." },
        { q: "Saat tam 3.00'ü gösterirken akrep ile yelkovan arasındaki açı hangi tür açıdır?", o: ["Dik açı", "Dar açı", "Geniş açı", "Açı oluşmaz"], e: "Yelkovan 12'de, akrep 3'te iken aralarında 90° yani dik açı oluşur." },
        { q: "Bir kenarı 9 cm olan karenin çevresi kaç cm'dir?", o: ["36", "18", "81", "27"], e: "Karenin 4 kenarı eşittir: 4 × 9 = 36 cm." },
        { q: "Uzun kenarı 12 m, kısa kenarı 7 m olan dikdörtgen şeklindeki bahçenin çevresi kaç metredir?", o: ["38", "19", "84", "31"], e: "2 × (12 + 7) = 2 × 19 = 38 m." },
        { q: "Üç kenarının uzunluğu da birbirine eşit olan üçgene ne ad verilir?", o: ["Eşkenar üçgen", "İkizkenar üçgen", "Çeşitkenar üçgen", "Dik üçgen"], e: "Tüm kenarları eşit olan üçgen eşkenar üçgendir." },
        { q: "Kenar uzunlukları 5 cm, 5 cm ve 8 cm olan üçgen hangisidir?", o: ["İkizkenar üçgen", "Eşkenar üçgen", "Çeşitkenar üçgen", "Kare"], e: "İki kenarı eşit (5 cm) olduğu için ikizkenar üçgendir." },
        { q: "Uzun kenarı 8 birim, kısa kenarı 3 birim olan dikdörtgenin alanı kaç birim karedir?", o: ["24", "22", "11", "16"], e: "Alan = 8 × 3 = 24 birim kare." },
        { q: "Çevresi 28 cm olan bir karenin bir kenarı kaç cm'dir?", o: ["7", "14", "4", "24"], e: "Karenin 4 kenarı eşit: 28 ÷ 4 = 7 cm." },
        { q: "Aşağıdakilerden hangisi her dikdörtgen için doğru DEĞİLDİR?", o: ["Tüm kenarları birbirine eşittir.", "4 köşesi vardır.", "4 açısı da dik açıdır.", "Karşılıklı kenarları eşittir."], e: "Dikdörtgende sadece karşılıklı kenarlar eşittir. Tüm kenarları eşit olan dikdörtgen kare olur." },
        { q: "Bir üçgenin kaç kenarı ve kaç köşesi vardır?", o: ["3 kenar, 3 köşe", "3 kenar, 4 köşe", "4 kenar, 3 köşe", "4 kenar, 4 köşe"], e: "Üçgenin 3 kenarı, 3 köşesi ve 3 açısı vardır." },
        { q: "Kenar uzunlukları 6 cm, 8 cm ve 10 cm olan üçgenin çevresi kaç cm'dir?", o: ["24", "14", "18", "48"], e: "6 + 8 + 10 = 24 cm." },
        { q: "Ölçüsü 120° olan bir açı hangi tür açıdır?", o: ["Geniş açı", "Dar açı", "Dik açı", "Tam açı"], e: "90°'den büyük, 180°'den küçük açılar geniş açıdır." }
      ]
    },
    {
      key: "m8", name: "Uzunluk, Tartma, Sıvı Ölçme", emoji: "📏",
      lesson: [
        { h: "📏 Uzunluk Ölçme", x: "1 km = <b>1 000 m</b><br>1 m = <b>100 cm</b><br>1 cm = <b>10 mm</b>", ex: "4 km 250 m = 4 000 + 250 = 4 250 m", tip: "Büyük birimden küçüğe geçerken çarpar, küçükten büyüğe geçerken böleriz." },
        { h: "⚖️ Tartma", x: "1 kg = <b>1 000 g</b><br>1 ton = <b>1 000 kg</b><br>Yarım kilogram = 500 g", ex: "2 kg 300 g = 2 000 + 300 = 2 300 g", tip: "" },
        { h: "🥛 Sıvı Ölçme", x: "1 L (litre) = <b>1 000 mL</b> (mililitre)<br>Yarım litre = 500 mL", ex: "2 L su 250 mL'lik bardaklara konursa: 2 000 ÷ 250 = 8 bardak", tip: "" }
      ],
      qs: [
        { q: "3 m kaç cm'dir?", o: ["300", "30", "3 000", "130"], e: "1 m = 100 cm → 3 × 100 = 300 cm." },
        { q: "4 km 250 m kaç metredir?", o: ["4 250", "425", "4 025", "42 500"], e: "4 km = 4 000 m. 4 000 + 250 = 4 250 m." },
        { q: "2 kg 300 g kaç gramdır?", o: ["2 300", "230", "2 030", "23 000"], e: "2 kg = 2 000 g. 2 000 + 300 = 2 300 g." },
        { q: "5 L kaç mL'dir?", o: ["5 000", "500", "50", "50 000"], e: "1 L = 1 000 mL → 5 × 1 000 = 5 000 mL." },
        { q: "1 ton kaç kilogramdır?", o: ["1 000", "100", "10", "10 000"], e: "1 ton = 1 000 kg." },
        { q: "Bir sürahide 2 L su vardır. Bu su 250 mL'lik bardaklarla kaç bardak doldurur?", o: ["8", "4", "6", "10"], e: "2 L = 2 000 mL. 2 000 ÷ 250 = 8 bardak." },
        { q: "Ayşe'nin boyu 1 m 35 cm, kardeşinin boyu 98 cm'dir. Ayşe kardeşinden kaç cm uzundur?", o: ["37", "47", "233", "63"], e: "1 m 35 cm = 135 cm. 135 − 98 = 37 cm." },
        { q: "Bir manavdan 3 kg elma ve 1 500 g armut alındı. Toplam kaç gram meyve alındı?", o: ["4 500", "1 503", "3 150", "4 050"], e: "3 kg = 3 000 g. 3 000 + 1 500 = 4 500 g." },
        { q: "Aşağıdakilerden hangisi en uzundur?", o: ["1 km", "999 m", "1 000 cm", "5 000 mm"], e: "1 km = 1 000 m; 1 000 cm = 10 m; 5 000 mm = 5 m. En uzun 1 km'dir." },
        { q: "7 cm kaç mm'dir?", o: ["70", "700", "7 000", "17"], e: "1 cm = 10 mm → 7 × 10 = 70 mm." },
        { q: "Bir kamyonda her biri 250 kg olan 8 kasa vardır. Kamyondaki yük kaç tondur?", o: ["2", "20", "200", "8"], e: "8 × 250 = 2 000 kg. 2 000 kg = 2 ton." }
      ]
    },
    {
      key: "m9", name: "Veri ve Tablolar", emoji: "📊",
      lesson: [
        { h: "📊 Tablo ve Grafik Okuma", x: "Toplanan bilgilere <b>veri</b> denir. Veriler tablo, sıklık tablosu, sütun grafiği veya şekil grafiğiyle gösterilir.", ex: "Şekil grafiğinde 🍎 = 5 elma ise 🍎🍎🍎 = 15 elma demektir.", tip: "Grafik sorularında önce başlığa ve açıklamaya (🍎 = kaç?) mutlaka bak!" }
      ],
      qs: [
        { p: "<b>Sınıfların topladığı atık kâğıt miktarı</b><table class='dt'><tr><th>Sınıf</th><th>Kâğıt (kg)</th></tr><tr><td>4-A</td><td>35</td></tr><tr><td>4-B</td><td>48</td></tr><tr><td>4-C</td><td>27</td></tr><tr><td>4-D</td><td>40</td></tr></table>", q: "Tabloya göre en çok atık kâğıdı hangi sınıf toplamıştır?", o: ["4-B", "4-A", "4-C", "4-D"], e: "48 kg ile en çok 4-B toplamıştır." },
        { p: "<b>Sınıfların topladığı atık kâğıt miktarı</b><table class='dt'><tr><th>Sınıf</th><th>Kâğıt (kg)</th></tr><tr><td>4-A</td><td>35</td></tr><tr><td>4-B</td><td>48</td></tr><tr><td>4-C</td><td>27</td></tr><tr><td>4-D</td><td>40</td></tr></table>", q: "En çok kâğıt toplayan sınıf ile en az kâğıt toplayan sınıf arasında kaç kg fark vardır?", o: ["21", "13", "75", "8"], e: "En çok 4-B (48), en az 4-C (27). 48 − 27 = 21 kg." },
        { p: "<b>Sınıfların topladığı atık kâğıt miktarı</b><table class='dt'><tr><th>Sınıf</th><th>Kâğıt (kg)</th></tr><tr><td>4-A</td><td>35</td></tr><tr><td>4-B</td><td>48</td></tr><tr><td>4-C</td><td>27</td></tr><tr><td>4-D</td><td>40</td></tr></table>", q: "Dört sınıf toplam kaç kg atık kâğıt toplamıştır?", o: ["150", "140", "160", "148"], e: "35 + 48 + 27 + 40 = 150 kg." },
        { p: "<b>Manavın bir haftada sattığı karpuzlar</b> (🍉 = 4 karpuz)<br>Pazartesi: 🍉🍉🍉<br>Salı: 🍉🍉<br>Çarşamba: 🍉🍉🍉🍉🍉", q: "Manav çarşamba günü kaç karpuz satmıştır?", o: ["20", "5", "16", "24"], e: "Her 🍉 4 karpuz. 5 × 4 = 20 karpuz." },
        { p: "<b>Manavın bir haftada sattığı karpuzlar</b> (🍉 = 4 karpuz)<br>Pazartesi: 🍉🍉🍉<br>Salı: 🍉🍉<br>Çarşamba: 🍉🍉🍉🍉🍉", q: "Manav üç günde toplam kaç karpuz satmıştır?", o: ["40", "10", "36", "44"], e: "Toplam 10 tane 🍉 var: 10 × 4 = 40 karpuz." },
        { p: "<b>Öğrencilerin en sevdiği meyveler</b><table class='dt'><tr><th>Meyve</th><th>Öğrenci</th></tr><tr><td>Çilek</td><td>12</td></tr><tr><td>Muz</td><td>9</td></tr><tr><td>Elma</td><td>6</td></tr></table>", q: "Çileği seven öğrenci sayısı, elmayı seven öğrenci sayısının kaç katıdır?", o: ["2", "3", "6", "18"], e: "12 ÷ 6 = 2 kat." }
      ]
    },
    {
      key: "m10", name: "Hızlı İşlem (Sınırsız)", emoji: "⚡", gen: ["toplama", "cikarma", "carpma", "bolme", "basamak", "yuvarlama", "kesir", "zaman"],
      lesson: [
        { h: "⚡ Zihinden Hızlı İşlem İpuçları", x: "• 9 eklemek için 10 ekle, 1 çıkar: 47 + 9 = 57 − 1 = 56<br>• 5 ile çarpmak için 10 ile çarp, ikiye böl: 46 × 5 = 460 ÷ 2 = 230<br>• 25 ile çarpmak için 100 ile çarp, 4'e böl: 16 × 25 = 1 600 ÷ 4 = 400<br>• 99 çıkarmak için 100 çıkar, 1 ekle: 350 − 99 = 250 + 1 = 251", ex: "", tip: "Bu bölümde sorular her seferinde yeniden üretilir. İstediğin kadar çalışabilirsin! 💪" }
      ],
      qs: []
    }
  ]
});
