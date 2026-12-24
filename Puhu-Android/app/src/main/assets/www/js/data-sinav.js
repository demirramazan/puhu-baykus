// Her konuya "📝 Sınavda Böyle Sorulur" bölümü (çözümlü özgün örnek) ve sınav tipi ÖZGÜN sorular.
// Metinler ve sorular bu uygulama için yazılmıştır; sınav kitapçıklarından ya da ders kitaplarından alınmamıştır.
// Sorularda ilk şık doğru cevaptır (uygulama şıkları karıştırır). Yeni bölüm ve sorular konunun SONUNA eklenir,
// böylece eski soruların numaraları (istatistikler) değişmez.
(function () {
  // Çözümlü örnek: p = örnek metin (isteğe bağlı), q = soru, o = şıklar, a = doğru şıkkın sırası (0–3), w = neden
  var nX = 0;
  function X(p, q, o, a, w) {
    // Doğru cevap hep aynı harfte olmasın: sırayla B, D, A, C, … yerlerine taşınır
    var pos = [1, 3, 0, 2, 1, 2, 0, 3][nX++ % 8], ok = o[a];
    o = o.filter(function (_, i) { return i !== a; }); o.splice(pos, 0, ok); a = pos;
    return (p ? '<span class="ex-p">' + p + "</span>" : "") + "<b>Soru:</b> " + q +
      '<span class="ex-o">' + o.map(function (x, i) { return "ABCD"[i] + ") " + x; }).join("<br>") + "</span>" +
      "✅ <b>Cevap:</b> " + "ABCD"[a] + '<span class="ex-w">💬 ' + w + "</span>";
  }
  function S(x, ex, tip) { return { h: "📝 Sınavda Böyle Sorulur", x: x, ex: ex, tip: tip || "" }; }
  window.SINAVX = { X: X, S: S };
})();

window.EXTRA = (window.EXTRA || []).concat((function (X, S) {
  return [
  // ===================== TÜRKÇE =====================
  { s: "tr", t: "t2",
    lesson: [S("Bu konuda sınavlarda genellikle:<br>• Altı çizili kelimenin <b>eş ya da zıt anlamlısı</b>,<br>• Bir kelimenin <b>farklı anlamlarda</b> kullanıldığı cümleler (eş sesli),<br>• Hangi cümlede kelimenin <b>mecaz anlamda</b> kullanıldığı sorulur.<br><b>Taktik:</b> Şıktaki kelimeyi cümlede altı çizili kelimenin yerine koy; anlam bozulmuyorsa eş anlamlıdır.",
      X("“Bu sabah okula <u>erken</u> geldim.”", "Altı çizili kelimenin zıt anlamlısı hangi cümlede kullanılmıştır?", ["Akşam yemeğine geç kaldık.", "Erkenden yola çıktık.", "Sabah hava çok soğuktu.", "Okulumuz çok büyük."], 0,
        "“Erken” kelimesinin zıt anlamlısı “geç”tir. “Erkenden yola çıktık.” cümlesinde aynı kelime kullanılmış; diğer cümlelerde zıt anlamlı bir kelime yok."),
      "Zıt anlamlı kelimeler aynı türden olmalı: “sıcak – soğuk” olur ama “sıcak – kar” olmaz.")],
    qs: [
      { q: "“Kardeşim <u>yüz</u> sayfalık kitabı iki günde bitirdi.” cümlesindeki “yüz” kelimesi hangi cümlede aynı anlamda kullanılmıştır?", o: ["Bahçemizde yüz tane lale var.", "Elini yüzünü yıkayıp sofraya otur.", "Denizde yüzmeyi yeni öğrendim.", "Bu kumaşın yüzü çok yumuşak."], e: "Cümlede “yüz” bir sayıdır (100). Yalnızca “yüz tane lale” sözünde sayı anlamındadır; diğerlerinde surat, yüzmek eylemi ve kumaşın üst tarafı anlamındadır." },
      { q: "Aşağıdaki cümlelerin hangisinde altı çizili söz mecaz anlamda kullanılmıştır?", o: ["Bu haberi duyunca <u>buz kesildim</u>.", "Bardağıma iki <u>buz</u> attım.", "Göletin üstü <u>buz</u> tuttu.", "Dondurucudaki <u>buz</u> kalıbını çıkar."], e: "“Buz kesilmek” çok şaşırıp donup kalmak demektir; burada buz gerçek anlamında kullanılmamıştır." }
    ] },
  { s: "tr", t: "t3",
    lesson: [S("Sınavlarda genellikle:<br>• Boş bırakılan yerlere <b>hangi işaretin</b> geleceği,<br>• Hangi cümlede <b>noktalama yanlışı</b> yapıldığı,<br>• Bir işaretin <b>hangi görevle</b> kullanıldığı sorulur.<br><b>Taktik:</b> Cümleyi sesli oku: kısa duraklıyorsan virgül, soru soruyorsan soru işareti, heyecanla sesini yükseltiyorsan ünlem gerekir.",
      X("“Annem pazardan elma ( ) armut ( ) üzüm aldı ( )”", "Boş bırakılan yerlere sırasıyla hangi işaretler gelmelidir?", ["( , ) ( , ) ( . )", "( . ) ( , ) ( ? )", "( : ) ( , ) ( ! )", "( , ) ( . ) ( . )"], 0,
        "Sıralanan kelimeler (elma, armut, üzüm) virgülle ayrılır; tamamlanmış bir cümlenin sonuna nokta konur."))],
    qs: [
      { q: "Aşağıdaki cümlelerin hangisinde noktalama işareti yanlış kullanılmıştır?", o: ["Yarın sinemaya gidecek miyiz.", "Eyvah, otobüsü kaçırdık!", "Çantama defter, kalem ve silgi koydum.", "Ayşe, bana kitabını verir misin?"], e: "“Yarın sinemaya gidecek miyiz” bir soru cümlesidir; sonuna nokta değil soru işareti konmalıdır." },
      { q: "“Saat 08.30'da okulda olmalıyız.” cümlesinde 08 ile 30 arasındaki nokta hangi görevle kullanılmıştır?", o: ["Saat ile dakikayı ayırmak için", "Cümleyi bitirmek için", "Sıra bildirmek için", "Kısaltmayı göstermek için"], e: "08.30 yazımında nokta, saati (08) dakikadan (30) ayırır." }
    ] },
  { s: "tr", t: "t4",
    lesson: [S("Sınavlarda en çok:<br>• <b>“de / da”</b>nın ayrı mı bitişik mi yazılacağı,<br>• <b>“mi”</b> soru ekinin yazımı,<br>• <b>Büyük harflerin</b> doğru kullanılıp kullanılmadığı,<br>• Sık yanlış yazılan kelimeler (herkes, yalnız, yanlış) sorulur.<br><b>Taktik:</b> “de”yi cümleden çıkar; anlam bozulmuyorsa bağlaçtır ve ayrı yazılır.",
      X(null, "Aşağıdaki cümlelerin hangisinde yazım yanlışı vardır?", ["Kardeşimde bizimle gelecek.", "Kitabım çantada duruyor.", "Sen de bu oyunu sever misin?", "Bahçede oynayan çocuklar çok neşeliydi."], 0,
        "“Kardeşim de bizimle gelecek.” olmalıdır. “de”yi çıkarınca “Kardeşim bizimle gelecek.” cümlesi anlamlı kalıyor; bu yüzden bağlaçtır ve ayrı yazılır."))],
    qs: [
      { q: "Aşağıdakilerin hangisinde büyük harflerin kullanımı doğrudur?", o: ["Geçen yaz Trabzon'daki Uzungöl'ü gezdik.", "geçen yaz trabzon'daki uzungöl'ü gezdik.", "Geçen Yaz Trabzon'daki uzungöl'ü gezdik.", "Geçen yaz trabzon'daki Uzungöl'ü gezdik."], e: "Cümle büyük harfle başlar; şehir (Trabzon) ve göl (Uzungöl) adları özel isim olduğu için büyük harfle yazılır. “yaz” özel isim değildir." },
      { q: "“Herkez bu kitabı okudu mu?” cümlesindeki yanlış yazılan kelimenin doğrusu hangisidir?", o: ["Herkes", "Herkesi", "Her kes", "Herkez"], e: "Doğru yazım “herkes”tir. “Herkez” sık yapılan bir yazım yanlışıdır." }
    ] },
  { s: "tr", t: "t5",
    lesson: [S("Sınavlarda:<br>• Cümledeki <b>sıfatı</b> ya da <b>zamiri</b> bulmanız,<br>• Özel–cins, somut–soyut ve topluluk isimlerini ayırmanız,<br>• Bir ismin yerine hangi zamirin kullanıldığını göstermeniz istenir.<br><b>Taktik:</b> Sıfat tek başına durmaz, hep bir ismin önündedir. Arkasında isim yoksa o kelime sıfat değildir.",
      X("“Bahçedeki <u>yaşlı</u> ağacın altında <u>iki</u> kedi uyuyordu.”", "Altı çizili kelimeler ismin hangi özelliklerini bildirmektedir?", ["Durumunu ve sayısını", "Rengini ve şeklini", "Yerini ve zamanını", "Sayısını ve rengini"], 0,
        "“Yaşlı” ağacın durumunu, “iki” kedinin sayısını bildirir. İkisi de bir ismin önünde olduğu için sıfattır."))],
    qs: [
      { q: "Aşağıdaki kelimelerden hangisi soyut bir isimdir?", o: ["Özlem", "Rüzgâr", "Gölge", "Koku"], e: "Özlem duyu organlarıyla algılanamaz, yalnızca hissedilir; bu yüzden soyuttur. Rüzgârı hissederiz, gölgeyi görürüz, kokuyu alırız; bunlar somuttur." },
      { q: "“Elif ile Can parka gitti. Onlar orada saatlerce oynadı.” Bu metinde “onlar” kelimesi kimin yerine kullanılmıştır?", o: ["Elif ile Can", "Yalnızca Elif", "Parktaki bütün çocuklar", "Yalnızca Can"], e: "“Onlar” bir şahıs zamiridir ve önceki cümledeki Elif ile Can'ın yerine kullanılmıştır." }
    ] },
  { s: "tr", t: "t6",
    lesson: [S("Sınavlarda:<br>• Bir durumu anlatan <b>deyimi</b> ya da öğüt veren <b>atasözünü</b> bulmanız,<br>• Deyim ile atasözünü ayırmanız,<br>• Kısa bir metinde anlatılan olaya <b>en uygun atasözünü</b> seçmeniz istenir.<br><b>Taktik:</b> Öğüt varsa atasözü, yalnızca bir durum anlatılıyorsa deyimdir. Deyimler çoğunlukla “-mak / -mek” ile biter (göz atmak).",
      X("Ece her hafta harçlığının küçük bir kısmını kumbarasına attı. Yılın sonunda kumbarada istediği bisikleti alacak kadar para birikmişti.", "Bu metne en uygun atasözü hangisidir?", ["Damlaya damlaya göl olur.", "Ağaç yaşken eğilir.", "Dost kara günde belli olur.", "Bir elin nesi var, iki elin sesi var."], 0,
        "Ece azar azar biriktirerek büyük bir paraya ulaştı. “Damlaya damlaya göl olur.” küçük birikimlerin zamanla büyüdüğünü anlatır."))],
    qs: [
      { q: "“Arkadaşının yaptığı küçük bir hatayı herkese anlatıp büyütmek” durumunu anlatan deyim hangisidir?", o: ["Pireyi deve yapmak", "Göz atmak", "Kulak vermek", "Eli açık olmak"], e: "“Pireyi deve yapmak” küçük bir şeyi olduğundan çok büyük göstermek, abartmak demektir." },
      { q: "Aşağıdakilerden hangisi bir atasözüdür?", o: ["Sakla samanı, gelir zamanı.", "Etekleri zil çalmak", "Burnu havada olmak", "Kulak asmamak"], e: "Atasözleri öğüt veren, tam bir yargı bildiren sözlerdir. Diğerleri bir durumu anlatan deyimlerdir ve “-mak / -mek” ile biter." }
    ] },
  { s: "tr", t: "t7",
    lesson: [S("Sınavlarda:<br>• Karışık verilen kelimelerden <b>anlamlı cümle</b> kurmanız,<br>• Hangi cümlenin <b>sebep–sonuç</b> bildirdiği,<br>• Gerçek ile <b>hayal ürünü</b> cümleleri ayırmanız,<br>• Cümlenin <b>zamanını</b> ya da olumsuz hâlini bulmanız istenir.<br><b>Taktik:</b> Cümleye “Neden?” diye sor; cevabı cümlenin içindeyse sebep–sonuç cümlesidir.",
      X(null, "Aşağıdaki cümlelerin hangisinde sebep–sonuç ilişkisi vardır?", ["Çok yorulduğu için erkenden uyudu.", "Yarın sabah müzeye gideceğiz.", "Bahçemizde kırmızı güller açtı.", "Kardeşim kitap okumayı sever."], 0,
        "“Neden erkenden uyudu?” sorusunun cevabı cümlede var: “Çok yorulduğu için.” Diğer cümlelerde bir olayın sebebi yazmıyor."))],
    qs: [
      { q: "“kütüphaneden / dün / kitap / ödünç / aldım” kelimeleriyle kurulan anlamlı ve kurallı cümle hangisidir?", o: ["Dün kütüphaneden ödünç kitap aldım.", "Aldım dün kütüphaneden kitap ödünç.", "Kütüphaneden aldım ödünç dün kitap.", "Ödünç dün aldım kitap kütüphaneden."], e: "Türkçede yüklem (aldım) genellikle cümlenin sonunda yer alır; zaman bildiren “dün” çoğunlukla başa yakın gelir." },
      { q: "Aşağıdaki cümlelerden hangisi hayal ürünüdür?", o: ["Ay, gece pencereme gelip bana masal anlattı.", "Ay, geceleri gökyüzünde parlar.", "Gece pencereden Ay'ı izledim.", "Dolunayda Ay yuvarlak görünür."], e: "Ay'ın gelip masal anlatması gerçekte olamaz; bu yüzden hayal ürünüdür." }
    ] },
  { s: "tr", t: "t9",
    lesson: [S("Sınavlarda:<br>• Kelimelerin <b>sözlük (alfabetik) sırası</b>,<br>• Bir kelimenin <b>kökü ve ekleri</b>,<br>• Kelimelerin <b>hece sayısı</b>,<br>• Hangi kelimenin <b>terim anlamlı</b> olduğu sorulur.<br><b>Taktik:</b> Sözlük sırasında ilk harfler aynıysa ikinci harfe, o da aynıysa üçüncü harfe bak.",
      X(null, "“sabun, saat, salata, sabır” kelimeleri sözlük sırasına göre dizildiğinde üçüncü sırada hangisi olur?", ["sabun", "saat", "sabır", "salata"], 0,
        "Hepsi “sa” ile başlıyor; üçüncü harflere bakarız: a (saat), b (sabır, sabun), l (salata). “sabır” ile “sabun”da dördüncü harfler ı ve u'dur; alfabede ı önce gelir. Sıra: saat, sabır, sabun, salata. Üçüncü kelime “sabun”dur."))],
    qs: [
      { q: "“gözlükçüler” kelimesinin kökü hangisidir?", o: ["göz", "gözlük", "gözlükçü", "gözle"], e: "Kelimenin parçalanamayan en küçük anlamlı bölümü “göz”dür. -lük ve -çü yapım eki, -ler çekim ekidir." },
      { q: "Aşağıdaki cümlelerin hangisinde “açı” kelimesi terim anlamlı kullanılmıştır?", o: ["Üçgenin iç açılarının toplamı 180 derecedir.", "Bu olaya bir de onun açısından bakalım.", "Fotoğrafçı en güzel açıyı aradı.", "Her açıdan düşünüp karar verdik."], e: "Matematikteki açı, iki ışının oluşturduğu şekle verilen özel addır; bu terim anlamdır. Diğer cümlelerde “açı” bakış, görüş anlamında kullanılmıştır." }
    ] },
  { s: "tr", t: "t10",
    lesson: [S("Sınavlarda:<br>• Bir kelimenin <b>kaç heceli</b> olduğu ya da satır sonunda doğru bölünüp bölünmediği,<br>• <b>Basit, türemiş, birleşik</b> sözcükleri ayırmanız,<br>• Kelimedeki <b>hâl ekini</b> bulmanız istenir.<br><b>Taktik:</b> Kelimedeki sesli harfleri say; hece sayısı sesli harf sayısına eşittir.",
      X(null, "Aşağıdaki kelimelerin hangisi satır sonunda yanlış bölünmüştür?", ["kit- ap", "pen- cere", "ar- kadaş", "öğ- retmen"], 0,
        "“kitap” hecelerine ki-tap diye ayrılır; satır sonunda “ki-” yazılıp “tap” alt satıra geçmelidir. Diğerleri hece bitiminden bölünmüştür."))],
    qs: [
      { q: "Aşağıdakilerden hangisi türemiş bir sözcüktür?", o: ["balıkçı", "balıklar", "balığa", "balıktan"], e: "“balıkçı” kelimesinde -çı yapım eki yeni bir kelime (meslek adı) türetmiştir. Diğerlerindeki -lar, -a, -tan çekim ekidir." },
      { q: "“Kuşlar ağaçtan havalandı.” cümlesinde “ağaçtan” kelimesindeki -tan eki hangi hâl ekidir?", o: ["Ayrılma (-den hâli)", "Bulunma (-de hâli)", "Yönelme (-e hâli)", "Belirtme (-i hâli)"], e: "Kuşlar ağaçtan uzaklaşıyor; -tan eki ayrılma bildirir." }
    ] },
  { s: "tr", t: "t11",
    lesson: [S("Sınavlarda:<br>• Cümledeki <b>fiili</b> ve fiilin bildirdiği <b>zamanı</b> bulmanız,<br>• <b>Özne, yüklem ve nesneyi</b> belirlemeniz,<br>• İş, oluş ve hareket fiillerini ayırmanız istenir.<br><b>Taktik:</b> Önce yüklemi bul; sonra “kim / ne?” diye sorup özneyi, “neyi / kimi?” diye sorup nesneyi bul.",
      X("“Dedem her sabah bahçedeki çiçekleri sular.”", "Bu cümlenin öznesi ve yüklemi hangi seçenekte doğru verilmiştir?", ["Özne: Dedem · Yüklem: sular", "Özne: çiçekleri · Yüklem: sular", "Özne: Dedem · Yüklem: bahçedeki", "Özne: her sabah · Yüklem: çiçekleri"], 0,
        "Yüklem işi bildiren “sular”dır. “Sulayan kim?” sorusunun cevabı “Dedem”dir. “Çiçekleri” ise “Neyi sular?” sorusunun cevabı olduğu için nesnedir."))],
    qs: [
      { q: "“Yarın sabah erkenden yola çıkacağız.” cümlesindeki fiil hangi zamanı bildirir?", o: ["Gelecek zaman", "Geçmiş zaman", "Şimdiki zaman", "Geniş zaman"], e: "“çıkacağız” fiilindeki -acak eki ve “yarın” kelimesi işin gelecekte yapılacağını gösterir." },
      { q: "Aşağıdaki fiillerden hangisi oluş bildirir?", o: ["sararmak", "koşmak", "yazmak", "atlamak"], e: "Sararmak kendiliğinden, zamanla gerçekleşen bir değişimdir; oluş fiilidir. Koşmak ve atlamak hareket, yazmak iş bildirir." }
    ] },
  { s: "tr", t: "t12",
    lesson: [S("Sınavlarda:<br>• Hangi cümlenin <b>öznel</b>, hangisinin <b>nesnel</b> olduğu,<br>• Bir cümlede hangi <b>söz sanatının</b> (benzetme, kişileştirme) kullanıldığı,<br>• Bir afiş ya da görselden hangi <b>mesajın</b> çıkarılacağı sorulur.<br><b>Taktik:</b> Cümle ölçülerek, sayılarak ya da araştırılarak kanıtlanabiliyorsa nesneldir; kişiden kişiye değişiyorsa özneldir.",
      X(null, "Aşağıdaki cümlelerden hangisi nesneldir?", ["Bu kitap 120 sayfadan oluşuyor.", "Bu kitap okuduğum en güzel kitap.", "Kitabın kapağı çok sıkıcı görünüyor.", "Bence herkes bu kitabı okumalı."], 0,
        "Sayfa sayısı sayılarak kanıtlanabilir ve herkes için aynıdır. Diğer cümlelerde “en güzel”, “sıkıcı”, “bence” gibi kişisel görüşler var."))],
    qs: [
      { q: "“Rüzgâr ağaçların arasında ıslık çalarak koşuyordu.” cümlesinde hangi söz sanatı kullanılmıştır?", o: ["Kişileştirme", "Benzetme", "Betimleme", "Karşılaştırma"], e: "Rüzgâra ıslık çalmak ve koşmak gibi insana ait özellikler verilmiştir; bu kişileştirmedir." },
      { q: "Aşağıdaki cümlelerin hangisinde benzetme yapılmıştır?", o: ["Kardeşimin yanakları elma gibi kırmızıydı.", "Kardeşim elmayı çok sever.", "Elmalar ağaçta kızardı.", "Pazardan iki kilo elma aldık."], e: "“gibi” kelimesiyle yanaklar renk bakımından elmaya benzetilmiştir." }
    ] },
  { s: "tr", t: "t8",
    lesson: [S("Yeni nesil sorularda bir <b>tablo, afiş, kural listesi ya da konuşma</b> verilir ve bilgileri birleştirmeniz istenir.<br><b>Çözüm adımları:</b><br>1️⃣ Soru kökünü oku: Ne isteniyor?<br>2️⃣ Görseldeki ya da metindeki bilgileri tek tek işaretle.<br>3️⃣ Her şıkkı metinle karşılaştır; metinde olmayan bilgiyi ele.",
      X("📢 <b>Okul Kütüphanesi Kuralları</b><br>• Kitaplar en fazla 2 hafta ödünç alınır.<br>• Bir öğrenci aynı anda en çok 3 kitap alabilir.<br>• Kütüphanede yiyecek tüketilmez.", "Bu kurallara göre aşağıdaki öğrencilerden hangisi kurallara uymuştur?", ["Selin 2 kitap alıp 10 gün sonra geri getirdi.", "Kerem aynı anda 4 kitap ödünç aldı.", "Ayşe kitabı 3 hafta sonra geri getirdi.", "Mert kütüphanede sandviç yedi."], 0,
        "Selin 3'ten az kitap almış ve 2 haftadan (14 gün) önce getirmiş. Kerem kitap sayısı, Ayşe süre, Mert yiyecek kuralını çiğnemiştir."))],
    qs: [
      { p: "<b>Haftalık Kitap Okuma Çizelgesi</b><table class='dt'><tr><th>Gün</th><th>Sayfa</th></tr><tr><td>Pazartesi</td><td>20</td></tr><tr><td>Salı</td><td>15</td></tr><tr><td>Çarşamba</td><td>30</td></tr><tr><td>Perşembe</td><td>15</td></tr><tr><td>Cuma</td><td>20</td></tr></table>", q: "Çizelgeye göre aşağıdakilerden hangisi söylenemez?", o: ["En az okuma cuma günü yapılmıştır.", "En çok okuma çarşamba günü yapılmıştır.", "Salı ve perşembe aynı sayıda sayfa okunmuştur.", "Hafta boyunca toplam 100 sayfa okunmuştur."], e: "En az okuma 15 sayfayla salı ve perşembe günleri yapılmıştır; cuma 20 sayfadır. Toplam: 20 + 15 + 30 + 15 + 20 = 100." },
      { p: "Defne: “Hafta sonu pikniğe gidelim mi?”<br>Arda: “Cumartesi yağmur yağacakmış, pazar daha uygun.”<br>Defne: “Pazar sabahı piyano kursum var, öğleden sonra olur mu?”<br>Arda: “Tamam, öyle yapalım.”", q: "Bu konuşmaya göre piknik ne zaman yapılacaktır?", o: ["Pazar öğleden sonra", "Cumartesi sabahı", "Pazar sabahı", "Cumartesi öğleden sonra"], e: "Cumartesi yağmur yüzünden uygun değil, pazar sabahı da Defne'nin kursu var. Geriye pazar öğleden sonra kalıyor." }
    ] }
  ];
})(window.SINAVX.X, window.SINAVX.S));

