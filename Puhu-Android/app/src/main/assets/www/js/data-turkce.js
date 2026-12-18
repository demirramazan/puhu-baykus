// Türkçe — 4. sınıf. Her sorunun ilk şıkkı doğru cevaptır (uygulama şıkları karıştırır).
window.SUBJECTS = window.SUBJECTS || [];
(function () {
  var P1 = "Ormanda yaşayan küçük sincap Fıstık, kış gelmeden önce çok çalıştı. Her gün ceviz ve fındık toplayıp onları ağaç kovuğuna sakladı. Arkadaşı tavşan ise bütün sonbahar boyunca oyun oynadı. Kar yağınca tavşanın hiç yiyeceği yoktu. Fıstık, üşüyen arkadaşını evine çağırdı ve yiyeceklerini onunla paylaştı.";
  var P2 = "Ankara, Türkiye'nin başkentidir. 13 Ekim 1923'te başkent olmuştur. Şehirde Anıtkabir, Ankara Kalesi ve pek çok müze bulunur. Her yıl binlerce öğrenci, Atatürk'ü ziyaret etmek için Anıtkabir'e gelir.";
  var P3 = "Deniz her sabah erkenden kalkar. Önce yatağını toplar, sonra kahvaltısını yapar. Çantasını bir gün önceden hazırladığı için okula giderken hiç acele etmez. Öğretmeni, Deniz'in derslere her zaman hazırlıklı geldiğini söyler.";
  var P4 = "<i>Damla damla birikir,<br>Göl olur, deniz olur.<br>Azar azar okursan<br>Bilgin her gün çoğalır.</i>";
  var P5 = "Bal arıları çok çalışkan böceklerdir. Bir arı, çiçeklerden topladığı nektarı kovana taşır. Kovanda binlerce arı birlikte yaşar ve her birinin ayrı bir görevi vardır. Kimi arılar kovanı temizler, kimileri yavrulara bakar, kimileri de kovanı korur. Arılar bal yapmanın yanında bitkilerin çoğalmasına da yardım eder. Bu yüzden arıları korumak doğayı korumak demektir.";

  SUBJECTS.push({
    key: "tr", name: "Türkçe", emoji: "📖", color: "#EF476F",
    topics: [
      {
        key: "t1", name: "Okuduğunu Anlama", emoji: "🧐",
        lesson: [
          { h: "📌 Konu", x: "Metnin <b>neyden bahsettiğidir</b>; \"Bu metin ne hakkında?\" sorusunun cevabıdır. Konu genellikle <b>birkaç kelimeyle</b> söylenir ve metindeki bütün cümleler bu konuyla ilgilidir.<br><b>Nasıl bulunur?</b><br>1️⃣ Metinde en çok sözü edilen varlık ya da olay hangisi?<br>2️⃣ Her cümle neyi anlatıyor? Cümlelerin ortak noktasını bul.<br>3️⃣ Yalnızca bir cümlede geçen bir ayrıntı konu olamaz.", ex: "<span class=\"ex-p\">Kutup ayıları kalın kürkleri ve derilerinin altındaki yağ tabakası sayesinde dondurucu soğuğa dayanır. Geniş pençeleri, karda batmadan yürümelerini sağlar. İyi birer yüzücü oldukları için buzdan buza yüzerek avlanırlar.</span><b>Soru:</b> Bu metnin konusu nedir?<span class=\"ex-o\">A) Kutup ayılarının yüzmesi<br>B) Kutup ayılarının soğuğa uyum sağlayan özellikleri<br>C) Kutuplardaki buzullar<br>D) Kutup ayılarının avları</span>✅ <b>Cevap:</b> B<span class=\"ex-w\">💬 Kürk, yağ tabakası, geniş pençeler, yüzme… Her cümle kutup ayısının soğuk ortamda nasıl yaşadığını anlatıyor. \"Yüzmesi\" ve \"avları\" yalnızca son cümlede geçen ayrıntılardır; buzullardan ise hiç söz edilmiyor.</span>", tip: "Bir şık seçince kendine sor: \"Metnin bütün cümleleri bunu mu anlatıyor?\" Cevap evetse doğru konuyu buldun." },
          { h: "💡 Ana Fikir (Ana Düşünce)", x: "Yazarın metinle bize <b>vermek istediği mesajdır</b>. Genellikle bir öğüt ya da ders içerir ve <b>bir cümleyle</b> söylenir.<br><b>Nasıl bulunur?</b><br>1️⃣ Metni sonuna kadar oku.<br>2️⃣ Kendine sor: <b>\"Yazar bana ne öğretmek istiyor?\"</b><br>3️⃣ Cevap metnin tamamını kapsamalı; tek bir olayı anlatan cümle ana fikir olamaz.<br>4️⃣ Hikâyelerde ana fikir çoğu zaman sonda, kahramanın ne öğrendiğinde saklıdır.", ex: "<span class=\"ex-p\">Mert, yeni bisikletini sürmeye çalışırken defalarca düştü. Dizleri sıyrıldı ama vazgeçmedi. Babası her düştüğünde ona cesaret verdi. Bir hafta sonra Mert, mahallede bisiklet süren en usta çocuklardan biri olmuştu.</span><b>Soru:</b> Bu metnin ana fikri hangisidir?<span class=\"ex-o\">A) Bisiklet sürmek tehlikelidir.<br>B) Mert'in dizleri sıyrıldı.<br>C) Vazgeçmeden çalışan kişi sonunda başarır.<br>D) Babalar çocuklarını çok sever.</span>✅ <b>Cevap:</b> C<span class=\"ex-w\">💬 Bu metnin konusu \"Mert'in bisiklet sürmeyi öğrenmesi\"dir; ana fikir ise bu olaydan çıkan derstir. B şıkkı metinde geçen bir ayrıntıdır, A ve D ise metnin anlatmak istediği şey değildir.</span>", tip: "Ana fikir şıkkı genellikle herkese söylenebilecek bir öğüttür: \"…malıyız\", \"…kazanır\", \"…önemlidir\" gibi." },
          { h: "🏷️ Başlık", x: "Metnin konusunu ya da ana fikrini <b>kısaca ve ilgi çekici</b> şekilde anlatan söz grubudur. İyi bir başlık:<br>• Metnin <b>tamamına</b> uygundur, yalnızca bir bölümünü anlatmaz.<br>• Kısadır ve okuyanı merak ettirir.<br>• Metinde olmayan bir şeyi söylemez.", ex: "<span class=\"ex-p\">Leylekler her sonbaharda binlerce kilometre uçarak sıcak ülkelere gider. Yolculuk sırasında sıcak hava akımlarını kullanır, kanat çırpmadan süzülerek enerjilerini korurlar. İlkbahar gelince de eski yuvalarına geri dönerler.</span><b>Soru:</b> Bu metne en uygun başlık hangisidir?<span class=\"ex-o\">A) Sıcak Ülkeler<br>B) Leyleklerin Uzun Yolculuğu<br>C) Sonbaharda Doğa<br>D) Leyleklerin Yuvaları</span>✅ <b>Cevap:</b> B<span class=\"ex-w\">💬 Metin baştan sona leyleklerin göç yolculuğunu anlatıyor. \"Sıcak Ülkeler\" ve \"yuvalar\" metinde geçer ama metnin yalnızca bir parçasıdır; \"Sonbaharda Doğa\" ise çok geniştir.</span>", tip: "Başlık şıklarında \"çok geniş\" (Doğa) ve \"çok dar\" (tek ayrıntı) olanları ele; metnin tamamını kapsayanı seç." },
          { h: "❓ 5N1K Soruları", x: "Bir metni anlamak için şu soruları sorarız:<br><b>Ne?</b> · <b>Nerede?</b> · <b>Ne zaman?</b> · <b>Nasıl?</b> · <b>Neden?</b> · <b>Kim?</b><br>Bu soruların cevabı <b>metnin içinde yazar</b>; tahmin etmeyiz, metne geri dönüp buluruz. Cevabı metinde olmayan soru için \"Bu bilgiye ulaşılamaz.\" deriz.", ex: "<span class=\"ex-p\">Cumartesi sabahı Zeynep ile dedesi, köydeki bahçeye fidan dikmeye gittiler. Toprak yumuşasın diye önce bahçeyi suladılar. Dedesi çukurları kazdı, Zeynep de fidanları yerleştirdi. Akşam olunca yorgun ama mutlu bir şekilde eve döndüler.</span><b>Kim?</b> Zeynep ile dedesi · <b>Ne yaptılar?</b> Fidan diktiler · <b>Nerede?</b> Köydeki bahçede · <b>Ne zaman?</b> Cumartesi sabahı · <b>Neden önce suladılar?</b> Toprak yumuşasın diye · <b>Nasıl döndüler?</b> Yorgun ama mutlu<br><b>Soru:</b> Bu metinde hangi sorunun cevabı yoktur?<span class=\"ex-o\">A) Fidanları kim dikti?<br>B) Kaç fidan dikildi?<br>C) Fidanlar nereye dikildi?<br>D) Eve ne zaman döndüler?</span>✅ <b>Cevap:</b> B<span class=\"ex-w\">💬 Metinde fidanların sayısı hiç yazmıyor. Diğer soruların cevabını metinde parmağınla gösterebilirsin.</span>", tip: "Önce soruyu oku, sonra metni oku. Cevabı ararken metne geri dönmekten çekinme! 🔍" }
        ],
        qs: [
          { p: P1, q: "Bu metnin ana fikri aşağıdakilerden hangisidir?", o: ["Geleceği düşünerek çalışmak ve paylaşmak güzeldir.", "Sincaplar ceviz yemeyi çok sever.", "Kışın ormana kar yağar.", "Tavşanlar çok hızlı koşar."], e: "Metin, Fıstık'ın çalışkanlığını ve paylaşmasını anlatarak bize bir ders veriyor." },
          { p: P1, q: "Metne göre Fıstık yiyeceklerini nereye saklamıştır?", o: ["Ağaç kovuğuna", "Toprağın altına", "Tavşanın evine", "Bir mağaraya"], e: "Metinde \"onları ağaç kovuğuna sakladı\" denilmektedir." },
          { p: P1, q: "Bu metne en uygun başlık hangisidir?", o: ["Çalışkan Fıstık", "Kış Mevsimi", "Tavşanın Oyunları", "Ormandaki Ağaçlar"], e: "Metnin kahramanı ve konusu Fıstık'ın çalışkanlığıdır." },
          { p: P2, q: "Metne göre Ankara ne zaman başkent olmuştur?", o: ["13 Ekim 1923", "29 Ekim 1923", "23 Nisan 1920", "19 Mayıs 1919"], e: "Metinde \"13 Ekim 1923'te başkent olmuştur\" yazmaktadır." },
          { p: P2, q: "Bu metnin konusu nedir?", o: ["Başkentimiz Ankara", "Atatürk'ün hayatı", "Türkiye'deki müzeler", "Öğrencilerin gezileri"], e: "Metin baştan sona Ankara'yı anlatmaktadır." },
          { p: P3, q: "Bu metinde Deniz'in hangi özelliği vurgulanmıştır?", o: ["Düzenli ve planlı olması", "Çok hızlı koşması", "Kahvaltıyı sevmemesi", "Okula geç kalması"], e: "Yatağını toplaması, çantasını önceden hazırlaması düzenli olduğunu gösterir." },
          { p: P3, q: "Metne göre aşağıdakilerden hangisi yanlıştır?", o: ["Deniz okula hep acele ederek gider.", "Deniz yatağını toplar.", "Deniz kahvaltı yapar.", "Deniz çantasını önceden hazırlar."], e: "Metinde Deniz'in okula giderken \"hiç acele etmediği\" söyleniyor." },
          { p: P4, q: "Bu dörtlükte anlatılmak istenen nedir?", o: ["Küçük ama düzenli çabalar büyük sonuçlar doğurur.", "Denizler göllerden büyüktür.", "Yağmur yağınca göller dolar.", "Kitap okumak çok zordur."], e: "Damlaların birikip göl olması gibi, azar azar okumak da bilgiyi artırır." },
          { p: P5, q: "Bu metne göre arılarla ilgili hangisi söylenemez?", o: ["Kovanda tek başlarına yaşarlar.", "Çiçeklerden nektar toplarlar.", "Her arının ayrı bir görevi vardır.", "Bitkilerin çoğalmasına yardım ederler."], e: "Metinde kovanda \"binlerce arının birlikte yaşadığı\" söyleniyor." },
          { p: P5, q: "Metnin son cümlesinden hangi sonuç çıkarılabilir?", o: ["Arılar doğa için çok önemlidir.", "Arılar insanlara zarar verir.", "Bal yemek sağlıksızdır.", "Arılar sadece kışın çalışır."], e: "\"Arıları korumak doğayı korumak demektir\" cümlesi arıların doğa için önemini anlatır." },
          { p: P5, q: "Metinde arıların görevleri arasında hangisi yoktur?", o: ["Kovanı boyamak", "Kovanı temizlemek", "Yavrulara bakmak", "Kovanı korumak"], e: "Metinde temizlik, yavrulara bakma ve koruma görevleri sayılmıştır." }
        ]
      },
      {
        key: "t2", name: "Eş, Zıt ve Eş Sesli Kelimeler", emoji: "🔤",
        lesson: [
          { h: "🟰 Eş Anlamlı Kelimeler", x: "Yazılışları farklı, <b>anlamları aynı</b> olan kelimelerdir.", ex: "siyah – kara · cevap – yanıt · okul – mektep · misafir – konuk · öğrenci – talebe · yaşlı – ihtiyar · beyaz – ak · kırmızı – al · zeki – akıllı", tip: "" },
          { h: "↔️ Zıt Anlamlı Kelimeler", x: "Anlamca birbirinin <b>tersi</b> olan kelimelerdir.", ex: "uzun – kısa · sıcak – soğuk · cesur – korkak · ağır – hafif · kalabalık – tenha · alçak – yüksek", tip: "" },
          { h: "🔊 Eş Sesli (Sesteş) Kelimeler", x: "Yazılışları ve okunuşları <b>aynı</b>, anlamları <b>farklı</b> olan kelimelerdir.", ex: "<b>yüz</b>: sayı (yüz lira) / surat (yüzümü yıkadım)<br><b>yaz</b>: mevsim / yazmak<br><b>çay</b>: içecek / küçük akarsu<br><b>gül</b>: çiçek / gülmek", tip: "Eş sesli kelimenin anlamını cümlenin bütününden anlarız." },
          { h: "🎭 Gerçek ve Mecaz Anlam", x: "<b>Gerçek anlam</b>: Kelimenin akla gelen ilk anlamıdır.<br><b>Mecaz anlam</b>: Kelimenin gerçek anlamından uzaklaşarak kazandığı yeni anlamdır.", ex: "\"Yolda bir taşa takıldım.\" → gerçek<br>\"O taş kalpli biri değil.\" → mecaz (merhametsiz)", tip: "" }
        ],
        qs: [
          { q: "\"Konuk\" kelimesinin eş anlamlısı hangisidir?", o: ["Misafir", "Komşu", "Arkadaş", "Akraba"], e: "Konuk ve misafir aynı anlama gelir." },
          { q: "Aşağıdakilerden hangisi eş anlamlı kelime çifti DEĞİLDİR?", o: ["Uzun – kısa", "Kara – siyah", "Yanıt – cevap", "Okul – mektep"], e: "Uzun ve kısa zıt anlamlı kelimelerdir." },
          { q: "\"Cesur\" kelimesinin zıt anlamlısı hangisidir?", o: ["Korkak", "Yiğit", "Güçlü", "Akıllı"], e: "Cesur kelimesinin tersi korkaktır. Yiğit ise eş anlamlısıdır." },
          { q: "Aşağıdaki cümlelerin hangisinde \"yüz\" kelimesi sayı anlamında kullanılmıştır?", o: ["Kumbaramda yüz lira birikti.", "Sabah kalkınca yüzümü yıkadım.", "Annemin yüzü gülüyordu.", "Yüzü güneşten kızarmıştı."], e: "\"Yüz lira\" ifadesinde yüz bir sayıdır." },
          { q: "\"Yaz\" kelimesi hangi cümlede mevsim anlamında kullanılmıştır?", o: ["Bu yaz tatilde köye gideceğiz.", "Adını deftere güzelce yaz.", "Mektubu hemen yaz da gönderelim.", "Tahtaya bu cümleyi yaz."], e: "\"Bu yaz tatilde\" ifadesinde yaz bir mevsimdir." },
          { q: "\"Ağır\" kelimesinin \"ağır çanta\" ifadesindeki anlamının zıttı hangisidir?", o: ["Hafif", "Büyük", "Yavaş", "Kalın"], e: "Ağırlık bildiren \"ağır\" kelimesinin zıttı \"hafif\"tir." },
          { q: "Aşağıdaki cümlelerin hangisinde altı çizili kelime mecaz anlamda kullanılmıştır?", o: ["Ali'nin <u>taş</u> kalpli olduğunu düşünmüyorum.", "Bahçeye büyük bir <u>taş</u> düştü.", "<u>Taş</u> duvarın üstüne kedi çıktı.", "Yolda bir <u>taşa</u> takıldım."], e: "\"Taş kalpli\" merhametsiz anlamındadır, gerçek taş değildir." },
          { q: "\"Kalabalık\" kelimesinin zıt anlamlısı hangisidir?", o: ["Tenha", "Gürültülü", "Büyük", "Dolu"], e: "Tenha, kimsenin bulunmadığı ıssız yer anlamına gelir." },
          { q: "\"Akıllı\" kelimesinin eş anlamlısı hangisidir?", o: ["Zeki", "Çalışkan", "Uslu", "Neşeli"], e: "Akıllı ve zeki aynı anlama gelir." },
          { q: "\"Talebe\" kelimesinin eş anlamlısı hangisidir?", o: ["Öğrenci", "Öğretmen", "Okul", "Ders"], e: "Talebe, öğrenci demektir." },
          { q: "\"Elimdeki gülü sana veriyorum.\" cümlesindeki \"gül\" kelimesi hangi anlamdadır?", o: ["Bir çiçek", "Gülmek", "Bir renk", "Bir meyve"], e: "\"Gülü vermek\" ifadesinden gülün bir çiçek olduğunu anlıyoruz." }
        ]
      },
      {
        key: "t3", name: "Noktalama İşaretleri", emoji: "❗",
        lesson: [
          { h: "⏺️ Nokta ( . )", x: "• Tamamlanmış cümlelerin sonuna konur.<br>• Saat ve dakikayı ayırmak için kullanılır.<br>• Sıra bildiren sayılardan sonra konur.", ex: "Okula gittim. · 09.45 · 4. sınıf", tip: "" },
          { h: "❓ Soru İşareti ( ? )", x: "Soru bildiren cümlelerin sonuna konur.", ex: "Yarın bize gelecek misin?", tip: "" },
          { h: "❗ Ünlem ( ! )", x: "Sevinç, korku, şaşkınlık, acıma gibi duyguları ve seslenme, emir bildiren cümlelerin sonuna konur.", ex: "Eyvah, süt taştı! · Ne güzel bir gün!", tip: "" },
          { h: "〰️ Virgül ( , )", x: "• Sıralanan kelimeleri ayırır.<br>• Hitap edilen kişiden sonra konur.<br>• Cümle başındaki \"evet, hayır\" kelimelerinden sonra konur.", ex: "Elma, armut, muz aldım. · Ece, buraya gel! · Evet, geliyorum.", tip: "" },
          { h: "➡️ İki Nokta ( : ), Kesme ( ' ), Tırnak ( \" \" ), Çizgiler", x: "• <b>İki nokta</b>: Açıklama ve örnek verilecek cümlelerden önce konur.<br>• <b>Kesme işareti</b>: Özel isimlere gelen ekleri ayırır.<br>• <b>Tırnak işareti</b>: Başkasının sözünü aynen aktarırken kullanılır.<br>• <b>Konuşma çizgisi ( — )</b>: Karşılıklı konuşmalarda konuşanın sözünün başına konur.<br>• <b>Kısa çizgi ( - )</b>: Satır sonuna sığmayan kelimeleri bölmek için kullanılır.", ex: "Çantama şunları koydum: kalem, silgi, defter.<br>Ankara'ya gittik. · Atatürk \"Hayatta en hakiki mürşit ilimdir.\" demiştir.", tip: "" }
        ],
        qs: [
          { q: "\"Bugün okula gelecek misin\" cümlesinin sonuna hangi noktalama işareti konmalıdır?", o: ["Soru işareti ( ? )", "Nokta ( . )", "Ünlem ( ! )", "Virgül ( , )"], e: "Cümle bir soru sorduğu için soru işareti konur." },
          { q: "\"Eyvah, süt taştı\" cümlesinin sonuna hangi işaret konmalıdır?", o: ["Ünlem ( ! )", "Soru işareti ( ? )", "İki nokta ( : )", "Kesme işareti ( ' )"], e: "Cümlede telaş ve şaşkınlık duygusu olduğu için ünlem konur." },
          { q: "Aşağıdakilerin hangisinde kesme işareti doğru kullanılmıştır?", o: ["Ankara'ya gittik.", "Ankaraya' gittik.", "Okul'a gittik.", "Bahçe'de oynadık."], e: "Kesme işareti özel isimlere gelen ekleri ayırır. \"Okul\" ve \"bahçe\" özel isim değildir." },
          { q: "\"Pazardan elma ( ) armut ( ) muz aldım.\" cümlesinde boşluklara hangi işaret gelmelidir?", o: ["Virgül ( , )", "Nokta ( . )", "Soru işareti ( ? )", "Kesme işareti ( ' )"], e: "Sıralanan kelimeler virgülle ayrılır." },
          { q: "Aşağıdaki cümlelerin hangisinde iki nokta ( : ) doğru kullanılmıştır?", o: ["Çantama şunları koydum: kalem, silgi, defter.", "Bugün: hava çok güzel.", "Ali: eve geldi.", "Okula: erken gittim."], e: "İki nokta, açıklama veya örnek verilecek sözlerden önce kullanılır." },
          { q: "Saatin yazılışı hangisinde doğru verilmiştir?", o: ["09.45", "09,45", "09'45", "09!45"], e: "Saat ve dakika nokta ile ayrılır." },
          { q: "Karşılıklı konuşmalarda konuşanın sözünün başına hangi işaret konur?", o: ["Konuşma çizgisi ( — )", "Kesme işareti ( ' )", "Virgül ( , )", "Nokta ( . )"], e: "Konuşmaların başına konuşma çizgisi konur." },
          { q: "\"Ece ( ) buraya gel ( )\" cümlesinde boşluklara sırasıyla hangi işaretler gelmelidir?", o: ["virgül ( , ) – ünlem ( ! )", "nokta ( . ) – soru işareti ( ? )", "soru işareti ( ? ) – virgül ( , )", "kesme ( ' ) – soru işareti ( ? )"], e: "Hitaptan sonra virgül, seslenme cümlesinin sonunda ünlem kullanılır." },
          { q: "Başkasının sözünü hiç değiştirmeden aktarırken hangi işaret kullanılır?", o: ["Tırnak işareti ( \" \" )", "Kesme işareti ( ' )", "Kısa çizgi ( - )", "Ünlem ( ! )"], e: "Aynen aktarılan sözler tırnak içine alınır." },
          { q: "\"Evet ( ) yarın sinemaya gideceğiz ( )\" cümlesinde boşluklara sırasıyla hangi işaretler gelmelidir?", o: ["virgül ( , ) – nokta ( . )", "nokta ( . ) – virgül ( , )", "soru işareti ( ? ) – nokta ( . )", "iki nokta ( : ) – soru işareti ( ? )"], e: "Cümle başındaki \"evet\" kelimesinden sonra virgül, cümle sonunda nokta konur." }
        ]
      },
      {
        key: "t4", name: "Yazım Kuralları", emoji: "✍️",
        lesson: [
          { h: "🔠 Büyük Harflerin Kullanıldığı Yerler", x: "• Cümleler büyük harfle başlar.<br>• Kişi, şehir, ülke, dağ, göl, nehir adları (özel isimler) büyük harfle başlar.<br>• Belirli bir tarih bildiren ay ve gün adları büyük harfle başlar.", ex: "Ayşe, Ankara, Türkiye, Ağrı Dağı, Van Gölü, Kızılırmak · 29 Ekim 1923", tip: "" },
          { h: "🔗 \"de / da\" Bağlacı ve Eki", x: "• <b>Bağlaç olan</b> \"de/da\" ayrı yazılır. Cümleden çıkarınca anlam bozulmaz, sadece biraz değişir.<br>• <b>Ek olan</b> \"-de/-da\" (bulunma eki) bitişik yazılır. \"Nerede?\" sorusuna cevap verir.", ex: "Ben <b>de</b> geleceğim. (bağlaç, ayrı)<br>Kitap çanta<b>da</b>. (ek, bitişik)", tip: "\"de\"yi çıkar: \"Ben geleceğim.\" anlamlı → ayrı yaz! \"Kitap çanta.\" anlamsız → bitişik yaz!" },
          { h: "❔ \"mi\" Soru Eki ve \"ki\" Bağlacı", x: "• Soru eki <b>mı, mi, mu, mü</b> her zaman <b>ayrı</b> yazılır.<br>• Bağlaç olan <b>ki</b> ayrı yazılır.", ex: "Geldin mi? · Duydum ki yarın kar yağacak.", tip: "" },
          { h: "🔢 Sayıların Yazımı", x: "Birden fazla kelimeden oluşan sayılar <b>ayrı</b> yazılır.", ex: "on beş · yüz yirmi üç · iki bin yirmi altı", tip: "" },
          { h: "⚠️ Sık Yapılan Yazım Yanlışları", x: "<b>Doğru</b> → <span style='color:#c00'>Yanlış</span><br>herkes → herkez · yalnız → yanlız · yanlış → yalnış · şoför → şöför · geleceğim → gelicem · makine → makina", ex: "", tip: "" }
        ],
        qs: [
          { q: "Aşağıdaki cümlelerin hangisinde \"de\" doğru yazılmıştır?", o: ["Ben de seninle geleceğim.", "Kitabım çantam da kaldı.", "Bende seninle geleceğim.", "Ev de kimse yok."], e: "\"Ben de\" bağlaçtır, ayrı yazılır. \"Çantamda\" ve \"evde\" ise bitişik yazılmalıdır." },
          { q: "Aşağıdaki cümlelerin hangisinde soru eki doğru yazılmıştır?", o: ["Ödevini yaptın mı?", "Ödevini yaptınmı?", "Ödevini yaptın-mı?", "Ödevini yap tınmı?"], e: "Soru eki \"mı\" her zaman ayrı yazılır." },
          { q: "Aşağıdakilerin hangisinde büyük harflerin kullanımı doğrudur?", o: ["Yaz tatilinde Antalya'ya gittik.", "yaz tatilinde Antalya'ya gittik.", "Yaz tatilinde antalya'ya gittik.", "yaz Tatilinde antalya'ya gittik."], e: "Cümle büyük harfle başlar, şehir adı (Antalya) büyük harfle yazılır." },
          { q: "\"15\" sayısının yazıyla doğru yazılışı hangisidir?", o: ["on beş", "onbeş", "on-beş", "onbes"], e: "Birden fazla kelimeden oluşan sayılar ayrı yazılır." },
          { q: "Aşağıdaki cümlelerin hangisinde yazım yanlışı vardır?", o: ["Yarın okula gelicem.", "Yarın okula geleceğim.", "Annem de bizimle gelecek.", "Seni çok özledim."], e: "\"Gelicem\" yanlıştır; doğrusu \"geleceğim\"dir." },
          { q: "Aşağıdaki kelimelerden hangisi yanlış yazılmıştır?", o: ["herkez", "yalnız", "yanlış", "şoför"], e: "Doğrusu \"herkes\"tir." },
          { q: "Aşağıdaki cümlelerin hangisinde \"ki\" doğru yazılmıştır?", o: ["Duydum ki yarın kar yağacak.", "Duydumki yarın kar yağacak.", "Öyleki herkes şaşırdı.", "Bilki seni çok seviyorum."], e: "Bağlaç olan \"ki\" ayrı yazılır." },
          { q: "Aşağıdaki kelimelerden hangisi büyük harfle başlamalıdır?", o: ["kızılırmak", "ırmak", "şehir", "dağ"], e: "Kızılırmak bir nehrin özel adıdır, büyük harfle başlar." },
          { q: "Hangi cümlede \"da\" bulunma eki olarak kullanılmış ve bitişik yazılması gerekmektedir?", o: ["Okul da çok eğlendik.", "Sen de gel.", "Ali de koştu.", "Biz de geldik."], e: "\"Nerede eğlendik?\" → okulda. Bulunma eki olduğu için \"okulda\" bitişik yazılmalıdır." },
          { q: "Aşağıdaki kelimelerden hangisinin yazımı doğrudur?", o: ["makine", "makina", "maakine", "makinne"], e: "Doğru yazım \"makine\"dir." }
        ]
      },
      {
        key: "t5", name: "İsimler, Sıfatlar ve Zamirler", emoji: "🏷️",
        lesson: [
          { h: "🏷️ İsim (Ad)", x: "Varlıkları ve kavramları karşılayan kelimelerdir.<br>• <b>Özel isim</b>: Tek olan varlıklara verilen ad (Ali, Ankara, Van Gölü)<br>• <b>Cins isim</b>: Aynı türden varlıkların ortak adı (masa, kedi, şehir)", ex: "", tip: "Özel isimler büyük harfle başlar!" },
          { h: "👥 Tekil, Çoğul ve Topluluk İsimleri", x: "• <b>Tekil</b>: Tek varlığı anlatır → kitap<br>• <b>Çoğul</b>: \"-lar, -ler\" ekiyle birden çok varlık → kitaplar<br>• <b>Topluluk ismi</b>: Ek almadan bir topluluğu anlatır → sürü, ordu, orman, aile, sınıf, takım", ex: "", tip: "" },
          { h: "✋ Somut ve Soyut İsimler", x: "• <b>Somut</b>: Beş duyu organıyla algılanabilen varlıklar → elma, kedi, rüzgâr<br>• <b>Soyut</b>: Duyularla algılanamayan, zihinde var olan kavramlar → sevgi, korku, mutluluk, düşünce", ex: "", tip: "" },
          { h: "🎨 Sıfat (Ön Ad)", x: "İsimlerin önüne gelerek onların <b>rengini, şeklini, sayısını, durumunu</b> bildiren kelimelerdir.", ex: "<b>kırmızı</b> elma · <b>üç</b> kalem · <b>uzun</b> yol · <b>yaşlı</b> adam · <b>bu</b> çanta", tip: "Sıfatı bulmak için isme \"nasıl?\" ya da \"kaç?\" diye sor." },
          { h: "🙋 Zamir (Adıl)", x: "İsimlerin <b>yerine</b> kullanılan kelimelerdir.<br>Şahıs zamirleri: <b>ben, sen, o, biz, siz, onlar</b>", ex: "\"Ayşe okula gitti.\" → \"<b>O</b> okula gitti.\"", tip: "" }
        ],
        qs: [
          { q: "Aşağıdakilerden hangisi özel isimdir?", o: ["Van Gölü", "göl", "kedi", "kitap"], e: "Van Gölü tek olan bir varlığın adıdır." },
          { q: "Aşağıdakilerden hangisi topluluk ismidir?", o: ["Sürü", "Koyun", "Kuzu", "Çoban"], e: "Sürü, ek almadan bir hayvan topluluğunu anlatır." },
          { q: "\"Sarı çiçekler bahçeyi süslemişti.\" cümlesindeki sıfat hangisidir?", o: ["Sarı", "çiçekler", "bahçeyi", "süslemişti"], e: "\"Nasıl çiçekler?\" → sarı çiçekler. Sarı, çiçeklerin rengini bildiren sıfattır." },
          { q: "Hangi kelime grubunda sıfat bir sayı bildirmektedir?", o: ["beş kalem", "uzun yol", "mavi deniz", "yaşlı adam"], e: "\"Kaç kalem?\" → beş kalem." },
          { q: "\"Kitaplar\" kelimesi için ne söylenebilir?", o: ["Çoğul bir isimdir.", "Tekil bir isimdir.", "Bir sıfattır.", "Özel bir isimdir."], e: "\"-lar\" eki almış, birden çok kitabı anlatıyor." },
          { q: "Hangi cümlede soyut bir isim vardır?", o: ["Annemin sevgisi beni mutlu eder.", "Masada bir elma var.", "Kedi bahçede uyuyor.", "Defterimi çantama koydum."], e: "Sevgi gözle görülemez, elle tutulamaz; soyut bir isimdir." },
          { q: "\"Biz yarın müzeye gideceğiz.\" cümlesinde hangi kelime ismin yerine kullanılmıştır?", o: ["Biz", "yarın", "müzeye", "gideceğiz"], e: "\"Biz\" bir şahıs zamiridir." },
          { q: "Aşağıdakilerden hangisi cins isimdir?", o: ["masa", "Ankara", "Ahmet", "Türkiye"], e: "Masa, aynı türdeki tüm varlıkların ortak adıdır." },
          { q: "\"Küçük kedi yumuşak minderde uyudu.\" cümlesinde kaç tane sıfat vardır?", o: ["2", "1", "3", "4"], e: "\"Küçük\" kedi ve \"yumuşak\" minder → 2 sıfat." }
        ]
      },
      {
        key: "t6", name: "Deyimler ve Atasözleri", emoji: "🗝️",
        lesson: [
          { h: "🗝️ Deyim", x: "Genellikle gerçek anlamından farklı bir anlam taşıyan, <b>kalıplaşmış</b> söz gruplarıdır. Deyimler <b>öğüt vermez</b>, bir durumu anlatır.", ex: "• <b>Göz atmak</b>: Kısaca bakmak<br>• <b>Kulak vermek</b>: Dikkatle dinlemek<br>• <b>Etekleri zil çalmak</b>: Çok sevinmek<br>• <b>Burnu havada olmak</b>: Kibirli olmak<br>• <b>Kulak asmamak</b>: Önemsememek<br>• <b>Pireyi deve yapmak</b>: Küçük bir şeyi abartmak<br>• <b>Eli açık</b>: Cömert", tip: "" },
          { h: "📜 Atasözü", x: "Atalarımızın deneyimlerinden doğan, <b>öğüt veren</b>, kısa ve kalıplaşmış sözlerdir.", ex: "• <b>Damlaya damlaya göl olur.</b> → Küçük birikimler zamanla büyür.<br>• <b>Ağaç yaşken eğilir.</b> → Eğitim küçük yaşta başlar.<br>• <b>Bir elin nesi var, iki elin sesi var.</b> → Birlikte çalışmak başarı getirir.<br>• <b>Sakla samanı, gelir zamanı.</b> → Gereksiz sanılan şey bir gün işe yarar.<br>• <b>Dost kara günde belli olur.</b>", tip: "Atasözü bir öğüt verir, deyim ise bir durumu anlatır." }
        ],
        qs: [
          { q: "\"Göz atmak\" deyiminin anlamı hangisidir?", o: ["Kısaca bakmak, gözden geçirmek", "Bir şeyi fırlatmak", "Gözünü kapatmak", "Uyumak"], e: "Göz atmak, bir şeye kısaca bakmak demektir." },
          { q: "Aşağıdakilerden hangisi bir atasözüdür?", o: ["Damlaya damlaya göl olur.", "Kulak vermek", "Etekleri zil çalmak", "Göz atmak"], e: "Öğüt veren, kalıplaşmış bir sözdür. Diğerleri deyimdir." },
          { q: "\"Ağaç yaşken eğilir.\" atasözü ne anlatmaktadır?", o: ["Eğitim küçük yaşta başlamalıdır.", "Ağaçlar rüzgârda eğilir.", "Yaşlı ağaçlar kesilmelidir.", "Ağaçları sulamak gerekir."], e: "İnsanlar küçük yaşta daha kolay eğitilir." },
          { q: "Aşağıdaki deyimlerden hangisi \"çok sevinmek\" anlamındadır?", o: ["Etekleri zil çalmak", "Kulak asmamak", "Burnu havada olmak", "Dili tutulmak"], e: "Etekleri zil çalmak, çok sevinmek demektir." },
          { q: "\"Ece, kardeşinin her küçük hatasını büyütüp anlatır.\" Bu durumu anlatan deyim hangisidir?", o: ["Pireyi deve yapmak", "Eli açık olmak", "Göz atmak", "Kulak vermek"], e: "Küçük bir şeyi abartmak = pireyi deve yapmak." },
          { q: "\"Birlikte çalışırsak bu işi kolayca bitiririz.\" sözüyle anlamca en yakın atasözü hangisidir?", o: ["Bir elin nesi var, iki elin sesi var.", "Sakla samanı, gelir zamanı.", "Ağaç yaşken eğilir.", "Dost kara günde belli olur."], e: "Bu atasözü birlik ve yardımlaşmanın önemini anlatır." },
          { q: "\"Sakla samanı, gelir zamanı.\" atasözü ne öğütler?", o: ["Gereksiz görünen şeyler bir gün işe yarayabilir.", "Samanları hayvanlara vermeliyiz.", "Her şeyi hemen atmalıyız.", "Zaman çok hızlı geçer."], e: "Değersiz sanılan bir şeye bir gün ihtiyaç duyabiliriz." },
          { q: "Atasözleri ile ilgili hangisi doğrudur?", o: ["Öğüt veren, kalıplaşmış sözlerdir.", "Her zaman tek bir kelimeden oluşur.", "Kelimelerini istediğimiz gibi değiştirebiliriz.", "Sadece şiirlerde kullanılır."], e: "Atasözleri kalıplaşmıştır, kelimeleri değiştirilemez ve öğüt verir." },
          { q: "\"Öğretmen konuşurken tüm öğrenciler ona kulak verdi.\" cümlesindeki deyimin anlamı nedir?", o: ["Dikkatle dinlemek", "Kulağını göstermek", "Önemsememek", "Bağırmak"], e: "Kulak vermek, dikkatle dinlemek demektir." }
        ]
      },
      {
        key: "t7", name: "Cümle Bilgisi", emoji: "🧱",
        lesson: [
          { h: "🧱 Cümle Nedir?", x: "Bir duyguyu, düşünceyi ya da olayı <b>tam olarak</b> anlatan kelime dizisidir. Türkçede yüklem (eylem) genellikle cümlenin <b>sonunda</b> olur.", ex: "\"okula / sabah / erkenden / gittik\" → Sabah erkenden okula gittik.", tip: "Karışık kelimelerden cümle kurarken önce eylemi (yapılan işi) bul ve sona koy." },
          { h: "🌈 Gerçek ve Hayal Ürünü", x: "• <b>Gerçek</b>: Hayatta olabilecek olaylar → Kedim süt içti.<br>• <b>Hayal ürünü</b>: Gerçekte olamayacak olaylar → Bulutlar bana el salladı.", ex: "", tip: "" },
          { h: "🔗 Sebep–Sonuç", x: "Bir olayın <b>neden</b> olduğunu bildiren cümlelerdir. \"için, çünkü, -dığı için, bu yüzden, -den dolayı\" gibi ifadeler sebep–sonuç bildirir.", ex: "Yağmur yağdığı <b>için</b> maç ertelendi.", tip: "" },
          { h: "✅❌ Olumlu – Olumsuz, Zaman", x: "• Olumlu: Ödevimi yaptım. · Olumsuz: Ödevimi yap<b>ma</b>dım.<br>• Geçmiş zaman: geldim · Şimdiki zaman: geliyorum · Gelecek zaman: geleceğim · Geniş zaman: gelirim", ex: "", tip: "" }
        ],
        qs: [
          { q: "Aşağıdakilerden hangisi hayal ürünü bir cümledir?", o: ["Bulutlar bana el sallayıp şarkı söyledi.", "Bahçemizde elma ağacı var.", "Kışın kar yağar.", "Kedim süt içti."], e: "Bulutların el sallayıp şarkı söylemesi gerçekte olamaz." },
          { q: "Hangi cümlede sebep–sonuç ilişkisi vardır?", o: ["Yağmur yağdığı için maç ertelendi.", "Okula erken gittim.", "Bahçede çiçekler açtı.", "Kitabımı okudum."], e: "Maçın ertelenme sebebi yağmurdur." },
          { q: "\"okula / sabah / erkenden / gittik\" kelimeleriyle anlamlı bir cümle kurulursa en sonda hangi kelime olur?", o: ["gittik", "okula", "sabah", "erkenden"], e: "Türkçede eylem sona gelir: Sabah erkenden okula gittik." },
          { q: "\"Ödevlerimi bitirdim.\" cümlesinin olumsuz hâli hangisidir?", o: ["Ödevlerimi bitirmedim.", "Ödevlerimi bitirdim mi?", "Ödevlerimi bitireceğim.", "Ödevlerimi bitiriyorum."], e: "\"-me\" olumsuzluk eki eklenir: bitirmedim." },
          { q: "Aşağıdakilerden hangisi bir soru cümlesidir?", o: ["Bu kitabı kim yazdı?", "Bu kitabı Ahmet yazdı.", "Ne güzel bir kitap!", "Kitabı masaya koy."], e: "\"Kim yazdı?\" bir soru sorar." },
          { q: "\"Erken yattım, ... sabah dinç uyandım.\" cümlesinde boşluğa hangisi gelmelidir?", o: ["bu yüzden", "ama", "çünkü", "ya da"], e: "Erken yatmak sebep, dinç uyanmak sonuçtur: \"bu yüzden\"." },
          { q: "Hangi cümle gelecek zamanda olacak bir olayı anlatır?", o: ["Yarın dedemi ziyaret edeceğim.", "Dün dedemi ziyaret ettim.", "Şu an dedemi ziyaret ediyorum.", "Dedemi çok seviyorum."], e: "\"-ecek\" eki gelecek zaman bildirir." },
          { q: "Aşağıdakilerden hangisi gerçek bir olayı anlatır?", o: ["Kuşlar sonbaharda sıcak ülkelere göç eder.", "Ay bana gülümseyip masal anlattı.", "Ağaçlar el ele tutuşup dans etti.", "Kalemim ödevimi kendi kendine yaptı."], e: "Kuşların göç etmesi gerçekte olan bir olaydır." }
        ]
      }
    ]
  });
})();