window.EXTRA = window.EXTRA.concat((function (X, S) {
  return [
  // ===================== MATEMATİK =====================
  { s: "mat", t: "m1",
    lesson: [S("Sınavlarda:<br>• Bir rakamın <b>basamak değeri</b> ile <b>sayı değeri</b>,<br>• Verilen rakamlarla yazılabilecek <b>en büyük / en küçük</b> sayı,<br>• <b>Yuvarlama</b> ve <b>örüntü</b> soruları sık çıkar.<br><b>Taktik:</b> En büyük sayı için rakamları büyükten küçüğe, en küçük sayı için küçükten büyüğe diz; 0 en başa yazılamaz.",
      X(null, "4, 0, 7, 2, 9 rakamlarını birer kez kullanarak yazılabilecek beş basamaklı en küçük sayı hangisidir?", ["20 479", "02 479", "97 420", "24 079"], 0,
        "Küçükten büyüğe dizersek 0, 2, 4, 7, 9 olur; ama 0 en başa yazılamaz (o zaman sayı dört basamaklı olur). En küçük sıfır olmayan rakamı (2) başa, 0'ı ikinci sıraya yazarız: 20 479."))],
    qs: [
      { q: "528 346 sayısında 8 rakamının basamak değeri kaçtır?", o: ["8 000", "800", "80 000", "8"], e: "Sağdan sayarsak: 6 birler, 4 onlar, 3 yüzler, 8 binler basamağındadır. Basamak değeri 8 000'dir." },
      { q: "Bir sayı en yakın yüzlüğe yuvarlandığında 3 700 oluyor. Bu sayı aşağıdakilerden hangisi olabilir?", o: ["3 652", "3 649", "3 750", "3 610"], e: "3 650 ile 3 749 arasındaki sayılar 3 700'e yuvarlanır. 3 649 ve 3 610 → 3 600, 3 750 → 3 800 olur." }
    ] },
  { s: "mat", t: "m2",
    lesson: [S("Sınavlarda:<br>• <b>İki ya da üç işlem</b> gerektiren problemler,<br>• <b>Bilinmeyen toplanan / eksilen / çıkan</b> soruları,<br>• Sonucu <b>tahmin etme</b> soruları sorulur.<br><b>Taktik:</b> Problemi adımlara böl; her adımda ne bulduğunu yanına yaz. Sonunda sağlamasını yap.",
      X("Bir okulun kütüphanesinde 2 450 kitap vardı. Yıl içinde 675 kitap bağışlandı, 138 eski kitap ise yıprandığı için ayrıldı.", "Kütüphanede şimdi kaç kitap vardır?", ["2 987", "3 125", "2 913", "3 263"], 0,
        "1. adım: 2 450 + 675 = 3 125 · 2. adım: 3 125 − 138 = 2 987. Sağlama: 2 987 + 138 = 3 125 ✔. 3 125 yalnızca ilk adımın sonucudur; sınavlarda böyle yarım cevaplar şıklarda bulunur!"))],
    qs: [
      { q: "? − 1 275 = 3 480 işleminde ? yerine hangi sayı gelmelidir?", o: ["4 755", "2 205", "4 655", "3 755"], e: "Eksileni bulmak için fark ile çıkanı toplarız: 3 480 + 1 275 = 4 755." },
      { q: "Elif'in 1 250 TL'si vardı. 385 TL'lik bir ayakkabı ve 270 TL'lik bir çanta aldı. Kalan parasıyla 600 TL'lik bir bisiklet almak isterse kaç TL'ye daha ihtiyacı olur?", o: ["5", "55", "595", "0"], e: "Harcanan: 385 + 270 = 655 TL · Kalan: 1 250 − 655 = 595 TL · Eksik: 600 − 595 = 5 TL." }
    ] },
  { s: "mat", t: "m3",
    lesson: [S("Sınavlarda:<br>• <b>Kat</b> kavramı ve <b>eşit grupların toplamı</b>,<br>• 10, 100, 1000 ile <b>kısa yoldan çarpma</b>,<br>• Çarpmanın <b>özellikleri</b> (yer değiştirme, 0 ve 1 ile çarpma) sorulur.<br><b>Taktik:</b> “Her birinde …, toplam kaç?” gibi ifadeler çarpma işlemi gerektirir.",
      X("Bir otobüste 12 sıra koltuk var ve her sırada 4 koltuk bulunuyor. Okul gezisine 3 otobüs dolu olarak gidiyor.", "Geziye toplam kaç öğrenci katılmıştır? (Her koltukta bir öğrenci oturuyor.)", ["144", "48", "19", "124"], 0,
        "Bir otobüsteki koltuk: 12 × 4 = 48 · Üç otobüs: 48 × 3 = 144 öğrenci. 48 yalnızca bir otobüsün sonucudur."))],
    qs: [
      { q: "36'nın 5 katının 10 katı kaçtır?", o: ["1 800", "180", "360", "1 500"], e: "36 × 5 = 180 · 180 × 10 = 1 800." },
      { q: "Bir kırtasiyeci tanesi 25 TL olan defterlerden 14 tane, tanesi 8 TL olan kalemlerden 10 tane sattı. Kırtasiyeci toplam kaç TL'lik satış yapmıştır?", o: ["430", "350", "80", "330"], e: "Defterler: 25 × 14 = 350 TL · Kalemler: 8 × 10 = 80 TL · Toplam: 350 + 80 = 430 TL." }
    ] },
  { s: "mat", t: "m4",
    lesson: [S("Sınavlarda:<br>• <b>Kalanlı bölme</b> ve kalanın ne anlama geldiği,<br>• Bölmenin <b>sağlaması</b> (bölüneni bulma),<br>• “Eşit paylaştırma” ve “kaç grup olur” problemleri sorulur.<br><b>Dikkat:</b> Bazı problemlerde kalan için bir grup daha gerekir (ör. kalan öğrenciler için bir araç daha)!",
      X("Bir okuldaki 130 öğrenci geziye 30 kişilik minibüslerle gidecek.", "Bütün öğrencilerin geziye gidebilmesi için en az kaç minibüs gerekir?", ["5", "4", "3", "6"], 0,
        "130 ÷ 30 → bölüm 4, kalan 10. 4 minibüs 120 öğrenci taşır; kalan 10 öğrenci için bir minibüs daha gerekir: 4 + 1 = 5."))],
    qs: [
      { q: "Bir bölme işleminde bölen 8, bölüm 23 ve kalan 5'tir. Bölünen sayı kaçtır?", o: ["189", "184", "36", "179"], e: "Bölünen = Bölüm × Bölen + Kalan = 23 × 8 + 5 = 184 + 5 = 189." },
      { q: "96 kalem 8 arkadaş arasında eşit olarak paylaştırılıyor. Her arkadaş aldığı kalemlerin 3'ünü kardeşine veriyor. Her arkadaşın elinde kaç kalem kalır?", o: ["9", "12", "3", "15"], e: "96 ÷ 8 = 12 kalem · 12 − 3 = 9 kalem." }
    ] },
  { s: "mat", t: "m5",
    lesson: [S("Sınavlarda:<br>• Şekildeki <b>boyalı kısmı</b> gösteren kesir,<br>• <b>Bir çokluğun kesri</b> (ör. 24'ün [[3/4]]'ü),<br>• Kesirleri <b>karşılaştırma ve sıralama</b>,<br>• “Kalan kısım” problemleri sorulur.<br><b>Taktik:</b> Bütünü şerit gibi çiz, paydası kadar parçaya böl, bir parçanın değerini bul.",
      X("Ayşe 40 sayfalık bir kitabın [[3/8]]'ini pazartesi, [[2/8]]'ini salı günü okudu.", "Kitabın okunmayan kısmı kaç sayfadır?", ["15", "25", "5", "10"], 0,
        "Okunan: [[3/8]] + [[2/8]] = [[5/8]] · Kalan: [[3/8]] · Bir parça: 40 ÷ 8 = 5 sayfa · Kalan: 5 × 3 = 15 sayfa. 25 ise okunan sayfa sayısıdır; dikkat!"))],
    qs: [
      { q: "Aşağıdaki kesirlerden hangisi en büyüktür?", o: ["[[1/3]]", "[[1/5]]", "[[1/7]]", "[[1/9]]"], e: "Payları eşit kesirlerde paydası en küçük olan en büyüktür. Bütünü 3 parçaya bölmek, 9 parçaya bölmekten daha büyük parçalar verir." },
      { q: "Bir sınıftaki 28 öğrencinin [[3/7]]'si gözlüklüdür. Bu sınıfta gözlük kullanmayan kaç öğrenci vardır?", o: ["16", "12", "4", "21"], e: "Bir parça: 28 ÷ 7 = 4 · Gözlüklü: 4 × 3 = 12 · Gözlüksüz: 28 − 12 = 16." }
    ] },
  { s: "mat", t: "m6",
    lesson: [S("Sınavlarda:<br>• Birimler arası <b>dönüştürme</b> (saat–dakika, gün–hafta, yıl–ay),<br>• Başlangıç ve bitiş saatinden <b>süre hesaplama</b>,<br>• Takvim soruları (kaç gün sonra hangi gün?) sorulur.<br><b>Taktik:</b> Süre hesaplarken önce tam saate tamamla, sonra kalan saatleri ve dakikaları ekle.",
      X("Bir film saat 14.35'te başlayıp 16.10'da bitiyor.", "Film kaç dakika sürmüştür?", ["95", "85", "105", "75"], 0,
        "14.35 → 15.00 = 25 dakika · 15.00 → 16.00 = 60 dakika · 16.00 → 16.10 = 10 dakika. Toplam: 25 + 60 + 10 = 95 dakika."))],
    qs: [
      { q: "Bugün salı ise 17 gün sonra hangi gün olur?", o: ["Cuma", "Perşembe", "Salı", "Çarşamba"], e: "17 gün = 2 hafta + 3 gün. 2 hafta sonra yine salıdır; 3 gün daha: çarşamba, perşembe, cuma." },
      { q: "3 saat 20 dakika kaç dakikadır?", o: ["200", "320", "180", "230"], e: "3 saat = 3 × 60 = 180 dakika · 180 + 20 = 200 dakika." }
    ] },
  { s: "mat", t: "m7",
    lesson: [S("Sınavlarda:<br>• Açıların <b>dar, dik, geniş</b> olarak sınıflandırılması,<br>• Üçgenleri <b>kenar ve açılarına</b> göre adlandırma,<br>• <b>Çevre ve alan</b> hesaplama, özellikle birim karelerle çizilmiş şekiller,<br>• Çevresi bilinen şeklin <b>kenarını</b> bulma sorulur.<br><b>Taktik:</b> Çevre sorusunda şeklin etrafında parmağınla dolaşıp her kenarı say; alan sorusunda içindeki kareleri say.",
      X("Uzun kenarı 9 cm, kısa kenarı 5 cm olan bir dikdörtgen ile çevresi aynı olan bir kare çiziliyor.", "Karenin bir kenarı kaç cm'dir?", ["7", "14", "28", "45"], 0,
        "Dikdörtgenin çevresi: 2 × (9 + 5) = 28 cm. Karenin 4 kenarı eşit olduğu için bir kenarı: 28 ÷ 4 = 7 cm. 28 çevrenin kendisi, 45 ise dikdörtgenin alanıdır."))],
    qs: [
      { q: "Kenar uzunlukları 7 cm, 7 cm ve 4 cm olan bir üçgen kenarlarına göre nasıl adlandırılır?", o: ["İkizkenar üçgen", "Eşkenar üçgen", "Çeşitkenar üçgen", "Dik açılı üçgen"], e: "İki kenarı eşit (7 cm ve 7 cm) olan üçgen ikizkenar üçgendir." },
      { q: "Bir bahçenin uzun kenarı 12 m, kısa kenarı 8 m'dir. Bahçenin etrafı 2 sıra tel ile çevrilecektir. Kaç metre tel gerekir?", o: ["80", "40", "96", "20"], e: "Bahçenin çevresi: 2 × (12 + 8) = 40 m · 2 sıra tel: 40 × 2 = 80 m. 96 bahçenin alanıdır; tel için çevre gerekir." }
    ] },
  { s: "mat", t: "m8",
    lesson: [S("Sınavlarda:<br>• Birim <b>dönüştürme</b> (km–m, m–cm, kg–g, L–mL),<br>• Farklı birimlerle verilen ölçüleri <b>toplama ve karşılaştırma</b>,<br>• Günlük hayat problemleri (şişe, paket, yol) sorulur.<br><b>Taktik:</b> İşlem yapmadan önce bütün ölçüleri <b>aynı birime</b> çevir.",
      X("Bir şişede 2 L, bir sürahide 750 mL su var.", "Toplam su miktarı kaç mL'dir?", ["2 750", "752", "950", "2 075"], 0,
        "Önce aynı birime çeviririz: 2 L = 2 000 mL · 2 000 + 750 = 2 750 mL. 752 birimler çevrilmeden toplanmış hâlidir."))],
    qs: [
      { q: "Okul ile ev arası 1 km 350 m'dir. Ece okula gidip eve geri dönerse toplam kaç metre yol yürür?", o: ["2 700", "1 350", "2 350", "2 070"], e: "1 km 350 m = 1 350 m · Gidiş-dönüş: 1 350 × 2 = 2 700 m." },
      { q: "Bir pazarcı 3 kg 200 g domatesi 400'er gramlık poşetlere koyuyor. Kaç poşet domates olur?", o: ["8", "32", "80", "4"], e: "3 kg 200 g = 3 200 g · 3 200 ÷ 400 = 8 poşet." }
    ] },
  { s: "mat", t: "m9",
    lesson: [
      { h: "📊 Sıklık Tablosu ve Sütun Grafiği", x: "<b>Sıklık tablosu:</b> Her seçeneğin kaç kez tekrarlandığını gösterir. Verileri önce <b>çetele</b> (|||| gibi çizgiler) ile sayıp sonra sayıya çeviririz.<br><b>Sütun grafiği:</b> Her seçenek bir sütunla gösterilir; sütun ne kadar uzunsa o seçenek o kadar çok seçilmiştir.<br><b>Grafik okurken:</b><br>1️⃣ Başlığa bak: Ne anlatılıyor?<br>2️⃣ Yazılara ve sayılara bak: Hangi seçenek, kaç kişi?<br>3️⃣ Şekil grafiğinde bir şeklin kaç tane gösterdiğini bul (🍎 = 5 gibi).", ex: "Sınıfta en sevilen meyve sorulmuş. Önce çetele tutulur, sonra sayılar yazılır:" + window.GRAFIK.tablo(["Meyve", "Çetele", "Sayı"], [["Elma", 8], ["Muz", 5], ["Çilek", 10], ["Portakal", 3]].map(function (r) { return [r[0], window.GRAFIK.cetele(r[1]), r[1]]; })) +
        "Aynı bilgi sütun grafiğiyle böyle gösterilir:" + window.GRAFIK.sutun({ ad: "En Sevilen Meyveler", y: "Öğrenci sayısı", adim: 2, v: [["Elma", 8], ["Muz", 5], ["Çilek", 10], ["Portakal", 3]] }) +
        "→ Muz sütunu 4 ile 6'nın ortasında bitiyor: 5 öğrenci.<br>→ En çok sevilen çilek, en az sevilen portakal · Ankete katılan: 8 + 5 + 10 + 3 = 26 öğrenci · Çileği seçenler elmayı seçenlerden 10 − 8 = 2 kişi fazla.", tip: "“Kaç fazla?” sorusu çıkarma, “Toplam kaç?” sorusu toplama ister." },
      S("Sınavlarda tablo ya da grafik verilir ve <b>en çok / en az</b>, <b>fark</b>, <b>toplam</b> ya da <b>hangisi yanlıştır</b> diye sorulur.<br><b>Taktik:</b> Şekil grafiğinde önce şeklin değerini bul; şekil sayısını bu değerle çarpmayı unutma.",
        X("<b>Kitap Okuma Grafiği</b> (📘 = 4 kitap)<br>Ali: 📘📘📘<br>Zeynep: 📘📘📘📘📘<br>Mert: 📘📘", "Zeynep, Mert'ten kaç kitap fazla okumuştur?", ["12", "3", "20", "8"], 0,
          "Zeynep: 5 × 4 = 20 kitap · Mert: 2 × 4 = 8 kitap · Fark: 20 − 8 = 12. 3 yalnızca şekil farkıdır (5 − 2 = 3); şeklin değeriyle çarpmayı unutma!"))],
    qs: [
      { p: "<b>Sınıfın Sevdiği Sporlar</b><table class='dt'><tr><th>Spor</th><th>Öğrenci</th></tr><tr><td>Futbol</td><td>9</td></tr><tr><td>Basketbol</td><td>6</td></tr><tr><td>Voleybol</td><td>7</td></tr><tr><td>Yüzme</td><td>4</td></tr></table>", q: "Bu tabloya göre aşağıdakilerden hangisi yanlıştır?", o: ["Yüzmeyi seçenler voleybolu seçenlerden fazladır.", "En çok futbol seçilmiştir.", "Ankete 26 öğrenci katılmıştır.", "Basketbolu seçenler yüzmeyi seçenlerden 2 fazladır."], e: "Yüzme 4, voleybol 7 kişidir; yüzmeyi seçenler daha azdır. Toplam: 9 + 6 + 7 + 4 = 26 ✔ · 6 − 4 = 2 ✔." },
      { p: "Bir şekil grafiğinde ⭐ = 3 öğrenci.<br>Mavi rengi seçenler: ⭐⭐⭐⭐", q: "Mavi rengi kaç öğrenci seçmiştir?", o: ["12", "4", "7", "3"], e: "4 yıldız × 3 öğrenci = 12 öğrenci." }
    ] },
  { s: "mat", t: "m12",
    lesson: [S("Sınavlarda:<br>• Cisimlerin <b>yüz, ayrıt, köşe</b> sayıları,<br>• Hangi şeklin bir <b>küp açınımı</b> olduğu,<br>• <b>Birim küplerle</b> yapılmış yapılarda küp sayma,<br>• Şekillerin <b>simetri ekseni</b> sorulur.<br><b>Taktik:</b> Birim küp sayarken katman katman say ve görünmeyen arka küpleri unutma.",
      X("Bir yapının en alt katında 3 sıra hâlinde, her sırada 3 birim küp var. Onun üstünde 4, en üstte 1 birim küp var.", "Bu yapıda toplam kaç birim küp vardır?", ["14", "10", "13", "8"], 0,
        "Alt kat: 3 × 3 = 9 · Orta kat: 4 · Üst kat: 1 · Toplam: 9 + 4 + 1 = 14."))],
    qs: [
      { q: "Üçgen prizmanın kaç yüzü vardır?", o: ["5", "6", "4", "9"], e: "Üçgen prizmanın 2 üçgen ve 3 dikdörtgen yüzü vardır: 2 + 3 = 5. (9 ayrıtı ve 6 köşesi vardır.)" },
      { q: "Aşağıdaki büyük harflerden hangisinin dikey (yukarıdan aşağı) bir simetri ekseni vardır?", o: ["A", "F", "G", "R"], e: "A harfi ortadan dikey olarak katlandığında iki yarısı üst üste gelir. F, G ve R'nin simetri ekseni yoktur." }
    ] },
  { s: "mat", t: "m11",
    lesson: [S("Yeni nesil matematik sorularında bilgiler genellikle <b>tablo, fiyat listesi, kural ya da konuşma</b> içinde verilir ve <b>birden fazla işlem</b> gerekir.<br><b>Taktik:</b> Bilgileri kâğıda liste hâlinde yaz, her adımın sonucunu işaretle; en sonda soruda isteneni bulduğundan emin ol.",
      X("🍦 <b>Dondurma Fiyatları</b><br>1 top: 20 TL · Külah: 5 TL · Çikolata sosu: 10 TL<br>Elif külahta 3 top dondurma ve çikolata sosu, kardeşi külahta 2 top dondurma aldı.", "İki kardeş toplam kaç TL öder?", ["120", "110", "100", "95"], 0,
        "Elif: 3 × 20 + 5 + 10 = 75 TL · Kardeşi: 2 × 20 + 5 = 45 TL · Toplam: 75 + 45 = 120 TL."))],
    qs: [
      { p: "Bir otoparkta ilk 1 saat için 30 TL, sonraki her saat için 15 TL ücret alınıyor.", q: "Arabasını 4 saat otoparkta bırakan biri kaç TL öder?", o: ["75", "60", "120", "90"], e: "İlk saat: 30 TL · Sonraki 3 saat: 3 × 15 = 45 TL · Toplam: 30 + 45 = 75 TL." },
      { p: "Bir bahçede sıralar hâlinde fidan dikiliyor. 1. sırada 3, 2. sırada 5, 3. sırada 7 fidan var ve bu kural devam ediyor.", q: "6. sırada kaç fidan olur?", o: ["13", "11", "15", "12"], e: "Her sırada 2 fidan artıyor: 3, 5, 7, 9, 11, 13. 6. sırada 13 fidan olur." }
    ] },
  // ===================== MANTIK VE MUHAKEME =====================
  { s: "man", t: "l1",
    lesson: [S("Sınavlarda:<br>• Sayı örüntüsünde <b>sonraki terimi</b> ya da <b>kuralı</b> bulma,<br>• Tekrarlayan şekil örüntüsünde <b>n. şekli</b> bulma,<br>• <b>Şifre</b> çözme soruları çıkar.<br><b>Taktik:</b> Ardışık terimler arasındaki farkları yaz; farklar sabit değilse çarpmaya ya da farkların örüntüsüne bak.",
      X("2, 6, 18, 54, …", "Bu örüntüde 54'ten sonra gelen sayı kaçtır?", ["162", "108", "72", "58"], 0,
        "Farklar 4, 12, 36 olduğu için sabit değil. Her sayı bir öncekinin 3 katı: 2 × 3 = 6, 6 × 3 = 18, 18 × 3 = 54. Sonraki: 54 × 3 = 162."))],
    qs: [
      { q: "🍎🍐🍐🍊 grubu sırayla tekrar ediyor. 23. meyve hangisidir?", o: ["🍐", "🍎", "🍊", "🍋"], e: "Grup 4 meyveden oluşuyor. 23 ÷ 4 → bölüm 5, kalan 3. Grubun 3. meyvesi 🍐'dir." },
      { q: "Bir şifrede her harf Türk alfabesindeki sırasıyla gösteriliyor: A = 1, B = 2, C = 3 … Buna göre “DEC” kelimesinin şifresi hangisidir?", o: ["5 6 3", "4 5 3", "5 6 4", "6 5 3"], e: "Türk alfabesinde C'den sonra Ç gelir: A1, B2, C3, Ç4, D5, E6. D = 5, E = 6, C = 3. Ç harfini unutursan “4 5 3” tuzağına düşersin!" }
    ] },
  { s: "man", t: "l2",
    lesson: [S("Sınavlarda:<br>• Kişileri boy, yaş, sıra gibi özelliklere göre <b>sıralama</b>,<br>• Kuyrukta <b>baştan ve sondan sıra</b>,<br>• Kesme, aralık ve <b>ağaç dikme</b> problemleri,<br>• Kim neyi seçmiş gibi <b>eşleştirme</b> soruları sorulur.<br><b>Taktik:</b> Bilgileri bir çizgi ya da tablo üzerinde göster; kesin bilgilerle başla.",
      X("Deniz, Arda'dan büyüktür. Selin, Deniz'den büyüktür. Arda, Kaan'dan büyüktür.", "Bu dört arkadaştan en küçüğü kimdir?", ["Kaan", "Arda", "Deniz", "Selin"], 0,
        "Bilgileri büyükten küçüğe dizersek: Selin > Deniz > Arda > Kaan. En küçük Kaan'dır."))],
    qs: [
      { q: "30 metrelik bir yolun bir kenarına, başından başlayıp sonuna kadar 5'er metre arayla ağaç dikilecektir. Kaç ağaç gerekir?", o: ["7", "6", "5", "8"], e: "30 ÷ 5 = 6 aralık vardır. Yolun hem başına hem sonuna ağaç dikildiği için ağaç sayısı aralık sayısından 1 fazladır: 6 + 1 = 7." },
      { q: "Ali, Banu ve Can'ın her birinin farklı bir evcil hayvanı var: kedi, kuş ve balık. Ali'nin hayvanının dört ayağı var. Banu'nun hayvanı suda yaşıyor. Can'ın hayvanı hangisidir?", o: ["Kuş", "Kedi", "Balık", "Bilinemez"], e: "Dört ayaklı olan kedi Ali'nindir. Suda yaşayan balık Banu'nundur. Geriye kalan kuş Can'ındır." }
    ] },
  { s: "man", t: "l3",
    lesson: [S("Sınavlarda:<br>• Zarın <b>karşılıklı yüzleri</b> (toplamları 7),<br>• Aynada <b>yansıma</b>,<br>• Kâğıt katlayıp delme ve açma,<br>• Şekil döndürme soruları çıkar.<br><b>Taktik:</b> Aynada sağ ile sol yer değiştirir, yukarı ile aşağı değişmez.",
      X("Bir oyun zarının üst yüzünde 2, ön yüzünde 3 görünüyor.", "Zarın alt ve arka yüzlerindeki sayıların toplamı kaçtır?", ["9", "5", "7", "12"], 0,
        "Zarda karşılıklı yüzlerin toplamı 7'dir. Alt yüz: 7 − 2 = 5 · Arka yüz: 7 − 3 = 4 · Toplam: 5 + 4 = 9."))],
    qs: [
      { q: "Duvardaki saat aynada 4.00'ü gösteriyor gibi görünüyor. Saat gerçekte kaçtır?", o: ["8.00", "4.00", "2.00", "10.00"], e: "Aynada sağ ve sol yer değiştirir. Akrep aynada 4'te görünüyorsa gerçekte 8'dedir (4 + 8 = 12)." },
      { q: "Bir oyun zarında karşılıklı yüzlerden birinde 6 varsa diğerinde kaç vardır?", o: ["1", "6", "5", "3"], e: "Zarda karşılıklı yüzlerin toplamı 7'dir: 7 − 6 = 1." }
    ] }
  ];
})(window.SINAVX.X, window.SINAVX.S));

window.EXTRA = window.EXTRA.concat((function (X, S) {
  return [
  // ===================== FEN BİLİMLERİ =====================
  { s: "fen", t: "f1",
    lesson: [S("Sınavlarda:<br>• Dünya'nın <b>katmanlarının</b> özellikleri ve sıralaması,<br>• <b>Dönme ve dolanma</b> hareketlerinin sonuçları,<br>• Fosil, kayaç ve madenlerle ilgili <b>görsel ya da tablo</b> soruları sorulur.<br><b>Taktik:</b> “Dönme → gece–gündüz (1 gün)”, “Dolanma → yıl (365 gün 6 saat)” eşleşmesini ezberle; sorular çoğu zaman bu ikisini karıştırır.",
      X("Elif bir küreyi lambanın karşısında kendi ekseni etrafında çeviriyor. Kürenin lambaya bakan tarafının aydınlık, diğer tarafının karanlık kaldığını görüyor.", "Elif bu etkinlikle hangi olayı modellemiştir?", ["Gece ve gündüzün oluşmasını", "Yılın 365 gün sürmesini", "Ay tutulmasını", "Depremlerin oluşmasını"], 0,
        "Küre kendi ekseni etrafında dönüyor: bu Dünya'nın dönme hareketidir ve gece ile gündüzü oluşturur. Yılın oluşması ise Dünya'nın Güneş etrafında dolanmasıyla ilgilidir."))],
    qs: [
      { q: "Dünya'nın katmanları dıştan içe doğru hangi seçenekte doğru sıralanmıştır?", o: ["Yer kabuğu – Manto – Çekirdek", "Çekirdek – Manto – Yer kabuğu", "Manto – Yer kabuğu – Çekirdek", "Yer kabuğu – Çekirdek – Manto"], e: "En dışta üzerinde yaşadığımız yer kabuğu, ortada manto, en içte çekirdek bulunur." },
      { q: "Bir dağın tepesindeki kayaçların içinde deniz kabuğu fosilleri bulunmuştur. Bu durum bize ne hakkında bilgi verir?", o: ["Bu bölgenin çok eskiden deniz altında olabileceği", "Bölgede yakında deprem olacağı", "Kayaçların kaç kilogram olduğu", "Deniz kabuklarının dağa tırmanabildiği"], e: "Fosiller geçmişte yaşamış canlıların izleridir. Deniz kabuğu fosili, o yerin çok eskiden su altında olabileceğini gösterir." }
    ] },
  { s: "fen", t: "f2",
    lesson: [S("Sınavlarda:<br>• Bir yiyeceğin hangi <b>besin grubunda</b> olduğu,<br>• Besinlerin <b>vücuttaki görevi</b>,<br>• Bir öğünün <b>dengeli</b> olup olmadığı,<br>• Ambalaj üzerindeki bilgileri okuma soruları sorulur.<br><b>Taktik:</b> Enerji → karbonhidrat ve yağ · Büyüme ve onarım → protein · Hastalıklara direnç → vitamin · Kemik ve diş → mineral.",
      X("Ahmet'in öğle yemeği: pilav, makarna ve patates kızartması.", "Ahmet'in öğününü dengeli hâle getirmek için hangisini eklemesi en uygun olur?", ["Izgara köfte ve salata", "Ekmek", "Kek", "Gazlı içecek"], 0,
        "Pilav, makarna ve patates karbonhidrattır. Dengeli bir öğün için protein (köfte) ile vitamin ve mineral (salata) gerekir. Ekmek ve kek yine karbonhidrattır."))],
    qs: [
      { p: "Bir süt kutusunun üzerinde şunlar görülüyor:<br>Son tüketim tarihi geçmemiş · TSE işareti var · Kutu şişmiş", q: "Bu sütü almak isteyen bilinçli bir tüketici ne yapmalıdır?", o: ["Kutu şişmiş olduğu için almamalıdır.", "TSE işareti olduğu için hemen içmelidir.", "Tarihe bakmadan almalıdır.", "Kutuyu açıp tadına bakmalıdır."], e: "Şişmiş ambalaj ürünün bozulmuş olabileceğini gösterir; tarihi geçmemiş olsa bile alınmamalıdır." },
      { q: "Kış aylarında sık sık hastalanan bir çocuğun hangi besinleri daha çok tüketmesi önerilir?", o: ["Meyve ve sebzeler", "Şekerlemeler", "Cips ve kraker", "Gazlı içecekler"], e: "Meyve ve sebzelerde bol vitamin bulunur; vitaminler vücudun hastalıklara karşı direncini artırır." }
    ] },
  { s: "fen", t: "f3",
    lesson: [S("Sınavlarda:<br>• Bir olayda kuvvetin <b>itme mi çekme mi</b> olduğu,<br>• Kuvvetin cisim üzerindeki <b>etkileri</b> (hareket, durma, yön, şekil, hız),<br>• Mıknatısın <b>hangi maddeleri çektiği</b> ve kutupların davranışı sorulur.<br><b>Taktik:</b> Bir olayda birden fazla etki olabilir; metni cümle cümle okuyup her etkiyi işaretle.",
      X("Sena futbol topuna ayağıyla vurdu. Top kale direğine çarpıp başka yöne gitti. Sonra kaleci topu tutarak durdurdu.", "Bu olayda kuvvetin top üzerindeki hangi etkisinden söz edilmemiştir?", ["Topun şeklini kalıcı olarak değiştirmesi", "Topu harekete geçirmesi", "Topun yönünü değiştirmesi", "Hareket eden topu durdurması"], 0,
        "Vuruş topu harekete geçirdi, direk topun yönünü değiştirdi, kaleci topu durdurdu. Topun şeklinin kalıcı olarak değiştiğinden söz edilmiyor."))],
    qs: [
      { q: "Aşağıdaki maddelerden hangisi mıknatıs tarafından çekilir?", o: ["Demir çivi", "Alüminyum folyo", "Bakır tel", "Plastik cetvel"], e: "Mıknatıs demir, nikel ve kobaltı çeker. Alüminyum ve bakır metal oldukları hâlde mıknatısa yapışmaz." },
      { q: "İki mıknatısın N kutupları birbirine yaklaştırılırsa ne olur?", o: ["Birbirlerini iterler.", "Birbirlerini çekerler.", "Hiçbir şey olmaz.", "Mıknatıslık özellikleri kaybolur."], e: "Aynı kutuplar (N–N ya da S–S) birbirini iter, zıt kutuplar (N–S) birbirini çeker." }
    ] },
  { s: "fen", t: "f4",
    lesson: [S("Sınavlarda:<br>• Maddelerin <b>katı, sıvı, gaz</b> hâllerinin özellikleri,<br>• <b>Hâl değişimleri</b> ve ısı alıp verme,<br>• Karışımları <b>ayırma yöntemi</b> seçme,<br>• Isınma ve soğumayla <b>genleşme ve büzülme</b> soruları sorulur.<br><b>Taktik:</b> Ayırma sorusunda maddelerin farkına bak: tanecik büyüklüğü farklıysa eleme, biri mıknatısa çekiliyorsa mıknatıs, biri suda çözünmüşse buharlaştırma.",
      X("Bir kapta kum, demir tozu ve tuz karışımı var.", "Bu karışımdan demir tozunu ayırmak için hangi yöntem kullanılmalıdır?", ["Mıknatısla ayırma", "Eleme", "Buharlaştırma", "Süzme"], 0,
        "Demir tozu mıknatısa çekilir; kum ve tuz çekilmez. Bu yüzden mıknatısla kolayca ayrılır."))],
    qs: [
      { q: "İçi soğuk su dolu bir bardağın dış yüzeyinde su damlacıkları oluşmasının sebebi hangisidir?", o: ["Havadaki su buharının soğuk yüzeyde yoğuşması", "Bardaktaki suyun dışarı sızması", "Bardağın erimesi", "Bardaktaki suyun buharlaşması"], e: "Havadaki su buharı soğuk bardağa değince ısı verir ve sıvı hâle geçer. Bu olaya yoğuşma denir." },
      { q: "Aşağıdakilerden hangisi ısı alarak gerçekleşen bir hâl değişimidir?", o: ["Buzun erimesi", "Suyun donması", "Su buharının yoğuşması", "Erimiş mumun katılaşması"], e: "Erime ve buharlaşma ısı alarak; donma ve yoğuşma ısı vererek gerçekleşir." }
    ] },
  { s: "fen", t: "f5",
    lesson: [S("Sınavlarda:<br>• <b>Doğal ve yapay</b> ışık kaynaklarını ayırma,<br>• <b>Ay'ın</b> ışık kaynağı olmadığı,<br>• <b>Işık ve ses kirliliğinin</b> sonuçları ve önlemleri,<br>• Görmenin nasıl gerçekleştiği sorulur.<br><b>Taktik:</b> “Kendiliğinden ışık veriyor mu?” diye sor. Ay ve ayna ışık kaynağı değildir; ışığı yansıtır.",
      X(null, "Aşağıdakilerden hangisi doğal ışık kaynağı değildir?", ["Ay", "Güneş", "Ateş böceği", "Yıldızlar"], 0,
        "Ay kendiliğinden ışık vermez; Güneş'ten aldığı ışığı yansıtır. Güneş, yıldızlar ve ateş böceği kendi ışığını üretir."))],
    qs: [
      { q: "Gökbilimciler gözlemevlerini neden genellikle şehirlerden uzak yerlere kurarlar?", o: ["Şehir ışıkları gökyüzünü aydınlatıp yıldızları görmeyi zorlaştırdığı için", "Şehirlerde hava hiç bulutlu olmadığı için", "Yıldızlar yalnızca köylerden göründüğü için", "Teleskoplar elektriksiz çalıştığı için"], e: "Şehirlerdeki fazla ve yanlış yöne yapılan aydınlatma (ışık kirliliği) gökyüzünü aydınlatır; sönük yıldızlar görünmez olur." },
      { q: "Aşağıdakilerden hangisi ses kirliliğini azaltmaya yönelik bir davranıştır?", o: ["Kulaklıkla müzik dinlerken sesi kısık tutmak", "Gece yüksek sesle televizyon izlemek", "Trafikte sık sık korna çalmak", "Apartmanda koşup zıplamak"], e: "Yüksek ses hem kulak sağlığına zarar verir hem de çevredekileri rahatsız eder. Sesi kısık tutmak ses kirliliğini azaltır." }
    ] },
  { s: "fen", t: "f6",
    lesson: [S("Sınavlarda:<br>• <b>Bilinçli tüketici</b> davranışları,<br>• Hangi atığın <b>geri dönüştürülebildiği</b>,<br>• <b>Tasarruf</b> ve <b>sürdürülebilirlik</b> örnekleri sorulur.<br><b>Taktik:</b> Doğru davranış genellikle hem doğayı hem aile bütçesini koruyan davranıştır.",
      X(null, "Aşağıdakilerden hangisi bilinçli bir tüketici davranışı değildir?", ["İndirim var diye ihtiyacı olmayan ürünleri almak", "Ürünün son kullanma tarihine bakmak", "Alışverişte fiş istemek", "Alışverişe bez çantayla gitmek"], 0,
        "Bilinçli tüketici ihtiyacı kadar alır. İndirimde olsa bile gereksiz ürün almak israftır."))],
    qs: [
      { q: "Kullanılmış piller neden çöp kutusuna değil atık pil kutusuna atılmalıdır?", o: ["İçlerindeki zararlı maddeler toprağı ve suyu kirlettiği için", "Bütün piller yeniden şarj edilebildiği için", "Çöp kutusuna sığmadıkları için", "Atık pil kutusu daha renkli olduğu için"], e: "Pillerin içindeki maddeler toprağa ve suya karışırsa canlılara zarar verir; bu yüzden ayrı toplanmalıdır." },
      { q: "Bir okulda geri dönüşüm kutularında 30 kg atık kâğıt toplanmıştır. Bunun doğaya en önemli yararı hangisidir?", o: ["Daha az ağaç kesilmesi", "Kâğıtların daha pahalı olması", "Okulun daha kalabalık olması", "Kalemlerin daha uzun dayanması"], e: "Kâğıt ağaçtan üretilir. Atık kâğıtlar yeniden işlenince yeni kâğıt için daha az ağaç kesilir." }
    ] },
  { s: "fen", t: "f7",
    lesson: [S("Sınavlarda:<br>• Basit bir devrede <b>ampulün yanıp yanmayacağı</b>,<br>• Devre elemanlarının <b>görevleri</b>,<br>• Elektriğin <b>güvenli kullanımı</b>,<br>• <b>Yenilenebilir</b> ve yenilenemez enerji kaynakları sorulur.<br><b>Taktik:</b> Ampulün yanması için kesintisiz bir yol gerekir: pil → kablo → ampul → kablo → pil. Anahtar açıksa ya da kablo kopuksa ampul yanmaz.",
      X("Bir devrede pil, ampul, anahtar ve kablolar var. Anahtar kapalı olduğu hâlde ampul yanmıyor.", "Ampulün yanmamasının sebebi aşağıdakilerden hangisi olabilir?", ["Pilin bitmiş olması", "Anahtarın kapalı olması", "Kabloların bakırdan yapılmış olması", "Ampulün camdan yapılmış olması"], 0,
        "Anahtar kapalıyken devre tamamlanır ve ampulün yanması gerekir. Yanmıyorsa enerji kaynağı (pil) bitmiş olabilir. Bakır iyi bir iletkendir; ampulün camı da yanmasına engel değildir."))],
    qs: [
      { q: "Aşağıdakilerden hangisi yenilenebilir enerji kaynağıdır?", o: ["Rüzgâr", "Kömür", "Petrol", "Doğal gaz"], e: "Rüzgâr doğada sürekli oluşur, kullandıkça bitmez. Kömür, petrol ve doğal gaz kullandıkça tükenir." },
      { q: "Aşağıdaki davranışlardan hangisi elektrik açısından tehlikelidir?", o: ["Islak elle prize fiş takmak", "Odadan çıkarken ışığı kapatmak", "Deneyleri pille yapmak", "Prizlere koruyucu kapak takmak"], e: "Su elektriği iletir; ıslak elle elektrikli araçlara dokunmak elektrik çarpmasına neden olabilir." }
    ] },
  { s: "fen", t: "f9",
    lesson: [S("Sınavlarda:<br>• Bir deneyde <b>değiştirilen ve aynı tutulan</b> şeyleri bulma,<br>• <b>Gözlem ile tahmini</b> ayırma,<br>• <b>Güvenilir bilgi kaynağını</b> seçme soruları sorulur.<br><b>Taktik:</b> İyi bir deneyde yalnızca <b>bir şey</b> değiştirilir; geri kalan her şey aynı tutulur.",
      X("Zeynep tuzun suda erime hızını araştırıyor. Bir bardağa soğuk, diğerine sıcak su koyuyor. İki bardağa aynı miktarda tuz ekleyip ikisini de aynı şekilde karıştırıyor.", "Bu deneyde Zeynep'in değiştirdiği şey hangisidir?", ["Suyun sıcaklığı", "Tuzun miktarı", "Karıştırma şekli", "Tuzun cinsi"], 0,
        "Zeynep yalnızca suyun sıcaklığını değiştirmiş; tuz miktarı ve karıştırma aynı tutulmuştur. Böylece erime hızındaki farkın sebebinin sıcaklık olduğunu anlayabilir."))],
    qs: [
      { q: "Aşağıdakilerden hangisi bir gözlemdir?", o: ["Bitkinin yaprakları bugün sararmış.", "Bence bitki yarın kuruyacak.", "Bitki ışıksız kalırsa ölebilir.", "Bu bitki dünyanın en güzel bitkisi."], e: "Gözlem, duyularımızla o anda fark ettiğimiz bilgidir. “Bence”, “-abilir” gibi ifadeler tahmin ya da görüş bildirir." },
      { q: "Ödevi için güvenilir bilgi arayan bir öğrenci hangi kaynağı tercih etmelidir?", o: ["Bir üniversitenin ya da resmî kurumun internet sitesi", "Kimin yazdığı belli olmayan bir sosyal medya paylaşımı", "“Şok, inanılmaz!” başlıklı bir video", "Arkadaşının tahmini"], e: "Yazarı ve kaynağı belli olan, uzman kurumların hazırladığı bilgiler daha güvenilirdir." }
    ] },
  { s: "fen", t: "f8",
    lesson: [
      { h: "📈 Deney Sonuçlarını Okumak", x: "Yeni nesil fen sorularında genellikle bir <b>deney düzeneği</b> ya da <b>sonuç tablosu</b> verilir.<br>1️⃣ Deneyde neyin araştırıldığını bul.<br>2️⃣ Hangi şeyin değiştirildiğine bak.<br>3️⃣ Tablodaki sayıları karşılaştır: Değiştirilen şey arttıkça sonuç artıyor mu, azalıyor mu?<br>4️⃣ Yalnızca tablodaki bilgilere dayanarak sonuç çıkar; denenmemiş bir şey hakkında yorum yapma.", ex: "Su sıcaklığı 10 °C → şeker 60 saniyede eridi · 30 °C → 35 saniyede · 50 °C → 15 saniyede.<br>Sonuç: Su ısındıkça şeker daha hızlı erir.", tip: "“Bu deneyden hangi sonuca ulaşılamaz?” sorularında deneyde hiç denenmemiş bir şeyi anlatan şıkkı ara." },
      S("Yeni nesil fen sorularında deney düzeneği ya da sonuç tablosu verilir ve <b>hangi sonuca ulaşılabileceği</b> sorulur.<br><b>Taktik:</b> Deneyde yalnızca değiştirilen şey hakkında sonuç çıkarabilirsin.",
        X("Aynı büyüklükteki üç bitki iki hafta boyunca farklı miktarda suyla sulanıyor:<br>Bitki A: hiç su → 0 cm uzadı · Bitki B: az su → 4 cm · Bitki C: yeterli su → 9 cm", "Bu deneyden hangi sonuç çıkarılabilir?", ["Bitkiler büyümek için suya ihtiyaç duyar.", "Bitkiler büyümek için ışığa ihtiyaç duyar.", "Bitkiye ne kadar çok su verilirse o kadar iyidir.", "Bitki C en güzel bitkidir."], 0,
          "Yalnızca su miktarı değiştirilmiş ve su arttıkça büyüme artmış. Işık denenmediği için B söylenemez; C aşırı bir genellemedir (fazla su bitkiye zarar verebilir); D ise kişisel görüştür."))],
    qs: [
      { p: "Ece aynı büyüklükteki iki buz küpünden birini güneşe, diğerini gölgeye koyuyor. Güneşteki buz 10 dakikada, gölgedeki 25 dakikada eriyor.", q: "Bu deneyden hangi sonuca ulaşılabilir?", o: ["Daha çok ısı alan buz daha hızlı erir.", "Buz yalnızca güneşte erir.", "Gölgede su donar.", "Buzun rengi erime süresini değiştirir."], e: "Güneşteki buz daha fazla ısı aldığı için daha hızlı erimiştir. Gölgedeki buz da erimiştir; bu yüzden B yanlıştır." },
      { q: "Bir deneyde “Işık bitkilerin büyümesini etkiler mi?” sorusu araştırılıyor. Bu deneyde hangisi mutlaka aynı tutulmalıdır?", o: ["Verilen su miktarı", "Bitkilerin aldığı ışık", "Bitkilerin bulunduğu yerin aydınlığı", "Lambanın açık kaldığı süre"], e: "Araştırılan şey ışık olduğu için yalnızca ışık değiştirilir. Su miktarı, toprak ve saksı aynı tutulmalıdır." }
    ] },
  // ===================== SOSYAL BİLGİLER =====================
  { s: "sos", t: "s1",
    lesson: [S("Sınavlarda:<br>• Kimlik kartındaki <b>bilgiler</b>,<br>• Fiziksel ve kişisel <b>özellikleri ayırma</b>,<br>• <b>Çocuk hakları</b> ve bu hakların çiğnendiği durumlar,<br>• Aile içindeki <b>görev ve sorumluluklar</b> sorulur.<br><b>Taktik:</b> Hak, sahip olduğumuz şeydir (eğitim hakkı); sorumluluk ise yapmamız gerekendir (ödevimi yapmak).",
      X("Kaan çok çalışkandır, satranç oynamayı sever ve resim yapmakta yeteneklidir. Boyu 1 metre 40 santimetredir.", "Bu metinde Kaan'ın hangi özelliği fizikseldir?", ["Boyunun 1 metre 40 santimetre olması", "Çalışkan olması", "Satranç oynamayı sevmesi", "Resim yapmakta yetenekli olması"], 0,
        "Fiziksel özellikler gözle görülebilen, ölçülebilen özelliklerdir (boy, göz rengi). Çalışkanlık, ilgi alanları ve yetenekler kişisel özelliklerdir."))],
    qs: [
      { q: "Aşağıdakilerden hangisi bir çocuğun sorumluluklarındandır?", o: ["Okul eşyalarını düzenli tutmak", "Eğitim almak", "Sağlık hizmetlerinden yararlanmak", "Oyun oynamak"], e: "Eğitim almak, sağlık ve oyun çocuğun haklarıdır. Eşyalarını düzenli tutmak ise yerine getirmesi gereken bir sorumluluktur." },
      { q: "Okula gönderilmeyip tarlada çalıştırılan bir çocuğun hangi hakkı çiğnenmiştir?", o: ["Eğitim hakkı", "Seyahat hakkı", "Oy kullanma hakkı", "Mülkiyet hakkı"], e: "Her çocuğun okula gitme, yani eğitim alma hakkı vardır." }
    ] },
  { s: "sos", t: "s2",
    lesson: [S("Sınavlarda:<br>• Olayları <b>zaman şeridinde</b> sıralama,<br>• <b>Millî ve dinî bayramlar</b>,<br>• <b>Kültürel miras</b> örnekleri (el sanatları, geleneksel oyunlar),<br>• Geçmiş ile bugünü karşılaştırma soruları sorulur.<br><b>Taktik:</b> Zaman şeridinde yıllar soldan sağa doğru büyür: eski olay solda, yeni olay sağdadır.",
      X("Melis'in hayatından olaylar: Okula başladı (2022) · Doğdu (2016) · Kardeşi doğdu (2019) · Yüzme kursuna başladı (2024)", "Bu olaylar eskiden yeniye sıralandığında üçüncü sırada hangisi olur?", ["Okula başlaması", "Kardeşinin doğması", "Yüzme kursuna başlaması", "Doğması"], 0,
        "Sıra: 2016 doğdu → 2019 kardeşi doğdu → 2022 okula başladı → 2024 yüzme kursu. Üçüncü olay okula başlamasıdır."))],
    qs: [
      { q: "Aşağıdakilerden hangisi kültürel mirasımıza örnek değildir?", o: ["Akıllı telefon", "Ebru sanatı", "Halk oyunları", "Kilim dokumacılığı"], e: "Kültürel miras geçmişten bugüne aktarılan değerlerdir. Akıllı telefon yeni bir teknolojik üründür." },
      { q: "Cumhuriyet'in ilanını kutladığımız bayram hangisidir?", o: ["29 Ekim Cumhuriyet Bayramı", "23 Nisan Ulusal Egemenlik ve Çocuk Bayramı", "30 Ağustos Zafer Bayramı", "19 Mayıs Atatürk'ü Anma, Gençlik ve Spor Bayramı"], e: "Cumhuriyet 29 Ekim 1923'te ilan edilmiştir ve her yıl bu tarihte kutlanır." }
    ] },
  { s: "sos", t: "s3",
    lesson: [S("Sınavlarda:<br>• <b>Ana ve ara yönleri</b> bulma, kroki üzerinde yön tarifi,<br>• <b>Güneş</b> ve diğer yöntemlerle yön bulma,<br>• Doğal ve <b>beşerî</b> unsurları ayırma,<br>• <b>Afet anında</b> doğru davranışlar sorulur.<br><b>Taktik:</b> Krokide önce kuzeyi bul (çoğunlukla yukarısı); sağ taraf doğu, sol taraf batıdır.",
      X("Bir krokide okul ortadadır. Park okulun kuzeyinde, kütüphane okulun doğusundadır.", "Parktan kütüphaneye giden biri hangi yöne doğru gider?", ["Güneydoğu", "Kuzeybatı", "Güneybatı", "Kuzeydoğu"], 0,
        "Park okulun kuzeyinde (yukarıda), kütüphane okulun doğusunda (sağda). Parktan kütüphaneye gitmek için hem aşağı (güney) hem sağa (doğu) gidilir: güneydoğu."))],
    qs: [
      { q: "Deprem anında sınıfta bulunan bir öğrencinin yapması gereken davranış hangisidir?", o: ["Sağlam bir sıranın yanında çök, kapan, tutun hareketini yapmak", "Hemen merdivenlerden koşarak inmek", "Pencereye koşup dışarı bakmak", "Asansöre binmek"], e: "Deprem sırasında koşmak tehlikelidir. Sağlam bir eşyanın yanında “Çök – Kapan – Tutun” yapılmalıdır." },
      { q: "Aşağıdakilerden hangisi beşerî (insan yapımı) bir unsurdur?", o: ["Baraj", "Göl", "Dağ", "Akarsu"], e: "Baraj insanlar tarafından yapılmıştır. Göl, dağ ve akarsu doğada kendiliğinden oluşur." }
    ] },
  { s: "sos", t: "s4",
    lesson: [S("Sınavlarda:<br>• <b>Mucit ve buluş</b> eşleştirme,<br>• Bir teknolojik ürünün <b>geçmişten bugüne gelişimi</b>,<br>• İnternette <b>güvenli ve bilinçli</b> davranışlar sorulur.<br><b>Taktik:</b> Güvenlik sorularında doğru cevap çoğunlukla kişisel bilgiyi korumak ve bir büyüğe haber vermektir.",
      X("Bir oyunda tanıştığı biri Ece'ye “Ev adresini ve okulunun adını söylersen sana hediye göndereceğim.” diye mesaj atıyor.", "Ece'nin yapması gereken en doğru davranış hangisidir?", ["Bilgilerini vermeyip durumu ailesine anlatmak", "Hediye almak için adresini vermek", "Yalnızca okulunun adını söylemek", "Mesajı arkadaşlarına göndermek"], 0,
        "Kişisel bilgiler (adres, okul, telefon) tanımadığımız kişilerle paylaşılmaz. Rahatsız edici bir mesaj geldiğinde hemen ailemize ya da öğretmenimize söyleriz."))],
    qs: [
      { q: "Matbaayı geliştiren kişi kimdir?", o: ["Gutenberg", "Thomas Edison", "Graham Bell", "Wright Kardeşler"], e: "Matbaa Gutenberg, ampul Edison, telefon Graham Bell, uçak Wright Kardeşler ile anılır." },
      { q: "“Mektup → telgraf → telefon → e-posta → görüntülü konuşma” sıralaması hangi araçların gelişimini gösterir?", o: ["İletişim araçları", "Ulaşım araçları", "Aydınlatma araçları", "Tarım araçları"], e: "Bu araçların hepsi insanların birbiriyle haberleşmesini sağlar; yani iletişim araçlarıdır." }
    ] },
  { s: "sos", t: "s5",
    lesson: [S("Sınavlarda:<br>• <b>İhtiyaç ve isteği</b> ayırma,<br>• <b>Bütçe</b> hazırlama ve tasarruf,<br>• Yöremizdeki <b>ekonomik faaliyetler</b>,<br>• <b>Tüketici hakları</b> sorulur.<br><b>Taktik:</b> “Bu olmazsa yaşayabilir miyim?” diye sor: yaşayamıyorsan ihtiyaç, yaşayabiliyorsan istektir.",
      X("Arda'nın haftalık harçlığı 200 TL'dir. Okul servisi için 100 TL, kırtasiye için 40 TL ödemesi gerekiyor. Bir de 90 TL'lik bir oyuncak almak istiyor.", "Arda bütçesini doğru planlarsa ne yapmalıdır?", ["Önce ihtiyaçlarını karşılayıp kalan 60 TL'yi oyuncak için biriktirmeye başlamalı", "Önce oyuncağı alıp servisi ödememeli", "Kırtasiye almadan oyuncağı almalı", "Harçlığının hepsini hemen harcamalı"], 0,
        "İhtiyaçlar: 100 + 40 = 140 TL · Kalan: 200 − 140 = 60 TL. 60 TL oyuncağa (90 TL) yetmez; Arda bu parayı biriktirip sonraki hafta oyuncağı alabilir."))],
    qs: [
      { q: "Aşağıdakilerden hangisi bir ihtiyaçtır?", o: ["Kışın sıcak tutan bir mont", "Son model bir oyun konsolu", "Üçüncü bir spor ayakkabı", "Pahalı bir oyuncak"], e: "Mont bizi soğuktan korur, sağlığımız için gereklidir. Diğerleri olmasa da yaşayabileceğimiz isteklerdir." },
      { q: "Aldığı ayakkabının bir hafta sonra söküldüğünü gören bir tüketici, ürünü değiştirebilmek için en çok neye ihtiyaç duyar?", o: ["Fişe ya da faturaya", "Kutusunun rengine", "Mağazanın adresini ezberlemeye", "Ayakkabıyı yıkamaya"], e: "Fiş ya da fatura ürünün o mağazadan alındığını gösterir; değişim ve iade için gereklidir." }
    ] },
  { s: "sos", t: "s6",
    lesson: [S("Sınavlarda:<br>• <b>Millî sembollerimiz</b> (bayrak, İstiklal Marşı),<br>• Okulda ve mahallede <b>demokrasi</b> (seçim, oy, muhtar, belediye başkanı),<br>• Kuralların <b>neden gerekli</b> olduğu sorulur.<br><b>Taktik:</b> Seçimle iş başına gelenleri eşleştir: sınıf → sınıf başkanı · mahalle ya da köy → muhtar · şehir → belediye başkanı.",
      X("Bir sınıfta başkanlık için üç öğrenci aday oldu. Öğrenciler gizli oyla seçim yaptı ve en çok oy alan öğrenci başkan seçildi.", "Bu durum en çok hangisiyle ilgilidir?", ["Demokrasi", "Kültürel miras", "Teknoloji", "Doğal afet"], 0,
        "Aday olmak, oy vermek ve çoğunluğun kararına saygı göstermek demokrasinin temel özellikleridir."))],
    qs: [
      { q: "Bir köyde ya da mahallede halkın oyuyla seçilen yöneticiye ne ad verilir?", o: ["Muhtar", "Vali", "Kaymakam", "Okul müdürü"], e: "Muhtar, mahalle ya da köy halkının seçimle iş başına getirdiği yöneticidir. Vali ve kaymakam atamayla göreve gelir." },
      { q: "İstiklal Marşı'mızın şairi kimdir?", o: ["Mehmet Âkif Ersoy", "Osman Zeki Üngör", "Yunus Emre", "Ziya Gökalp"], e: "İstiklal Marşı'nın şairi Mehmet Âkif Ersoy, bestecisi Osman Zeki Üngör'dür." }
    ] },
  { s: "sos", t: "s7",
    lesson: [S("Sınavlarda:<br>• Türkiye'nin <b>komşuları</b> ve yönleri,<br>• Çevremizdeki <b>denizler</b>,<br>• <b>İhracat ve ithalat</b> kavramları,<br>• <b>Türk Cumhuriyetleri</b> ve başkentleri sorulur.<br><b>Taktik:</b> İhracat → dışarıya satmak · İthalat → içeriye almak.",
      X("Türkiye fındık ve kuru kayısıyı birçok ülkeye satıyor; petrolün büyük kısmını ise başka ülkelerden alıyor.", "Fındık ve kayısı satışı ile petrol alımı için hangi kavramlar kullanılır?", ["Fındık ve kayısı: ihracat · Petrol: ithalat", "Fındık ve kayısı: ithalat · Petrol: ihracat", "İkisi de ihracat", "İkisi de ithalat"], 0,
        "Başka ülkelere ürün satmak ihracat, başka ülkelerden ürün almak ithalattır."))],
    qs: [
      { q: "Aşağıdakilerden hangisi Türkiye'nin kara komşusu değildir?", o: ["Mısır", "İran", "Bulgaristan", "Gürcistan"], e: "Türkiye'nin kara komşuları Yunanistan, Bulgaristan, Gürcistan, Ermenistan, Azerbaycan (Nahçıvan), İran, Irak ve Suriye'dir. Mısır ile kara sınırımız yoktur." },
      { q: "Kazakistan'ın başkenti hangisidir?", o: ["Astana", "Bakü", "Bişkek", "Taşkent"], e: "Kazakistan → Astana, Azerbaycan → Bakü, Kırgızistan → Bişkek, Özbekistan → Taşkent." }
    ] },
  { s: "sos", t: "s9",
    lesson: [S("Sınavlarda:<br>• Olayları <b>tarih sırasına</b> koyma (1919 → 1920 → 1922 → 1923),<br>• Bayramlarımızın <b>hangi olayla</b> ilgili olduğu,<br>• Millî Mücadele <b>kahramanları</b> ve şehirlerimizin unvanları,<br>• Cumhuriyetle gelen <b>yenilikler</b> sorulur.<br><b>Taktik:</b> “Önce Samsun, sonra Meclis, sonra Zafer, en son Cumhuriyet” sırasını aklında tut.",
      X("I. TBMM'nin açılması<br>II. Cumhuriyet'in ilanı<br>III. Mustafa Kemal'in Samsun'a çıkması<br>IV. Büyük Taarruz ve Başkomutanlık Meydan Muharebesi", "Bu olayların eskiden yeniye doğru sıralanışı hangisidir?", ["III – I – IV – II", "I – III – IV – II", "III – IV – I – II", "IV – III – I – II"], 0,
        "Samsun'a çıkış 1919, TBMM'nin açılışı 1920, Büyük Taarruz 1922, Cumhuriyet'in ilanı 1923'tür."))],
    qs: [
      { q: "Şahin Bey önderliğindeki kahramanca savunmasıyla “Gazi” unvanını alan şehrimiz hangisidir?", o: ["Gaziantep", "Kahramanmaraş", "Şanlıurfa", "Erzurum"], e: "Antep, Şahin Bey önderliğindeki savunması nedeniyle Gaziantep adını almıştır. Maraş “Kahraman”, Urfa “Şanlı” unvanını almıştır." },
      { q: "Aşağıdakilerden hangisi Cumhuriyet'in ilanından sonra yapılan yeniliklerden biri değildir?", o: ["TBMM'nin açılması", "Harf İnkılabı", "Soyadı Kanunu", "Kadınlara seçme ve seçilme hakkı verilmesi"], e: "TBMM 23 Nisan 1920'de, yani Cumhuriyet'in ilanından (1923) önce açılmıştır." }
    ] },
  { s: "sos", t: "s8",
    lesson: [
      { h: "🗺️ Görsel ve Tablo Okuma", x: "Yeni nesil sosyal bilgiler sorularında bir <b>harita, kroki, zaman şeridi, tablo ya da afiş</b> verilir.<br>1️⃣ Görselin başlığını ve açıklamasını (lejant) oku.<br>2️⃣ Yön okunu bul; kuzeyin nerede olduğuna bak.<br>3️⃣ Zaman şeridinde olayların arasındaki yılları çıkarma ile hesapla.<br>4️⃣ Şıklardaki her bilgiyi görselde göster; gösteremediğini ele.", ex: "Zaman şeridi: 1919 Samsun → 1920 TBMM → 1923 Cumhuriyet<br>Soru: Samsun'a çıkıştan kaç yıl sonra Cumhuriyet ilan edildi? → 1923 − 1919 = 4 yıl", tip: "Haritada mavi suları, yeşil alçak yerleri, sarı ve kahverengi yüksek yerleri gösterir." },
      S("Yeni nesil sorularda görseldeki bilgileri birbirine bağlamanız istenir.<br><b>Taktik:</b> Önce soruda istenen başlangıç noktasını bul, sonra yönü o noktaya göre belirle.",
        X("<b>Mahalle Krokisi</b> (yukarısı kuzey)<br>Okul ortada · Cami okulun batısında · Pazar yeri okulun güneyinde · Park okulun kuzeydoğusunda", "Okuldan çıkıp parka giden Mert hangi yöne yürür?", ["Kuzeydoğu", "Güneybatı", "Batı", "Güney"], 0,
          "Başlangıç noktası okuldur ve park okulun kuzeydoğusundadır. Cami (batı) ve pazar yeri (güney) soruda istenmeyen yerlerdir."))],
    qs: [
      { p: "<b>Bir Ailenin Aylık Harcamaları</b><table class='dt'><tr><th>Harcama</th><th>TL</th></tr><tr><td>Kira</td><td>8 000</td></tr><tr><td>Mutfak</td><td>6 000</td></tr><tr><td>Fatura</td><td>2 000</td></tr><tr><td>Ulaşım</td><td>1 500</td></tr><tr><td>Eğlence</td><td>500</td></tr></table>", q: "Bu tabloya göre aile en çok hangi alana para harcamaktadır?", o: ["Kira", "Mutfak", "Fatura", "Eğlence"], e: "En büyük tutar 8 000 TL ile kiradır." },
      { p: "Zaman şeridi: 1453 İstanbul'un Fethi · 1919 Millî Mücadele'nin başlaması · 1923 Cumhuriyet'in ilanı", q: "Cumhuriyet'in ilanı İstanbul'un Fethi'nden kaç yıl sonra gerçekleşmiştir?", o: ["470", "466", "4", "1 923"], e: "1923 − 1453 = 470 yıl. 466, Millî Mücadele'nin başlangıcına kadar geçen süredir." }
    ] }
  ];
})(window.SINAVX.X, window.SINAVX.S));

window.EXTRA = window.EXTRA.concat((function (X, S) {
  return [
  // ===================== İNGİLİZCE =====================
  { s: "ing", t: "e1",
    lesson: [S("Sınavlarda:<br>• Bir görsele uygun <b>sınıf kuralını</b> seçme (Don't run! · Be quiet!),<br>• Yazıyla verilen <b>sayıyı</b> bulma (forty-five = 45),<br>• Basit <b>toplama ve çıkarma</b> işlemlerini İngilizce okuma sorulur.<br><b>Taktik:</b> “-teen” (13–19) ile “-ty” (20, 30, 40…) karışır: fourteen = 14, forty = 40.",
      X("📖 Öğretmen sınıfta: “Open your books, please.”", "Öğretmen öğrencilerden ne istiyor?", ["Kitaplarını açmalarını", "Kitaplarını kapatmalarını", "Ayağa kalkmalarını", "Sessiz olmalarını"], 0,
        "“Open” açmak, “books” kitaplar demektir. Kapatmak “close”, ayağa kalkmak “stand up”, sessiz olmak “be quiet” ile söylenir."))],
    qs: [
      { q: "“sixty-three” hangi sayıdır?", o: ["63", "36", "73", "16"], e: "sixty = 60, three = 3 → 63. “-ty” onlukları gösterir." },
      { q: "Kütüphanede gürültü yapan bir öğrenciye hangi kural hatırlatılır?", o: ["Be quiet!", "Stand up!", "Open the door!", "Raise your hand!"], e: "“Be quiet!” “Sessiz ol!” demektir." }
    ] },
  { s: "ing", t: "e2",
    lesson: [S("Sınavlarda:<br>• Ülke ile <b>milliyet</b> eşleştirme (Japan → Japanese),<br>• “Where are you from?” sorusuna <b>doğru cevap</b>,<br>• Kısa bir tanıtım metnini anlama sorulur.<br><b>Taktik:</b> Ülke sorulursa “I'm from + ülke”, milliyet sorulursa “I'm + milliyet” kullanılır.",
      X("Hi! My name is Kenji. I'm from Japan. I live in Tokyo.", "Kenji'nin milliyeti nedir?", ["Japanese", "Japan", "Chinese", "Tokyo"], 0,
        "Ülke Japan, milliyet Japanese'dir. Tokyo bir şehirdir. “Japan” ülke adıdır, milliyet değil."))],
    qs: [
      { q: "“Where are you from?” sorusuna hangisi doğru bir cevaptır?", o: ["I'm from Turkey.", "I'm ten years old.", "I'm fine, thanks.", "My name is Ali."], e: "“Nerelisin?” sorusunun cevabı “I'm from + ülke” şeklindedir." },
      { q: "Germany ülkesinden olan birinin milliyeti hangisidir?", o: ["German", "Germanish", "Germany", "Germen"], e: "Germany (Almanya) → German (Alman)." }
    ] },
  { s: "ing", t: "e3",
    lesson: [S("Sınavlarda:<br>• Tabloya bakarak <b>kim neyi yapabilir</b> (can / can't),<br>• Bir hayvanın ya da kişinin özelliğine uygun <b>sıfat</b>,<br>• <b>Zıt anlamlı</b> sıfatlar (tall – short) sorulur.<br><b>Taktik:</b> ✔ işareti → can · ✘ işareti → can't.",
      X("Tablo:<br>Ela → swim ✔ · ride a bike ✘<br>Can → swim ✘ · ride a bike ✔", "Tabloya göre hangisi doğrudur?", ["Ela can swim but she can't ride a bike.", "Can can swim.", "Ela can ride a bike.", "Can can't ride a bike."], 0,
        "Ela yüzebilir (✔) ama bisiklet süremez (✘). Diğer şıklar tabloyla çelişiyor."))],
    qs: [
      { q: "“A giraffe is ___ .” cümlesini en iyi tamamlayan sıfat hangisidir?", o: ["tall", "short", "slow", "small"], e: "Zürafa çok uzun boyludur: tall." },
      { q: "“fast” kelimesinin zıt anlamlısı hangisidir?", o: ["slow", "strong", "happy", "big"], e: "fast (hızlı) ↔ slow (yavaş)." }
    ] },
  { s: "ing", t: "e4",
    lesson: [S("Sınavlarda:<br>• <b>Günlerin sırası</b> (after / before),<br>• Bir kişinin <b>günlük rutinini</b> anlatan metin,<br>• <b>Saat</b> sorma ve söyleme sorulur.<br><b>Taktik:</b> Monday'den başlayarak günleri sırayla say; “the day after Tuesday” Salı'dan sonraki gün demektir.",
      X("I get up at seven o'clock. I have breakfast at half past seven. I go to school at eight o'clock.", "Bu kişi kahvaltıyı saat kaçta yapıyor?", ["7.30", "7.00", "8.00", "8.30"], 0,
        "“have breakfast” kahvaltı yapmak, “half past seven” yediyi yarım geçe yani 7.30 demektir."))],
    qs: [
      { q: "What day comes after Wednesday?", o: ["Thursday", "Tuesday", "Friday", "Monday"], e: "Wednesday (çarşamba) → Thursday (perşembe)." },
      { q: "“I play football in my free time.” cümlesinin anlamı nedir?", o: ["Boş zamanımda futbol oynarım.", "Okulda futbol oynamam.", "Futbol izlemeyi severim.", "Her sabah futbol oynarım."], e: "“free time” boş zaman, “play football” futbol oynamak demektir." }
    ] },
  { s: "ing", t: "e5",
    lesson: [S("Sınavlarda:<br>• Bir işi tarif eden cümleye uygun <b>meslek</b>,<br>• Havaya uygun <b>kıyafet</b> (rainy → raincoat),<br>• Yiyecek ve içecek <b>tercihleri</b> (like / don't like) sorulur.<br><b>Taktik:</b> Meslek sorularında anahtar kelimeyi bul: hospital → doctor/nurse · school → teacher · farm → farmer.",
      X("She works in a hospital. She helps sick people.", "Bu kişinin mesleği hangisi olabilir?", ["Doctor", "Pilot", "Farmer", "Chef"], 0,
        "“hospital” hastane, “sick people” hasta insanlar demektir. Hastanede hastalara yardım eden kişi doktordur."))],
    qs: [
      { q: "“It's snowy and cold today.” Bu havada hangisini giymek uygundur?", o: ["a coat and boots", "shorts and a T-shirt", "a swimsuit", "sunglasses and sandals"], e: "Karlı ve soğuk havada mont (coat) ve bot (boots) giyilir." },
      { q: "“I don't like milk.” cümlesinin anlamı hangisidir?", o: ["Sütü sevmem.", "Sütü çok severim.", "Süt içmek istiyorum.", "Süt satın aldım."], e: "“don't like” sevmemek demektir." }
    ] },
  // ===================== DİN KÜLTÜRÜ =====================
  { s: "ing", t: "e6",
    lesson: [S("Sınavlarda:<br>• İki rengi <b>karıştırınca</b> hangi rengin oluştuğu,<br>• Bir arkadaşın <b>dış görünüşünü</b> anlatan cümleyi resimle eşleştirme (long / short / curly / straight hair),<br>• Basit deney <b>yönergelerini</b> anlama (mix, fold, cut) sorulur.<br><b>Taktik:</b> “has got” sahip olmayı anlatır: “He has got blue eyes.” → Mavi gözleri var.",
      X("My best friend is Elif. She is tall. She has got long, straight hair and brown eyes. She wears glasses.", "Elif'i anlatan resimde hangisi olmalıdır?", ["Uzun boylu, uzun düz saçlı, gözlüklü bir kız", "Kısa boylu, kıvırcık saçlı bir kız", "Uzun boylu, kısa saçlı, mavi gözlü bir kız", "Gözlüksüz, sarı saçlı bir kız"], 0,
        "tall = uzun boylu · long, straight hair = uzun, düz saç · brown eyes = kahverengi göz · wears glasses = gözlük takıyor."))],
    qs: [
      { q: "“Mix red and white. What color is it?”", o: ["Pink", "Purple", "Orange", "Green"], e: "Kırmızı + beyaz = pembe (pink)." },
      { q: "“He has got short, curly hair.” cümlesinin anlamı hangisidir?", o: ["Onun kısa, kıvırcık saçı var.", "Onun uzun, düz saçı var.", "O kısa boylu ve kıvırcıktır.", "Onun saçı yok."], e: "short = kısa · curly = kıvırcık · hair = saç." }
    ] },
  { s: "din", t: "d1",
    lesson: [S("Sınavlarda:<br>• Bir duruma uygun <b>dinî ifadeyi</b> seçme (Elhamdülillah, İnşallah, Maşallah…),<br>• <b>Temizlik, şükür ve sağlıklı beslenme</b> ile ilgili davranışlar sorulur.<br><b>Taktik:</b> Gelecekte yapılacak bir iş → İnşallah · Güzel bir şey görünce → Maşallah · Bir işe başlarken → Bismillah · Nimete karşılık → Elhamdülillah.",
      X("Zehra hafta sonu dedesini ziyaret etmeyi planlıyor ve “Cumartesi dedemi ziyaret edeceğim, …” diyor.", "Zehra'nın sözünü tamamlayan en uygun ifade hangisidir?", ["İnşallah", "Maşallah", "Geçmiş olsun", "Afiyet olsun"], 0,
        "Gelecekte yapmayı planladığımız işler için “Allah izin verirse” anlamına gelen “İnşallah” deriz."))],
    qs: [
      { q: "Yemeğini bitiren bir çocuğun, verilen nimet için söylemesi en uygun ifade hangisidir?", o: ["Elhamdülillah", "İnşallah", "Estağfurullah", "Maşallah"], e: "“Elhamdülillah” “Hamd Allah'a mahsustur” demektir; nimetlere şükrederken söylenir." },
      { q: "Aşağıdakilerden hangisi sağlıklı beslenmeye uygun bir davranış değildir?", o: ["Doyduğu hâlde yemeye devam etmek", "Yemeğe başlarken besmele çekmek", "Yemekten önce ellerini yıkamak", "Meyve ve sebze yemek"], e: "Doyduktan sonra yemeye devam etmek israftır ve sağlığa zarar verir." }
    ] },
  { s: "din", t: "d4",
    lesson: [S("Sınavlarda:<br>• Allah'ın <b>yarattıklarından</b> O'nu tanıma,<br>• <b>Dua</b> etmenin anlamı,<br>• <b>Kelime-i Tevhit</b> ve <b>Kelime-i Şehadet</b>'in anlamı sorulur.<br><b>Taktik:</b> Tevhit “Allah'tan başka ilah yoktur” der; Şehadet buna “şahitlik ederim” ifadesini ekler.",
      X("Ali gökyüzündeki yıldızları, mevsimlerin değişmesini ve vücudunun mükemmel çalışmasını düşündü.", "Ali'nin bu düşünceleri en çok hangisini anlamasına yardım eder?", ["Evrendeki düzenin bir yaratıcısı olduğunu", "Yıldızların sayısını", "Mevsimlerin adlarını", "Vücudun kaç kemikten oluştuğunu"], 0,
        "Evrendeki düzen, uyum ve güzellikler insana bunları yaratan Allah'ı düşündürür."))],
    qs: [
      { q: "Kelime-i Tevhit'in anlamı aşağıdakilerden hangisidir?", o: ["Allah'tan başka ilah yoktur, Muhammed O'nun elçisidir.", "Allah her şeyi bilir.", "Allah'a şükürler olsun.", "Allah izin verirse."], e: "Kelime-i Tevhit, Allah'ın bir olduğunu ve Hz. Muhammed'in O'nun peygamberi olduğunu bildirir." },
      { q: "Dua ile ilgili aşağıdakilerden hangisi doğrudur?", o: ["Her zaman ve her dilde dua edilebilir.", "Yalnızca camide dua edilebilir.", "Dua yalnızca sabah edilir.", "Dua yalnızca büyükler içindir."], e: "Dua, Allah ile kurulan bir bağdır; her yerde, her zaman ve her dilde yapılabilir." }
    ] },
  { s: "din", t: "d5",
    lesson: [S("Sınavlarda:<br>• Peygamberlerin <b>çocuklara, topluma, çevreye</b> karşı davranışları,<br>• Peygamberlerin <b>çalışmayı</b> sevmesi ve meslekleri,<br>• Bir olaydan çıkarılacak <b>ders</b> sorulur.<br><b>Taktik:</b> Peygamberlerin davranışları bize örnektir; soruda anlatılan davranışın hangi değeri gösterdiğine bak.",
      X("Hz. Muhammed yolda karşılaştığı çocuklara önce kendisi selam verir, onlarla şakalaşır ve onların gönlünü alırdı.", "Bu davranış en çok hangisini gösterir?", ["Peygamberimizin çocukları sevdiğini", "Peygamberimizin ticaretle uğraştığını", "Peygamberimizin ağaç diktiğini", "Peygamberimizin çok seyahat ettiğini"], 0,
        "Çocuklara selam vermek, onlarla ilgilenmek ve gönüllerini almak onları sevdiğini gösterir."))],
    qs: [
      { q: "“Kıyamet kopacağını bilseniz bile elinizdeki fidanı dikin.” anlamındaki söz en çok hangi değerle ilgilidir?", o: ["Çevreyi korumak ve ağaç dikmek", "Hızlı yürümek", "Erken uyumak", "Çok konuşmak"], e: "Bu söz ağaç dikmenin ve doğayı korumanın ne kadar değerli olduğunu anlatır." },
      { q: "Peygamberlerin bir meslekle uğraşıp kendi emekleriyle geçinmeleri bize hangi mesajı verir?", o: ["Çalışmak değerlidir.", "Çalışmaya gerek yoktur.", "Yalnızca zenginler çalışmalıdır.", "Meslek seçmek önemsizdir."], e: "Peygamberler çobanlık, ticaret, demircilik gibi işlerle uğraşmıştır; helal kazanç için çalışmak değerlidir." }
    ] },
  { s: "din", t: "d6",
    lesson: [S("Sınavlarda bir olay anlatılır ve hangi <b>ahlaki değerin</b> (adalet, sabır, yardımseverlik, dürüstlük) örneklendiği sorulur.<br><b>Taktik:</b> Herkese hakkını vermek → adalet · Zorluğa katlanıp vazgeçmemek → sabır · İhtiyaç sahibine destek → yardımseverlik.",
      X("Ece pastayı kardeşleriyle paylaşırken herkese eşit büyüklükte dilim kesti.", "Ece'nin bu davranışı hangi değere örnektir?", ["Adalet", "Sabır", "Cömertlik", "Tasarruf"], 0,
        "Herkese eşit pay vermek, yani hakkını vermek adalettir."))],
    qs: [
      { q: "Selim, satranç turnuvasında üst üste yenildiği hâlde pes etmedi; her gün çalışmaya devam etti. Selim'in davranışı hangi değere örnektir?", o: ["Sabır", "Adalet", "Misafirperverlik", "Saygı"], e: "Zorluklar karşısında vazgeçmeden emek vermeye devam etmek sabırdır." },
      { q: "Fatiha Suresi ile ilgili hangisi doğrudur?", o: ["Kur'an-ı Kerim'in ilk suresidir.", "Kur'an-ı Kerim'in son suresidir.", "Yalnızca bayramlarda okunur.", "Bir peygamberin adıdır."], e: "Fatiha, Kur'an-ı Kerim'in ilk suresidir; namazın her rekâtında okunur." }
    ] },
  { s: "din", t: "d7",
    lesson: [S("Sınavlarda:<br>• <b>Kişisel haklar</b> ve başkalarının haklarına saygı,<br>• <b>Mahremiyet</b>e uygun davranışlar,<br>• Allah'a, ailemize ve çevremize karşı <b>sorumluluklarımız</b> sorulur.<br><b>Taktik:</b> Başkasının eşyasını, odasını, telefonunu izinsiz kullanmak hak ihlalidir.",
      X("Mert ablasının odasına girmeden önce kapıyı çalıp izin istedi.", "Mert'in bu davranışı hangi kavramla ilgilidir?", ["Mahremiyete saygı", "Tasarruf", "Yardımlaşma", "Temizlik"], 0,
        "Başkalarının özel alanına izinsiz girmemek mahremiyete saygıdır."))],
    qs: [
      { q: "Aşağıdakilerden hangisi insanlara karşı sorumluluklarımızdan biridir?", o: ["Verdiğimiz sözü tutmak", "Başkasının defterini izinsiz almak", "Sırayı beklemeden öne geçmek", "Arkadaşıyla alay etmek"], e: "Sözünde durmak insanlara karşı sorumluluğumuzdur; diğerleri başkalarının hakkını çiğneyen davranışlardır." },
      { q: "Arkadaşının günlüğünü izinsiz okumak hangi hakkın çiğnenmesidir?", o: ["Özel hayatın gizliliği", "Oyun hakkı", "Sağlık hakkı", "Eğitim hakkı"], e: "Günlük kişiye özeldir; izinsiz okumak özel hayatın gizliliğine aykırıdır." }
    ] },
  { s: "din", t: "d2",
    lesson: [S("Sınavlarda:<br>• Hz. Muhammed'in <b>ailesi</b> (annesi, babası, dedesi, amcası),<br>• Ona verilen <b>“Muhammedü'l-Emin”</b> (güvenilir Muhammed) lakabı,<br>• Hayatından çıkarılacak <b>dersler</b> sorulur.<br><b>Taktik:</b> Anne Âmine · Baba Abdullah · Dede Abdülmuttalip · Amca Ebu Talip · Süt anne Halime.",
      X("Mekkeliler Kâbe'nin onarımı sırasında Hacerülesved taşını yerine kimin koyacağı konusunda anlaşamadılar ve Hz. Muhammed'in hakemliğine başvurdular.", "Mekkelilerin onun kararına güvenmesinin en önemli sebebi hangisidir?", ["Dürüst ve güvenilir biri olarak tanınması", "Mekke'nin en zengin kişisi olması", "Çok güçlü olması", "Mekke'nin yöneticisi olması"], 0,
        "Hz. Muhammed gençliğinden beri dürüstlüğü ile tanınır, “Muhammedü'l-Emin” yani “güvenilir Muhammed” diye anılırdı."))],
    qs: [
      { p: "• Medine'de Mescid-i Nebevi'nin yapılması<br>• Hira Mağarası'nda ilk vahyin gelmesi<br>• Süt annesi Halime'nin yanında kalması<br>• Mekke'den Medine'ye hicret edilmesi", q: "Hz. Muhammed'in hayatındaki bu olaylar oluş sırasına göre dizildiğinde <b>üçüncü sırada</b> hangisi yer alır?", o: ["Mekke'den Medine'ye hicret edilmesi", "Hira Mağarası'nda ilk vahyin gelmesi", "Medine'de Mescid-i Nebevi'nin yapılması", "Süt annesi Halime'nin yanında kalması"], e: "Sıra şöyledir: çocukken Halime'nin yanında kaldı, 610'da ilk vahiy geldi, 622'de Medine'ye hicret etti, Medine'ye varınca Mescid-i Nebevi yapıldı. Mescit Medine'de olduğu için hicretten sonra yapılmıştır." },
      { q: "Babasını doğmadan önce kaybeden Hz. Muhammed'i annesinin vefatından sonra kim yanına almıştır?", o: ["Dedesi Abdülmuttalip", "Amcası Ebu Leheb", "Süt annesi Halime", "Eşi Hz. Hatice"], e: "Annesi vefat edince dedesi Abdülmuttalip yanına aldı; dedesi de vefat edince amcası Ebu Talip ona baktı." }
    ] },
  { s: "din", t: "d3",
    lesson: [S("Sınavlarda:<br>• Kur'an-ı Kerim ile ilgili <b>temel bilgiler</b> (ilk vahiy, sure ve ayet),<br>• Bir davranışın hangi <b>güzel ahlak</b> özelliğine örnek olduğu sorulur.<br><b>Taktik:</b> Kur'an-ı Kerim'in ilk inen ayetleri “Oku!” emriyle başlar; bu da okumaya ve öğrenmeye verilen önemi gösterir.",
      X("Kur'an-ı Kerim'in ilk inen ayetleri “Oku!” emriyle başlar.", "Bu durum en çok neyin önemini gösterir?", ["İlim öğrenmenin ve okumanın", "Yemek yemenin", "Uyumanın", "Oyun oynamanın"], 0,
        "İlk emrin “Oku!” olması, İslam'da bilgi öğrenmeye ve okumaya verilen önemi gösterir."))],
    qs: [
      { q: "Kur'an-ı Kerim'in bölümlerine ne ad verilir?", o: ["Sure", "Hadis", "Dua", "Sünnet"], e: "Kur'an-ı Kerim surelerden, sureler de ayetlerden oluşur." },
      { q: "Market kasasında fazla para üstü verildiğini fark eden Kerem, parayı hemen geri verdi. Kerem'in davranışı hangi güzel ahlak özelliğine örnektir?", o: ["Dürüstlük", "Cömertlik", "Sabır", "Misafirperverlik"], e: "Kendisine ait olmayan parayı geri vermek dürüstlüktür." }
    ] }
  ];
})(window.SINAVX.X, window.SINAVX.S));

// Veri ve Tablolar: çizilmiş sütun grafiği, çetele, sıklık tablosu ve şekil grafiği soruları (çizim: data-grafik.js).
// d: 1 kolay, 2 orta, 3 zor. Yeni sorular bu listenin SONUNA eklenir.
window.EXTRA = window.EXTRA.concat((function (G) {
  var kuslar = ["Ördek", "Kaz", "Kuğu"];
  function mini(no, s) { return G.sutun({ no: no, kucuk: true, adim: 2, v: kuslar.map(function (k, i) { return [k, s[i]]; }) }); }
  return [
  { s: "mat", t: "m9",
    qs: [
      { d: 1, p: G.sutun({ ad: "Barınaktaki Hayvanlar", y: "Hayvan sayısı", adim: 2, v: [["Kedi", 14], ["Köpek", 10], ["Tavşan", 6], ["Kuş", 8]] }),
        q: "Sütun grafiğine göre barınakta hangi hayvandan 8 tane vardır?", o: ["Kuş", "Tavşan", "Köpek", "Kedi"],
        e: "Soldaki sayılardan 8'i bul ve çizgiyi sağa doğru izle: Tam 8 çizgisinde biten sütun kuş sütunudur. Tavşan 6, köpek 10, kedi 14 tanedir." },
      { d: 2, p: G.sutun({ ad: "Sınıfların Diktiği Fidanlar", y: "Fidan sayısı", adim: 5, v: [["4-A", 20], ["4-B", 40], ["4-C", 30], ["4-D", 15]] }),
        q: "En çok fidan diken sınıf, en az fidan diken sınıftan kaç fidan fazla dikmiştir?", o: ["25", "10", "15", "55"],
        e: "En uzun sütun 4-B (40), en kısa sütun 4-D (15). “Kaç fazla?” dendiği için çıkarırız: 40 − 15 = 25. 10, en çok diken iki sınıfın farkıdır; 55 ise toplamdır." },
      { d: 2, p: G.sutun({ ad: "Toplanan Atık Piller", y: "Pil sayısı", adim: 10, v: [["Pazartesi", 20], ["Salı", 35], ["Çarşamba", 15], ["Perşembe", 30]] }),
        q: "Sütun grafiğine göre salı günü kaç atık pil toplanmıştır?", o: ["35", "30", "31", "40"],
        e: "Salı sütunu 30 ile 40 çizgilerinin tam ortasında bitiyor. İki çizginin arası 10 olduğu için yarısı 5'tir: 30 + 5 = 35. Sütun bir çizgide bitmiyorsa aradaki değeri düşünmelisin." },
      { d: 2, p: G.sutun({ ad: "Aylara Göre Yağmurlu Günler", y: "Gün sayısı", adim: 3, v: [["Eylül", 6], ["Ekim", 9], ["Kasım", 12], ["Aralık", 15]] }),
        q: "Bu dört ayda toplam kaç gün yağmur yağmıştır?", o: ["42", "14", "27", "36"],
        e: "6 + 9 + 12 + 15 = 42 gün. Eksendeki sayılar 3'er artıyor. Çizgileri sayıp 2 + 3 + 4 + 5 = 14 bulan, her çizginin 3 günü gösterdiğini unutmuş olur." },
      { d: 3, p: "Bir sınıftaki 28 öğrencinin her biri piknik için yalnızca bir yiyecek seçti. Emre grafikte tost sütununu çizmeyi unuttu." + G.sutun({ ad: "Piknik İçin Seçilen Yiyecekler", y: "Öğrenci sayısı", adim: 2, v: [["Gözleme", 10], ["Pide", 6], ["Tost", null], ["Poğaça", 4]] }),
        q: "Tostu kaç öğrenci seçmiştir?", o: ["8", "12", "18", "20"],
        e: "Önce çizilen sütunları topla: 10 + 6 + 4 = 20 öğrenci. Sonra sınıfın tamamından çıkar: 28 − 20 = 8. 20, tostu seçenler değil diğer yiyecekleri seçenlerdir." },
      { d: 3, p: "Okul kermesinde kurabiyenin tanesi 5 TL, limonatanın bardağı 4 TL, kekin dilimi 10 TL, ayranın bardağı 3 TL'dir." + G.sutun({ ad: "Kermeste Satılan Yiyecek ve İçecekler", y: "Satış sayısı", adim: 5, v: [["Kurabiye", 30], ["Limonata", 40], ["Kek", 25], ["Ayran", 35]] }),
        q: "Kermeste en çok para hangisinin satışından kazanılmıştır?", o: ["Kek", "Limonata", "Kurabiye", "Ayran"],
        e: "Satış sayısını fiyatla çarp: Kurabiye 30 × 5 = 150 TL · Limonata 40 × 4 = 160 TL · Kek 25 × 10 = 250 TL · Ayran 35 × 3 = 105 TL. En uzun sütun limonatanın ama en çok para kekten kazanılmıştır." },
      { d: 2, p: "<b>Otoparktaki Arabaların Renkleri</b>" + G.tablo(["Renk", "Çetele"], [["Beyaz", G.cetele(13)], ["Siyah", G.cetele(9)], ["Kırmızı", G.cetele(6)], ["Gri", G.cetele(11)]]),
        q: "Çetele tablosuna göre beyaz arabalar kırmızı arabalardan kaç tane fazladır?", o: ["7", "4", "6", "19"],
        e: "Çetelede her grup 5'i gösterir. Beyaz: 5 + 5 + 3 = 13 · Kırmızı: 5 + 1 = 6 · Fark: 13 − 6 = 7. Gruptaki çapraz çizgiyi saymayı unutma, o da bir arabadır." },
      { d: 1, p: "Zeynep bir zarı 15 kez attı ve gelen sayıları yazdı:<br><b>4, 2, 3, 5, 3, 1, 6, 3, 2, 4, 3, 6, 2, 3, 5</b>",
        q: "Zeynep bu verilerle bir sıklık tablosu hazırlarsa 3 sayısının karşısına ne yazmalıdır?", o: ["5", "3", "4", "15"],
        e: "Sıklık tablosuna o verinin kaç kez tekrarlandığı yazılır. Listede 3 sayısı 5 kez geçiyor. 15 ise bütün atışların sayısıdır. Sayarken her 3'ün üstünü çizersen karıştırmazsın." },
      { d: 2, p: "<b>Bir Dükkânda Satılan Bisikletler</b> (🚲 = 5 bisiklet)<br>Nisan: 🚲🚲<br>Mayıs: 🚲🚲🚲🚲<br>Haziran: ?",
        q: "Haziran ayında 30 bisiklet satıldığına göre grafikte haziranın karşısına kaç tane 🚲 çizilmelidir?", o: ["6", "25", "30", "150"],
        e: "Her 🚲 5 bisikleti gösterir. 30'un içinde kaç tane 5 olduğunu buluruz: 30 ÷ 5 = 6 şekil. 30 × 5 = 150 bulan, bölmek yerine çarpmıştır." },
      { d: 3, p: "<b>Bir Çiftlikte Toplanan Yumurtalar</b><br>Pazartesi: 🥚🥚🥚🥚<br>Salı: 🥚🥚🥚<br>Çarşamba: 🥚🥚🥚🥚🥚<br><small>Her 🥚 eşit sayıda yumurtayı gösterir.</small>",
        q: "Bu üç günde toplam 96 yumurta toplandığına göre salı günü kaç yumurta toplanmıştır?", o: ["24", "8", "32", "40"],
        e: "Önce şekilleri say: 4 + 3 + 5 = 12. Bir şeklin değeri: 96 ÷ 12 = 8 yumurta. Salı: 3 × 8 = 24. 8 yalnızca bir şeklin değeridir; 32 pazartesi, 40 çarşamba toplanan yumurtadır." },
      { d: 2, p: "<b>Göldeki Kuşlar</b>" + G.tablo(["Kuş", "Sayı"], [["Ördek", 8], ["Kaz", 4], ["Kuğu", 6]]) + '<span class="grafik4">' + mini(1, [8, 6, 4]) + mini(2, [4, 8, 6]) + mini(3, [8, 4, 6]) + mini(4, [6, 4, 8]) + "</span>",
        q: "Tablodaki verilere uygun çizilen sütun grafiği hangisidir?", o: ["3. grafik", "1. grafik", "2. grafik", "4. grafik"],
        e: "Ördek 8, kaz 4, kuğu 6 olmalı: En uzun sütun ördek, en kısa sütun kaz, ortanca sütun kuğudur. Üçü birden yalnızca 3. grafikte doğrudur. 1. grafikte ördek doğru ama kaz ile kuğu yer değiştirmiştir." },
      { d: 3, p: "Mert, arkadaşlarının bir günde içtiği su miktarını tabloya yazdı, sonra grafiğini çizdi." + G.tablo(["Öğrenci", "Bardak"], [["Elif", 8], ["Ali", 4], ["Ayşe", 9], ["Emre", 5]]) + G.sutun({ ad: "Bir Günde İçilen Su", y: "Bardak sayısı", adim: 2, v: [["Elif", 8], ["Ali", 4], ["Ayşe", 9], ["Emre", 6]] }),
        q: "Mert grafikte hangi arkadaşının sütununu yanlış çizmiştir?", o: ["Emre", "Ayşe", "Ali", "Elif"],
        e: "Tabloda Emre 5 bardak içmiştir ama grafikteki sütunu 6 çizgisinde bitiyor; 4 ile 6'nın ortasında bitmeliydi. Ayşe'nin sütunu 8 ile 10'un ortasında, yani 9'dadır ve doğrudur." }
    ] }
  ];
})(window.GRAFIK));

// MEB SB.4.3.4 (hava olayları, resimli grafik) ve SB.4.3.5 (yer şekilleri, nüfus) kazanımları.
// Nüfus bilgileri: TÜİK, Adrese Dayalı Nüfus Kayıt Sistemi 2025 sonuçları.
window.EXTRA = window.EXTRA.concat((function (G, X, S) {
  return [
  { s: "sos", before: "s4", topic: { key: "s10", name: "Yer Şekilleri, Nüfus ve Hava Olayları", emoji: "⛰️",
    lesson: [
      { h: "⛰️ Yer Şekilleri", x: "Yeryüzü her yerde düz değildir. Yüksek, alçak, düz ya da çukur yerlere <b>yer şekilleri</b> denir.<br>• <b>Dağ</b>: Çevresine göre çok yüksek, yamaçları eğimli yerdir.<br>• <b>Ova</b>: Çevresine göre <b>alçakta</b> kalan geniş düzlüktür.<br>• <b>Plato</b>: Akarsuların derin vadilerle yardığı, <b>yüksekte</b> kalan düzlüktür.<br>• <b>Vadi</b>: Akarsuyun açtığı, iki yanı yamaç olan uzun çukurluktur.", ex: G.yerSekli() + "Dağ: Ağrı Dağı (ülkemizin en yüksek dağı) · Ova: Konya Ovası, Çukurova · Plato: Haymana Platosu · Vadi: Ihlara Vadisi", tip: "Ova ile plato karışmasın: İkisi de düzdür. <b>Ova alçakta, plato yüksekte</b> kalır." },
      { h: "🎨 Haritadaki Renkler Ne Anlatır?", x: "Yer şekillerini görmek için <b>fiziki haritaya</b> bakarız. Renkler o yerin <b>yüksekliğini</b> anlatır:<br>🟩 <b>Yeşil</b>: alçak yerler<br>🟨 <b>Sarı</b>: biraz daha yüksek yerler<br>🟫 <b>Kahverengi</b>: yüksek yerler, dağlar<br>🟦 <b>Mavi</b>: deniz, göl, akarsu", ex: "Haritada Çukurova yeşil, Doğu Anadolu'nun büyük bölümü kahverengidir. Demek ki Çukurova alçakta, Doğu Anadolu yüksektedir.", tip: "Fiziki haritada yeşil <b>orman demek değildir</b>. Yeşil, o yerin alçak olduğunu gösterir." },
      { h: "👨‍👩‍👧‍👦 Nüfus Nedir?", x: "Bir yerde yaşayan insanların sayısına <b>nüfus</b> denir. Köyün, ilçenin, ilin ve ülkenin nüfusu vardır.<br>• Türkiye'nin nüfusu <b>86 milyondan fazladır</b>.<br>• Nüfusu en kalabalık ilimiz <b>İstanbul</b>, en az olan ilimiz <b>Bayburt</b>'tur.<br>Ülkemizde nüfus bilgilerini <b>TÜİK</b> (Türkiye İstatistik Kurumu) açıklar.", ex: "2025 sonunda İstanbul'da yaklaşık 15 milyon 750 bin, Bayburt'ta yaklaşık 83 bin kişi yaşıyordu.", tip: "Nüfus her yıl değişir: Doğumlar ve gelenler nüfusu artırır, ölümler ve gidenler azaltır." },
      { h: "🏙️ Bazı Yerler Neden Kalabalık?", x: "<b>Nüfusu artıran nedenler:</b><br>• İş bulma imkânının çok olması (fabrika, liman, turizm)<br>• Düz ve verimli topraklar<br>• Kolay ulaşım<br>• Okul ve hastanelerin çokluğu<br><b>Nüfusu azaltan nedenler:</b><br>• Yüksek ve engebeli arazi<br>• Çok soğuk ya da çok kurak hava<br>• İş imkânının az olması", ex: "Köyde iş bulamayan bir ailenin şehre taşınması <b>göç</b>tür. Köyün nüfusu azalır, şehrin nüfusu artar.", tip: "Yaşadığın yeri düşün: Kalabalık mı, tenha mı? Bunun nedeni ne olabilir?" },
      { h: "🚜 Yer Şekilleri Hayatımızı Etkiler", x: "• <b>Ovalarda</b> tarım kolaydır, yol yapmak kolaydır. Bu yüzden şehirlerin çoğu düz yerlerde kurulur.<br>• <b>Dağlık yerlerde</b> tarım alanı azdır; hayvancılık, arıcılık ve kış turizmi yapılabilir. Yol yapmak zordur; tünel ve köprü gerekir.<br>• <b>Akarsu vadileri</b> yolların geçmesini kolaylaştırır.", ex: "Doğu Karadeniz'de arazi çok engebelidir. Bu yüzden köylerde evler genellikle birbirinden uzaktır.", tip: "" },
      { h: "🌦️ Hava Olayları", x: "Hava her gün değişebilir. <b>Yağmur, kar, dolu, rüzgâr, sis, fırtına</b> birer hava olayıdır.<br>• <b>Dolu</b>: Buz taneleri hâlinde yağan yağıştır.<br>• <b>Sis</b>: Yere yakın bulut gibidir, uzağı görmeyi zorlaştırır.<br>• <b>Fırtına</b>: Çok kuvvetli rüzgârdır.<br>Sıcaklık <b>termometre</b> ile ölçülür. Hava tahminlerini <b>Meteoroloji Genel Müdürlüğü</b> yapar.", ex: "“Yarın kuvvetli rüzgâr bekleniyor.” uyarısını duyan kişi balkondaki saksıları içeri almalıdır.", tip: "Deprem bir hava olayı <b>değildir</b>; yerin altındaki hareketlerden oluşur." },
      { h: "📊 Resimli Hava Grafiği", x: "Havayı gözlemleyip sonuçları <b>resimli grafikle</b> gösterebiliriz:<br>1️⃣ Her gün <b>aynı saatte</b> havaya bak.<br>2️⃣ Gördüğünü simgeyle not et (☀️ ☁️ 🌧️ ❄️).<br>3️⃣ Ay sonunda her simgeyi say.<br>4️⃣ Grafiği çiz ve <b>bir simgenin kaç günü gösterdiğini</b> yaz.", ex: "<b>Ocak Ayında Hava</b> (her simge 3 gün)<br>Güneşli: ☀️☀️ → 2 × 3 = 6 gün<br>Karlı: ❄️❄️❄️❄️ → 4 × 3 = 12 gün", tip: "Simgeleri saymak yetmez! Simge sayısını, bir simgenin gösterdiği gün sayısıyla <b>çarp</b>." },
      S("Sınavlarda:<br>• Anlatılan <b>yer şeklini tanıma</b>,<br>• Fiziki haritada <b>renklerin anlamı</b>,<br>• Bir yerin <b>neden kalabalık ya da tenha</b> olduğu,<br>• <b>Tablo ve resimli grafik</b> okuma sorulur.<br><b>Taktik:</b> Grafikte önce açıklamayı oku, bir simge kaç günü gösteriyor?",
        X("<b>Bir Ayın Hava Durumu</b> (her simge 2 gün)<br>Güneşli: ☀️☀️☀️☀️☀️<br>Yağmurlu: 🌧️🌧️🌧️", "Bu ayda güneşli gün sayısı, yağmurlu gün sayısından kaç fazladır?", ["4", "2", "8", "16"], 0,
          "Güneşli: 5 × 2 = 10 gün. Yağmurlu: 3 × 2 = 6 gün. Fark: 10 − 6 = 4. Yalnızca simgeleri sayan 5 − 3 = 2 bulur ve yanılır.")),
      { h: "📘 Sınavda Böyle Sorulur: MEB Tarzı", x: "Okul sınavlarında kısa bir durum anlatılır, senden <b>çıkarım yapman</b> istenir.<br><b>Taktik:</b> Metindeki ipucu kelimelerin altını çiz: “alçak”, “geniş”, “düz”…", ex: X("Zeynep'in yaşadığı yer denizden çok az yüksektedir. Çevresi geniş ve dümdüz tarlalarla kaplıdır.", "Zeynep'in yaşadığı yer, fiziki haritada hangi renkle gösterilir?", ["Yeşil", "Sarı", "Kahverengi", "Mavi"], 0, "Alçak yerler yeşil ile gösterilir. Tarla sarı olsa bile haritada renk ürünü değil yüksekliği anlatır."), tip: "" },
      { h: "🏆 Sınavda Böyle Sorulur: Bursluluk Tarzı", x: "Bursluluk sınavlarında sık sık <b>I, II, III</b> diye numaralı bilgiler verilir.<br><b>Taktik:</b> Her bilgiyi tek tek doğru mu diye sına, yanına ✓ ya da ✗ koy. Şıklara en son bak.", ex: X("Bir ayın havasını grafikle göstermek isteyen Mert şunları yapıyor:<br>I. Her gün aynı saatte havayı gözlemliyor.<br>II. Yalnızca güneşli günleri yazıyor.<br>III. Grafiğe bir simgenin kaç günü gösterdiğini ekliyor.", "Mert'in yaptıklarından hangileri doğrudur?", ["I ve III", "Yalnız I", "I ve II", "II ve III"], 0, "Gözlem düzenli yapılmalı (I ✓), simgenin değeri yazılmalıdır (III ✓). Yalnızca güneşli günler yazılırsa öteki hava olayları görülmez (II ✗)."), tip: "" },
      { h: "🏛️ Sınavda Böyle Sorulur: Proje Okulu Tarzı", x: "Proje okulu sınavlarında <b>birkaç adımlı</b> sorular sorulur. Bir sonucu bulmadan ötekine geçemezsin.<br><b>Taktik:</b> Her adımın sonucunu kenara yaz.", ex: X("K ilçesinin nüfusu 24 000'dir. L ilçesinin nüfusu K'nin yarısı kadardır. M ilçesinin nüfusu ise L'den 3 000 fazladır.", "Üç ilçenin toplam nüfusu kaçtır?", ["51 000", "39 000", "63 000", "36 000"], 0, "L: 24 000 ÷ 2 = 12 000. M: 12 000 + 3 000 = 15 000. Toplam: 24 000 + 12 000 + 15 000 = 51 000. M'yi 3 000 sanan 39 000, 3 000'i K'ye ekleyen 63 000 bulur."), tip: "" }
    ],
    qs: [
      { d: 1, q: "Çevresine göre çok yüksek olan ve yamaçları eğimli yer şekline ne denir?", o: ["Dağ", "Ova", "Vadi", "Plato"], e: "Çevresinden çok yüksek ve eğimli yerler dağdır. Plato da yüksektedir ama üstü düzdür." },
      { d: 1, q: "Bir çiftçi, tarlasını “Çevresine göre alçakta, geniş ve dümdüz bir yerde.” diye anlatıyor. Tarla hangi yer şeklindedir?", o: ["Ova", "Plato", "Dağ", "Vadi"], e: "Alçakta kalan geniş düzlüklere ova denir. Plato da düzdür ama yüksekte kalır." },
      { d: 3, p: "Elif'in dedesinin köyü geniş bir düzlüktedir. Köyün kenarına kadar yürüyen Elif, çok aşağıda, derin bir vadinin içinden akan ırmağı gördü.", q: "Köy hangi yer şeklinin üzerinde kurulmuştur?", o: ["Plato", "Ova", "Vadi", "Dağ"], e: "Düzlük yüksekte kalmış ve bir akarsu onu derince yarmış: Bu bir platodur. Ova olsaydı akarsu çok aşağıda değil, düzlüğün hemen yanında akardı. Vadi, ırmağın aktığı çukurdur." },
      { d: 2, p: "İki yanım dik yamaç,<br>Ortamdan ırmak akar.<br>Beni bu su oymuştur,<br>Dağlar üstümden bakar.", q: "Bu dörtlükte kendini anlatan yer şekli hangisidir?", o: ["Vadi", "Ova", "Plato", "Dağ"], e: "Akarsuyun oyarak açtığı, iki yanı yamaç olan uzun çukurluk vadidir. “Dağlar üstümden bakar” dizesi, konuşanın dağ olmadığını gösterir." },
      { d: 2, p: G.yerSekli(true), q: "Şekilde 4 numara ile gösterilen yer şekli hangisidir?", o: ["Ova", "Plato", "Vadi", "Dağ"], e: "4 numara alçakta kalan geniş düzlüktür, yani ovadır. 1 dağ, 2 yüksekteki düzlük olan plato, 3 ise akarsuyun aktığı vadidir." },
      { d: 1, q: "Fiziki haritada yeşil renk neyi gösterir?", o: ["Alçak yerleri", "Ormanlık yerleri", "Kalabalık yerleri", "Yağışlı yerleri"], e: "Fiziki haritada renkler yüksekliği anlatır, yeşil alçak yerler içindir. Yeşili orman sanmak en sık yapılan hatadır." },
      { d: 2, p: "Bir fiziki haritada Gülköy yeşil, Sarıtepe sarı, Kayalı ise koyu kahverengi ile boyanmış yerdedir.", q: "Bu yerlerin alçaktan yükseğe doğru sıralanışı hangisidir?", o: ["Gülköy – Sarıtepe – Kayalı", "Kayalı – Sarıtepe – Gülköy", "Sarıtepe – Gülköy – Kayalı", "Gülköy – Kayalı – Sarıtepe"], e: "Yeşil en alçak, sarı daha yüksek, koyu kahverengi en yüksek yerleri gösterir. Soruda alçaktan yükseğe istendiğine dikkat et." },
      { d: 2, p: "<b>Mert:</b> Ülkemizin yüksek dağlarının nerede olduğunu bulacağım.<br><b>Zeynep:</b> Ankara'nın komşu illerini bulacağım.", q: "Mert ve Zeynep sırasıyla hangi haritaları kullanmalıdır?", o: ["Fiziki harita – Siyasi harita", "Siyasi harita – Fiziki harita", "Fiziki harita – Fiziki harita", "Siyasi harita – Siyasi harita"], e: "Dağlar fiziki haritada, il sınırları siyasi haritada gösterilir. “Sırasıyla” dendiği için önce Mert'in haritası yazılmalıdır." },
      { d: 1, q: "“Nüfus” kelimesinin anlamı hangisidir?", o: ["Bir yerde yaşayan insan sayısı", "Bir yerin deniz seviyesinden yüksekliği", "Bir yerdeki ev ve bina sayısı", "Bir yerin başka yerlere uzaklığı"], e: "Nüfus, bir yerde yaşayan insanların sayısıdır. Ev sayısı nüfus değildir, çünkü her evde farklı sayıda insan yaşar." },
      { d: 1, q: "Türkiye'de nüfusu en kalabalık olan il hangisidir?", o: ["İstanbul", "Ankara", "İzmir", "Konya"], e: "En kalabalık ilimiz İstanbul'dur. Ankara başkenttir ama nüfusta ikinci sıradadır. Konya ise yüzölçümü en büyük ilimizdir." },
      { d: 3, p: "<b>Dört İlçenin Nüfusu</b>" + G.tablo(["İlçe", "Nüfus"], [["K", "12 400"], ["L", "21 600"], ["M", "8 900"], ["N", "3 150"]]), q: "Tabloya göre aşağıdakilerden hangisi doğrudur?", o: ["L'nin nüfusu, M ile N'nin toplamından fazladır.", "K'nin nüfusu, L'nin nüfusundan fazladır.", "Nüfusu en az olan ilçe M'dir.", "K, M ve N'nin toplamı L'den azdır."], e: "M + N = 8 900 + 3 150 = 12 050, L ise 21 600. K, M ve N'nin toplamı 12 400 + 8 900 + 3 150 = 24 450 eder, bu L'den fazladır. En az nüfus N'dedir." },
      { d: 2, q: "Aşağıdakilerden hangisi bir yerin nüfusunun kalabalık olmasının nedenlerinden biri <b>olamaz</b>?", o: ["Arazinin çok yüksek ve engebeli olması", "Fabrikaların ve iş yerlerinin çok olması", "Kara, deniz ve demir yollarının geçmesi", "Hastane ve okulların yeterli olması"], e: "Yüksek ve engebeli arazide tarım, yol ve ev yapmak zordur, bu yüzden nüfus genellikle azdır. Soruda “olamaz” dendiğine dikkat et." },
      { d: 3, p: "<b>1. yer:</b> Geniş bir ovadadır. Fabrikaları vardır, içinden demir yolu geçer.<br><b>2. yer:</b> Sarp dağların arasındadır. Kışın yolları sık sık kapanır.", q: "Bu iki yerin nüfusu için hangisi beklenir?", o: ["1. yer daha kalabalıktır, çünkü iş ve ulaşım kolaydır.", "2. yer daha kalabalıktır, çünkü dağlarda tarım kolaydır.", "2. yer daha kalabalıktır, çünkü kışın ulaşım kolaydır.", "İki yer eşittir, çünkü yer şekilleri nüfusu etkilemez."], e: "Düz arazi, iş ve ulaşım imkânı insanları çeker. Dağlarda tarım alanı azdır, kapanan yollar da yaşamı zorlaştırır." },
      { d: 2, q: "Bir köyde yaşayan pek çok aile iş bulmak için şehre taşınıyor. Bu durumun sonucu hangisidir?", o: ["Köyün nüfusu azalır, şehrin nüfusu artar.", "Köyün nüfusu artar, şehrin nüfusu azalır.", "Hem köyün hem şehrin nüfusu azalır.", "Köyün de şehrin de nüfusu değişmez."], e: "Bu bir göçtür. Gidenler köyün nüfusundan eksilir, şehrin nüfusuna eklenir." },
      { d: 3, p: "<b>Bir Köyün Nüfusu</b>" + G.tablo(["Yıl", "Nüfus"], [["2005", 640], ["2015", 420], ["2025", 210]]), q: "Bu tabloya bakılarak hangisi söylenebilir?", o: ["Köyden başka yerlere göç edilmiş olabilir.", "Köyün nüfusu her on yılda 220 kişi azalmıştır.", "Köyde yeni fabrikalar açıldığı kesindir.", "Köyün nüfusu 2005'ten sonra artmıştır."], e: "Nüfus sürekli azalmış, bunun nedeni göç olabilir. İlk on yılda 640 − 420 = 220, ikinci on yılda 420 − 210 = 210 kişi azalmıştır; iki azalma eşit değildir." },
      { d: 2, q: "Geniş, sulak ve verimli bir ovada kurulan köyde en çok hangi geçim kaynağının görülmesi beklenir?", o: ["Tarım", "Kış turizmi", "Madencilik", "Dağcılık"], e: "Düz, sulak ve verimli topraklar tarıma çok uygundur. Kış turizmi ve dağcılık yüksek, dağlık yerlerde yapılır." },
      { d: 1, q: "Aşağıdakilerden hangisi bir hava olayı <b>değildir</b>?", o: ["Deprem", "Dolu", "Sis", "Kar"], e: "Deprem, yerin altındaki hareketlerden oluşur. Dolu, sis ve kar ise havada gerçekleşen olaylardır." },
      { d: 1, p: "Ayşe sabah pencereden baktığında karşıdaki okulu bile göremedi. Yoldaki sürücüler farlarını yakmış, çok yavaş gidiyordu. Yağmur ya da kar yağmıyordu.", q: "Bu sabah hangi hava olayı yaşanmaktadır?", o: ["Sis", "Dolu", "Fırtına", "Kar"], e: "Sis, yere yakın bulut gibidir ve uzağı görmeyi zorlaştırır. Metinde yağış olmadığı söylendiği için dolu ve kar olamaz." },
      { d: 1, p: "<b>Bir Haftalık Hava Gözlemi</b>" + G.tablo(["Gün", "Hava"], [["Pazartesi", "☀️"], ["Salı", "☀️"], ["Çarşamba", "☁️"], ["Perşembe", "🌧️"], ["Cuma", "🌧️"], ["Cumartesi", "🌧️"], ["Pazar", "☁️"]]), q: "Bu hafta en çok hangi hava durumu görülmüştür?", o: ["Yağmurlu", "Güneşli", "Bulutlu", "Karlı"], e: "Yağmurlu 3 gün, güneşli 2 gün, bulutlu 2 gün. En çok yağmurlu gün vardır." },
      { d: 2, p: "<b>Nisan Ayında Hava</b> (her simge 2 günü gösterir)<br>Güneşli: ☀️☀️☀️☀️☀️☀️<br>Bulutlu: ☁️☁️☁️☁️☁️<br>Yağmurlu: 🌧️🌧️🌧️🌧️", q: "Nisan ayında güneşli gün sayısı, yağmurlu gün sayısından kaç fazladır?", o: ["4", "2", "8", "20"], e: "Güneşli: 6 × 2 = 12 gün. Yağmurlu: 4 × 2 = 8 gün. Fark: 12 − 8 = 4. 2 bulan yalnızca simgeleri saymış, 20 bulan ise toplamıştır." },
      { d: 3, p: "Can, 30 gün süren kasım ayında havayı gözlemledi. Her gün güneşli, bulutlu ya da yağmurluydu.<br><b>Kasım Ayında Hava</b> (her simge 3 günü gösterir)<br>Güneşli: ☀️☀️☀️☀️<br>Bulutlu: ☁️☁️☁️☁️<br>Yağmurlu: ?", q: "Can, yağmurlu günler için grafiğe kaç simge çizmelidir?", o: ["2", "6", "8", "22"], e: "Güneşli 4 × 3 = 12, bulutlu 4 × 3 = 12 gün: Toplam 24 gün. Yağmurlu gün: 30 − 24 = 6. Her simge 3 gün olduğu için 6 ÷ 3 = 2 simge çizilir. 6, simge sayısı değil gün sayısıdır." },
      { d: 2, q: "Emre, mart ayında en çok hangi hava olayının görüldüğünü bulmak istiyor. Hangisini yapması en doğrudur?", o: ["Ay boyunca her gün havayı gözlemleyip not almak", "Ayın yalnızca ilk günü havaya bakmak", "Arkadaşlarına en sevdikleri havayı sormak", "Yalnızca yağmurlu günleri aklında tutmak"], e: "Doğru sonuç için gözlem düzenli yapılmalı ve her gün kaydedilmelidir. Bir günün havası bütün ayı anlatmaz." },
      { d: 3, p: "<b>Beş Günlük Hava</b>" + G.tablo(["Gün", "Hava", "Sıcaklık"], [["Pazartesi", "☀️", "12 °C"], ["Salı", "☀️", "15 °C"], ["Çarşamba", "☁️", "9 °C"], ["Perşembe", "🌧️", "6 °C"], ["Cuma", "❄️", "1 °C"]]), q: "Tabloya göre hangisi doğrudur?", o: ["Salıdan sonra sıcaklık her gün düşmüştür.", "En sıcak gün pazartesidir.", "Beş günün hepsinde yağış olmuştur.", "Yağmurlu gün, karlı günden daha soğuktur."], e: "Salı 15, çarşamba 9, perşembe 6, cuma 1 derece: Her gün düşmüş. En sıcak gün salıdır. Yağış yalnızca perşembe ve cuma günü vardır." },
      { d: 2, q: "Meteoroloji, “Öğleden sonra fırtına bekleniyor.” uyarısı yapıyor. Buna göre hangisi en doğru davranıştır?", o: ["Balkondaki saksıları içeri almak", "Ağacın altında oyun oynamak", "Uçurtma uçurmaya gitmek", "Pencereleri açık bırakmak"], e: "Fırtına çok kuvvetli rüzgârdır, hafif eşyaları uçurabilir ve dalları kırabilir. Saksıları içeri almak kazaları önler." },
      // --- MEB tarzı: kısa durum, doğru-yanlış, eşleştirme
      { d: 2, p: "Köyümüz yüksek dağların arasındadır. Tarlalarımız küçük ve eğimlidir. Halkın çoğu hayvancılıkla geçinir. Gençler iş bulmak için şehre gidiyor.", q: "Bu metne göre köyle ilgili hangisi <b>söylenemez</b>?", o: ["Nüfusu her yıl hızla artmaktadır.", "Arazisi engebelidir.", "Şehre göç vermektedir.", "Tarım alanları azdır."], e: "Gençler şehre gittiğine göre nüfusun hızla artması beklenmez. Diğer üç bilgiyi metindeki “dağların arasında”, “şehre gidiyor” ve “küçük tarlalar” sözleri destekler." },
      { d: 2, p: "( ) Ova, alçakta kalan geniş düzlüktür.<br>( ) Fiziki haritada yeşil renk ormanları gösterir.<br>( ) Göç alan yerin nüfusu artar.", q: "Bu cümleler doğru ise “D”, yanlış ise “Y” yazılırsa sıralama nasıl olur?", o: ["D – Y – D", "D – D – D", "Y – D – D", "D – Y – Y"], e: "Birinci ve üçüncü cümle doğrudur. İkinci cümle yanlıştır: Yeşil, ormanı değil alçak yerleri gösterir." },
      { d: 1, q: "Hangi eşleştirme <b>yanlıştır</b>?", o: ["Dolu – Çok kuvvetli rüzgâr", "Sis – Uzağı görmeyi zorlaştırır", "Termometre – Sıcaklığı ölçer", "Vadi – Akarsuyun açtığı çukurluk"], e: "Dolu, buz taneleri hâlinde yağan yağıştır. Çok kuvvetli rüzgâra fırtına denir." },
      // --- Bursluluk tarzı: öncüllü, grafikli
      { d: 2, p: "I. Verimli ve düz toprakların olması<br>II. Kışın yolların uzun süre kapanması<br>III. Büyük bir limanın bulunması<br>IV. Arazinin sarp ve kayalık olması", q: "Bunlardan hangileri bir yerin nüfusunu <b>artıran</b> nedenlerdendir?", o: ["I ve III", "I ve II", "II ve IV", "III ve IV"], e: "Verimli topraklar tarım, liman ise iş ve ulaşım imkânı sağlar; insanlar buralara yerleşir. Kapanan yollar ve sarp arazi yaşamı zorlaştırır." },
      { d: 3, p: "Bu ilçelerden biri sarp dağların arasındadır, fabrikası yoktur ve kışın yolları kapanır." + G.sutun({ ad: "Dört İlçenin Nüfusu", y: "Nüfus (bin kişi)", adim: 10, v: [["K", 40], ["L", 25], ["M", 5], ["N", 30]] }), q: "Anlatılan ilçenin, grafikteki hangi ilçe olması beklenir?", o: ["M", "L", "N", "K"], e: "Dağlık, işi az ve ulaşımı zor yerlerde nüfus genellikle azdır. Grafikte nüfusu en az olan ilçe 5 bin kişiyle M'dir." },
      { d: 3, p: "<b>Kasım Ayında Hava</b>" + G.tablo(["Hava", "Gün"], [["Güneşli", 15], ["Bulutlu", 10], ["Yağmurlu", 5]]) + "Elif bu tabloyu, her simge <b>5 günü</b> gösterecek biçimde resimli grafiğe çevirecek.", q: "Elif'in grafiği hangisi olmalıdır?", o: ["☀️☀️☀️ · ☁️☁️ · 🌧️", "☀️☀️☀️ · ☁️ · 🌧️🌧️", "☀️☀️ · ☁️☁️☁️ · 🌧️", "☀️☀️☀️☀️☀️ · ☁️☁️ · 🌧️"], e: "Gün sayılarını 5'e böl: 15 ÷ 5 = 3 güneş, 10 ÷ 5 = 2 bulut, 5 ÷ 5 = 1 yağmur simgesi. Beş güneş çizen, simge sayısıyla bir simgenin değerini karıştırmıştır." },
      { d: 3, p: "Fiziki haritada A noktası yeşil, B noktası koyu kahverengidir. Buna göre:<br>I. B noktası A noktasından daha yüksektedir.<br>II. A noktasında tarım yapmak daha kolay olabilir.<br>III. A noktasında orman, B noktasından daha fazladır.", q: "Yalnızca haritadaki renklere bakılarak hangileri söylenebilir?", o: ["I ve II", "Yalnız I", "II ve III", "I, II ve III"], e: "Koyu kahverengi yüksek, yeşil alçak yerdir (I ✓). Alçak yerlerde tarım genellikle daha kolaydır (II ✓). Fiziki haritada yeşil ormanı göstermez, bu yüzden III söylenemez." },
      // --- Proje okulu tarzı: çok adımlı, mantık ve karar
      { d: 3, p: "• Taşlı köyü, Çamlı köyünden daha yüksektedir.<br>• Yaylabaşı köyü, Çamlı'dan alçakta ama Dereli'den yüksektedir.", q: "Dört köyden hangisinin fiziki haritada en koyu kahverengi yerde olması beklenir?", o: ["Taşlı", "Yaylabaşı", "Çamlı", "Dereli"], e: "Yüksekten alçağa sıralarsak: Taşlı – Çamlı – Yaylabaşı – Dereli. En koyu kahverengi en yüksek yerdir, yani Taşlı. “Yaylabaşı” adı yüksek bir yeri düşündürür ama verilen bilgilere göre karar vermelisin." },
      { d: 3, p: "Bir köyün nüfusu yılbaşında 850 idi. O yıl köyde 12 bebek doğdu, 8 kişi öldü. 45 kişi köyden şehre taşındı, 20 kişi de köye yerleşti.", q: "Yıl sonunda köyün nüfusu kaç olmuştur?", o: ["829", "809", "825", "871"], e: "Doğanlar ve gelenler eklenir, ölenler ve gidenler çıkarılır: 850 + 12 − 8 − 45 + 20 = 829. Gelenleri unutan 809, doğum ve ölümü unutan 825 bulur." },
      { d: 3, p: "4-B sınıfı piknik günü seçiyor. Yağış olmayacak, sıcaklık en az 18 °C olacak ve rüzgâr hafif esecek." + G.tablo(["Gün", "Hava", "Sıcaklık", "Rüzgâr"], [["Salı", "☀️", "21 °C", "Kuvvetli"], ["Çarşamba", "☁️", "19 °C", "Hafif"], ["Perşembe", "🌧️", "20 °C", "Hafif"], ["Cuma", "☀️", "14 °C", "Hafif"]]), q: "Üç koşula birden uyan gün hangisidir?", o: ["Çarşamba", "Salı", "Perşembe", "Cuma"], e: "Salı rüzgâr kuvvetli, perşembe yağmur var, cuma hava 14 °C ile soğuk. Çarşamba bulutlu ama yağış yok; üç koşula da uyar. Güneşli olması koşul değildi." },
      { d: 3, p: "Can, 30 gün boyunca havayı gözlemleyip resimli grafik çizdi ama bir simgenin kaç günü gösterdiğini yazmayı unuttu.<br>Güneşli: ☀️☀️☀️☀️<br>Bulutlu: ☁️☁️☁️<br>Yağmurlu: 🌧️🌧️🌧️<br><small>Her simge eşit sayıda günü gösterir.</small>", q: "Buna göre kaç gün hava güneşli olmuştur?", o: ["12", "3", "4", "9"], e: "Önce simgeleri say: 4 + 3 + 3 = 10. Bir simge: 30 ÷ 10 = 3 gün. Güneşli: 4 × 3 = 12 gün. 3, bir simgenin değeridir; 9 ise bulutlu günlerin sayısıdır." }
    ] } }
  ];
})(window.GRAFIK, window.SINAVX.X, window.SINAVX.S));
