// Fen Bilimleri — 4. sınıf. Her sorunun ilk şıkkı doğru cevaptır (uygulama şıkları karıştırır).
window.SUBJECTS = window.SUBJECTS || [];
SUBJECTS.push({
  key: "fen", name: "Fen Bilimleri", emoji: "🔬", color: "#06A77D",
  topics: [
    {
      key: "f1", name: "Yer Kabuğu ve Dünya'nın Hareketleri", emoji: "🌍",
      lesson: [
        { h: "🌍 Dünya'nın Katmanları", x: "Dünya'mız iç içe geçmiş katmanlardan oluşur:<br>• <b>Yer kabuğu</b>: En dıştaki, üzerinde yaşadığımız katman. Kara ve sulardan oluşur.<br>• <b>Manto</b>: Yer kabuğunun altındaki, çok sıcak ve erimiş kayaçlardan (magma) oluşan katman.<br>• <b>Çekirdek</b>: En içteki ve en sıcak katman.", ex: "Dünya'yı bir şeftaliye benzetebiliriz: kabuğu yer kabuğu, meyvesi manto, çekirdeği de çekirdek! 🍑", tip: "Dünya yüzeyinin yaklaşık dörtte üçü sularla kaplıdır." },
        { h: "⛰️ Kayaçlar ve Madenler", x: "• <b>Kayaç</b>: Yer kabuğunu oluşturan, bir veya birkaç mineralden oluşan katı maddeler (granit, mermer, kireç taşı).<br>• <b>Maden</b>: Kayaçların içinde bulunan, insanların işine yarayan değerli maddeler (demir, bakır, altın, bor, kömür).", ex: "Türkiye, dünyadaki <b>bor</b> madeni rezervlerinin en büyük kısmına sahiptir.", tip: "Madenler sınırlıdır, onları dikkatli kullanmalıyız." },
        { h: "🦴 Fosiller", x: "Çok uzun yıllar önce yaşamış canlıların kayaçlar içinde korunmuş <b>kalıntı veya izleridir</b>. Fosiller sayesinde geçmişte yaşamış canlılar (örneğin dinozorlar) hakkında bilgi ediniriz.", ex: "Taşlaşmış deniz kabukları, yaprak izleri, dinozor kemikleri", tip: "Fosilleri inceleyen bilim insanlarına paleontolog denir." },
        { h: "🌱 Toprak", x: "Kayaçların zamanla parçalanması ve canlı kalıntılarının karışmasıyla oluşur. Toprağın oluşumu çok uzun yıllar sürer. Toprağı kirletmemeli ve erozyondan korumalıyız (ağaç dikerek).", ex: "", tip: "" },
        { h: "🔄 Dönme Hareketi", x: "Dünya kendi ekseni etrafında batıdan doğuya doğru döner. Bir tam dönüşünü <b>24 saatte (1 gün)</b> tamamlar. Bu hareket sonucunda <b>gece ve gündüz</b> oluşur.", ex: "Dünya'nın Güneş'e bakan yüzünde gündüz, diğer yüzünde gece yaşanır.", tip: "" },
        { h: "☀️ Dolanma Hareketi", x: "Dünya aynı zamanda Güneş'in etrafında da dolanır. Bir tam turunu <b>365 gün 6 saatte (1 yıl)</b> tamamlar.", ex: "Her 4 yılda biriken 6'şar saatler 1 gün eder ve o yıl Şubat 29 gün çeker (artık yıl).", tip: "Dönme → gün (gece-gündüz) · Dolanma → yıl" }
      ],
      qs: [
        { q: "Dünya'nın en dış katmanına ne ad verilir?", o: ["Yer kabuğu", "Manto", "Çekirdek", "Magma"], e: "Üzerinde yaşadığımız en dış katman yer kabuğudur." },
        { q: "Gece ve gündüzün oluşmasının sebebi nedir?", o: ["Dünya'nın kendi ekseni etrafında dönmesi", "Dünya'nın Güneş etrafında dolanması", "Ay'ın Dünya etrafında dolanması", "Güneş'in Dünya etrafında dönmesi"], e: "Dünya kendi etrafında döndükçe Güneş'e bakan yüzde gündüz, diğer yüzde gece olur." },
        { q: "Dünya, Güneş etrafındaki bir turunu yaklaşık ne kadar sürede tamamlar?", o: ["365 gün 6 saat", "24 saat", "30 gün", "7 gün"], e: "Dolanma hareketi 365 gün 6 saat sürer ve 1 yıl oluşur." },
        { q: "Geçmişte yaşamış canlıların kayaçlar içinde korunmuş kalıntı ve izlerine ne ad verilir?", o: ["Fosil", "Maden", "Magma", "Toprak"], e: "Bu kalıntı ve izlere fosil denir." },
        { q: "Türkiye'nin dünyada en büyük rezervine sahip olduğu maden hangisidir?", o: ["Bor", "Altın", "Elmas", "Gümüş"], e: "Türkiye, dünya bor rezervlerinin büyük çoğunluğuna sahiptir." },
        { q: "Dünya'nın en sıcak ve en iç katmanı hangisidir?", o: ["Çekirdek", "Yer kabuğu", "Manto", "Okyanus"], e: "En içteki katman çekirdektir ve en sıcak olanıdır." },
        { q: "Dünya kendi ekseni etrafındaki bir tam dönüşünü kaç saatte tamamlar?", o: ["24 saat", "12 saat", "365 saat", "48 saat"], e: "Dönme hareketi 24 saatte, yani 1 günde tamamlanır." },
        { q: "Fosiller bize ne hakkında bilgi verir?", o: ["Geçmişte yaşamış canlılar hakkında", "Yarınki hava durumu hakkında", "Gezegenlerin uzaklığı hakkında", "Denizlerin derinliği hakkında"], e: "Fosiller milyonlarca yıl önce yaşamış canlıları tanımamızı sağlar." },
        { q: "Yer kabuğunun büyük kısmı neyle kaplıdır?", o: ["Sularla (okyanus ve denizler)", "Ormanlarla", "Çöllerle", "Buzullarla"], e: "Dünya yüzeyinin yaklaşık dörtte üçü sularla kaplıdır." },
        { q: "Aşağıdakilerden hangisi bir madendir?", o: ["Demir", "Kum", "Su", "Odun"], e: "Demir, kayaçlardan çıkarılan ve pek çok alanda kullanılan bir madendir." },
        { q: "Erozyonu (toprak kaybını) önlemek için ne yapılmalıdır?", o: ["Ağaç dikilmeli", "Ormanlar kesilmeli", "Toprak sürekli sürülmeli", "Bitkiler sökülmeli"], e: "Ağaçların kökleri toprağı tutar ve erozyonu önler." }
      ]
    },
    {
      key: "f2", name: "Besinlerimiz", emoji: "🥗",
      lesson: [
        { h: "🍞 Karbonhidratlar", x: "Vücudumuzun <b>temel enerji kaynağıdır</b>. Koşmak, oynamak, düşünmek için gereken enerjiyi en hızlı bunlar verir.", ex: "Ekmek, makarna, pirinç, patates, bal, şeker", tip: "" },
        { h: "🧈 Yağlar", x: "Enerji verir ve vücudumuzu soğuktan korur. Fazlası sağlığa zararlıdır.", ex: "Tereyağı, zeytinyağı, ceviz, fındık", tip: "" },
        { h: "🥚 Proteinler", x: "<b>Büyüme ve gelişmemizi</b> sağlar, vücudumuzun onarılmasına yardım eder.", ex: "Et, tavuk, balık, yumurta, süt, peynir, mercimek, nohut, fasulye (baklagiller)", tip: "" },
        { h: "🍊 Vitaminler ve Mineraller", x: "<b>Vitaminler</b> hastalıklara karşı direnç kazandırır.<br><b>Mineraller</b> kemik ve diş sağlığı için önemlidir (örneğin <b>kalsiyum</b>).", ex: "Vitamin: meyve ve sebzeler · Kalsiyum: süt, yoğurt, peynir", tip: "" },
        { h: "💧 Su", x: "Vücudumuzun yaklaşık <b>üçte ikisi</b> sudur. Her gün yeterince su içmeliyiz.", ex: "", tip: "" },
        { h: "⚖️ Dengeli Beslenme ve Sağlık", x: "Her besin grubundan <b>yeterli miktarda</b> yemeye dengeli beslenme denir. Besin alırken son kullanma tarihine ve ambalajın sağlam olmasına dikkat etmeliyiz. Sigara ve alkol sağlığımıza çok zararlıdır.", ex: "", tip: "Kahvaltı günün en önemli öğünüdür! 🍳" }
      ],
      qs: [
        { q: "Vücudumuza en hızlı enerji sağlayan besin grubu hangisidir?", o: ["Karbonhidratlar", "Vitaminler", "Mineraller", "Su"], e: "Karbonhidratlar temel ve hızlı enerji kaynağıdır." },
        { q: "Büyüme ve gelişmemiz için gerekli olan, et, yumurta ve baklagillerde bolca bulunan besin içeriği hangisidir?", o: ["Proteinler", "Karbonhidratlar", "Yağlar", "Vitaminler"], e: "Proteinler büyüme ve gelişmeyi sağlar." },
        { q: "Hastalıklara karşı direnç kazanmamızı sağlayan, meyve ve sebzelerde bolca bulunan besin içeriği hangisidir?", o: ["Vitaminler", "Yağlar", "Karbonhidratlar", "Proteinler"], e: "Vitaminler bağışıklığımızı güçlendirir." },
        { q: "Kemik ve dişlerin sağlıklı gelişmesi için süt ve süt ürünlerinde bulunan önemli mineral hangisidir?", o: ["Kalsiyum", "Şeker", "Nişasta", "Yağ"], e: "Kalsiyum kemik ve dişleri güçlendirir." },
        { q: "Aşağıdakilerden hangisi dengeli beslenmeye uygun bir davranıştır?", o: ["Her besin grubundan yeterli miktarda yemek", "Sadece sevdiğimiz yiyecekleri yemek", "Kahvaltı yapmadan okula gitmek", "Çok fazla şekerli yiyecek tüketmek"], e: "Dengeli beslenme, tüm besin gruplarından yeterli miktarda almaktır." },
        { q: "Paketli bir besini satın alırken öncelikle neye dikkat etmeliyiz?", o: ["Son kullanma tarihine", "Ambalajının rengine", "Reklamının güzel olmasına", "Paketin büyüklüğüne"], e: "Son kullanma tarihi geçmiş besinler sağlığımıza zarar verir." },
        { q: "Aşağıdakilerden hangisi karbonhidrat bakımından en zengindir?", o: ["Makarna", "Yumurta", "Zeytinyağı", "Balık"], e: "Makarna buğdaydan yapılır ve karbonhidrat bakımından zengindir." },
        { q: "Vücudumuzun yaklaşık üçte ikisi neden oluşur?", o: ["Su", "Yağ", "Protein", "Şeker"], e: "Vücudumuzun büyük kısmı sudan oluşur." },
        { q: "Mercimek, nohut ve fasulye hangi besin içeriği bakımından zengindir?", o: ["Protein", "Yağ", "Vitamin C", "Su"], e: "Baklagiller bitkisel protein kaynağıdır." },
        { q: "Aşağıdakilerden hangisi sağlıklı yaşam için yapılmaması gereken bir davranıştır?", o: ["Her gün çok miktarda hazır yiyecek ve gazlı içecek tüketmek", "Düzenli spor yapmak", "Yeterince su içmek", "Meyve ve sebze yemek"], e: "Hazır yiyecekler ve gazlı içecekler fazla şeker ve yağ içerir." }
      ]
    },
    {
      key: "f3", name: "Kuvvetin Etkileri ve Mıknatıs", emoji: "🧲",
      lesson: [
        { h: "💪 Kuvvet Nedir?", x: "Cisimlere uygulanan <b>itme</b> veya <b>çekme</b> etkisine kuvvet denir.", ex: "Alışveriş arabasını önümüzde sürmek → itme · Çekmeceyi açmak → çekme", tip: "" },
        { h: "⚡ Kuvvetin Etkileri", x: "Kuvvet bir cisme şunları yaptırabilir:<br>• Hareketsiz cismi <b>hareket ettirir</b> (topa vurmak)<br>• Hareketli cismi <b>durdurur</b> (kalecinin topu tutması)<br>• Cismin <b>hızını değiştirir</b> (bisiklette pedalı hızlı çevirmek)<br>• Cismin <b>yönünü değiştirir</b> (raketle topa vurmak)<br>• Cismin <b>şeklini değiştirir</b> (hamuru sıkmak)", ex: "", tip: "" },
        { h: "🧲 Mıknatıs", x: "Mıknatıslar <b>demir, nikel ve kobalt</b> gibi maddeleri çeker. Tahta, plastik, cam, kâğıt gibi maddeleri çekmez.<br>Mıknatısların iki kutbu vardır: <b>N (kuzey)</b> ve <b>S (güney)</b>.<br>• <b>Aynı kutuplar birbirini iter</b> (N-N, S-S)<br>• <b>Zıt kutuplar birbirini çeker</b> (N-S)", ex: "Kullanım alanları: buzdolabı kapağı, pusula, çanta kapakları, hurda demir ayırma, oyuncaklar", tip: "Alüminyum ve bakır metal oldukları hâlde mıknatısa yapışmaz!" }
      ],
      qs: [
        { q: "Bir alışveriş arabasını önümüzde sürerek ilerletiyoruz. Uyguladığımız kuvvet hangisidir?", o: ["İtme kuvveti", "Çekme kuvveti", "Mıknatıs kuvveti", "Kuvvet uygulanmamıştır"], e: "Arabayı önümüze doğru ittiğimiz için itme kuvveti uygularız." },
        { q: "Oyun hamuruna bastırınca hamurun şeklinin bozulması kuvvetin hangi etkisidir?", o: ["Şekil değiştirme", "Hızlandırma", "Yön değiştirme", "Durdurma"], e: "Kuvvet hamurun şeklini değiştirmiştir." },
        { q: "Kaleci kendisine doğru gelen topu tutarak durdurdu. Bu durum kuvvetin hangi etkisine örnektir?", o: ["Hareketli bir cismi durdurma", "Şekil değiştirme", "Hareketsiz bir cismi hareket ettirme", "Hızlandırma"], e: "Hareket eden top kuvvet uygulanarak durdurulmuştur." },
        { q: "Mıknatıs aşağıdakilerden hangisini çeker?", o: ["Demir çivi", "Tahta kalem", "Plastik cetvel", "Cam bardak"], e: "Mıknatıs demirden yapılmış cisimleri çeker." },
        { q: "İki mıknatısın N kutupları birbirine yaklaştırılırsa ne olur?", o: ["Birbirlerini iterler.", "Birbirlerini çekerler.", "Hiçbir şey olmaz.", "Mıknatıslar erir."], e: "Aynı kutuplar birbirini iter." },
        { q: "Tenis oyuncusu raketiyle gelen topa vurunca top geri döner. Bu durum kuvvetin hangi etkisidir?", o: ["Yön değiştirme", "Şekil değiştirme", "Durdurma", "Hareketsiz cismi hareket ettirme"], e: "Topun gidiş yönü değişmiştir." },
        { q: "Pusulanın yön göstermesinde hangisinden yararlanılır?", o: ["Mıknatıstan", "Elektrikten", "Sesten", "Işıktan"], e: "Pusulanın ibresi bir mıknatıstır ve kuzeyi gösterir." },
        { q: "Mıknatısın kutuplarıyla ilgili hangisi doğrudur?", o: ["Zıt kutuplar birbirini çeker.", "Aynı kutuplar birbirini çeker.", "Mıknatısların kutbu yoktur.", "Mıknatısın sadece bir kutbu vardır."], e: "N ve S kutupları birbirini çeker." },
        { q: "Karışmış toplu iğneleri ve kâğıt parçalarını birbirinden ayırmak için hangisini kullanmak en uygundur?", o: ["Mıknatıs", "Süzgeç", "Elek", "Su"], e: "Mıknatıs demirden yapılmış iğneleri çeker, kâğıtları çekmez." },
        { q: "Yokuş aşağı inen bir bisikletlinin fren yaparak yavaşlaması kuvvetin hangi etkisidir?", o: ["Hızını değiştirme", "Şeklini değiştirme", "Hareketsiz cismi hareket ettirme", "Rengini değiştirme"], e: "Fren kuvveti bisikletin hızını azaltır." }
      ]
    },
    {
      key: "f4", name: "Maddenin Özellikleri", emoji: "🧪",
      lesson: [
        { h: "🧱 Madde Nedir?", x: "Kütlesi ve hacmi olan her şeye <b>madde</b> denir. Maddeleri duyu organlarımızla tanırız: renk, koku, tat, sertlik-yumuşaklık, pürüzlü-pürüzsüzlük, esneklik, kırılganlık.", ex: "Cam → kırılgan · Lastik → esnek · Taş → sert · Pamuk → yumuşak", tip: "⚠️ Tanımadığımız maddeleri asla tatmamalı ve doğrudan koklamamalıyız!" },
        { h: "🧊💧💨 Maddenin Hâlleri", x: "• <b>Katı</b>: Belirli bir şekli ve hacmi vardır (taş, buz, kalem).<br>• <b>Sıvı</b>: Belirli bir şekli yoktur, <b>konulduğu kabın şeklini alır</b>; hacmi bellidir (su, süt).<br>• <b>Gaz</b>: Belirli şekli ve hacmi yoktur, <b>bulunduğu ortama yayılır</b> (oksijen, su buharı).", ex: "", tip: "" },
        { h: "⚖️ Ölçme", x: "• <b>Kütle</b>: Eşit kollu terazi ile ölçülür (g, kg).<br>• <b>Hacim</b>: Dereceli kap (ölçü kabı) ile ölçülür (mL, L).", ex: "", tip: "" },
        { h: "🧂 Karışımları Ayırma", x: "• <b>Mıknatısla ayırma</b>: Demir tozu + kum<br>• <b>Eleme</b>: Kum + çakıl, un + kepek<br>• <b>Süzme</b>: Kum + su, demlenmiş çay + çay yaprakları (süzgeçle)<br>• <b>Buharlaştırma</b>: Tuzlu su (su buharlaşır, tuz kalır)", ex: "Deniz suyundan tuz elde etmek → buharlaştırma", tip: "" }
      ],
      qs: [
        { q: "Konulduğu kabın şeklini alan, belirli bir şekli olmayan ama hacmi belli olan madde hâli hangisidir?", o: ["Sıvı", "Katı", "Gaz", "Toz"], e: "Sıvılar konuldukları kabın şeklini alır." },
        { q: "Aşağıdakilerden hangisi gaz hâlinde bir maddedir?", o: ["Oksijen", "Su", "Taş", "Süt"], e: "Oksijen soluduğumuz havada bulunan bir gazdır." },
        { q: "Demir tozu ve kum karışımını ayırmak için en uygun yöntem hangisidir?", o: ["Mıknatısla ayırma", "Süzme", "Buharlaştırma", "Suda bekletme"], e: "Mıknatıs demir tozlarını çeker, kumu çekmez." },
        { q: "Tuzlu sudan tuzu elde etmek için hangi yöntem kullanılır?", o: ["Buharlaştırma", "Mıknatısla ayırma", "Eleme", "Süzme"], e: "Su ısıtılınca buharlaşır, kabın dibinde tuz kalır." },
        { q: "Bir maddenin kütlesi hangi araçla ölçülür?", o: ["Eşit kollu terazi", "Cetvel", "Termometre", "Saat"], e: "Kütle terazi ile ölçülür." },
        { q: "Cam bardak yere düşünce kırılır. Bu durum camın hangi özelliğini gösterir?", o: ["Kırılganlık", "Esneklik", "Yumuşaklık", "Pürüzlülük"], e: "Kolayca kırılan maddeler kırılgandır." },
        { q: "Lastik bir top sıkılınca şekli değişir, bırakınca eski hâline döner. Bu özelliğe ne denir?", o: ["Esneklik", "Kırılganlık", "Sertlik", "Pürüzlülük"], e: "Şekli değişip eski hâline dönebilen maddeler esnektir." },
        { q: "Aşağıdakilerden hangisi maddeleri incelerken yapılmaması gereken bir davranıştır?", o: ["Tanımadığımız bir maddeyi tatmak", "Maddeye dikkatlice bakmak", "Maddenin sertliğine dokunarak bakmak", "Maddeyi büyüteçle incelemek"], e: "Tanımadığımız maddeler zehirli olabilir, asla tatmamalıyız." },
        { q: "Kum ve çakıl karışımı hangi yöntemle ayrılır?", o: ["Eleme", "Buharlaştırma", "Mıknatısla ayırma", "Eritme"], e: "Elek küçük kum tanelerini geçirir, büyük çakılları tutar." },
        { q: "Bir sıvının hacmini ölçmek için hangisi kullanılır?", o: ["Dereceli kap", "Eşit kollu terazi", "Cetvel", "Pusula"], e: "Hacim, üzerinde çizgiler bulunan dereceli kaplarla ölçülür." },
        { q: "Kum ve su karışımını ayırmak için hangi yöntem uygundur?", o: ["Süzme", "Mıknatısla ayırma", "Eleme", "Karıştırma"], e: "Süzgeç kâğıdı suyu geçirir, kumu tutar." }
      ]
    },
    {
      key: "f5", name: "Aydınlatma ve Ses Teknolojileri", emoji: "💡",
      lesson: [
        { h: "☀️ Işık Kaynakları", x: "Kendiliğinden ışık veren varlıklara <b>ışık kaynağı</b> denir.<br>• <b>Doğal</b>: Güneş, yıldızlar, ateş böceği, şimşek<br>• <b>Yapay</b>: Ampul, mum, el feneri, gaz lambası", ex: "Ay ışık kaynağı değildir! Güneş'ten aldığı ışığı yansıtır. 🌙", tip: "" },
        { h: "🕯️ Geçmişten Günümüze Aydınlatma", x: "Meşale → Mum → Gaz lambası → Ampul → Tasarruflu ampul → LED<br>Ampulü <b>Thomas Edison</b> geliştirmiştir. Günümüzde enerji tasarrufu için LED ampuller tercih edilir.", ex: "", tip: "" },
        { h: "🌃 Işık Kirliliği", x: "Gereğinden fazla ve yanlış yöne yapılan aydınlatmaya <b>ışık kirliliği</b> denir.<br>Sonuçları: Gece yıldızları göremeyiz, göçmen kuşlar yönünü şaşırır, uyku düzeni bozulur, enerji israf edilir.", ex: "Çözüm: Işığı yere doğru yönlendiren armatürler, gereksiz ışıkları kapatmak", tip: "" },
        { h: "🔊 Ses ve Ses Kirliliği", x: "Ses, cisimlerin <b>titreşmesiyle</b> oluşur.<br>İnsanı rahatsız eden, düzensiz ve yüksek seslere <b>gürültü</b>, bunun yaygınlaşmasına <b>ses kirliliği</b> denir.<br>Sonuçları: İşitme kaybı, baş ağrısı, stres, dikkat dağınıklığı.", ex: "Önlemler: Korna çalmamak, kulaklık sesini kısık tutmak, binalarda ses yalıtımı, yol kenarlarına ağaç dikmek", tip: "" }
      ],
      qs: [
        { q: "Aşağıdakilerden hangisi doğal bir ışık kaynağıdır?", o: ["Güneş", "Ampul", "El feneri", "Mum"], e: "Güneş doğada kendiliğinden ışık verir. Diğerleri insan yapımıdır." },
        { q: "Işık kirliliğinin sonuçlarından biri hangisidir?", o: ["Gece gökyüzündeki yıldızların görünmemesi", "Bitkilerin daha hızlı büyümesi", "Havanın serinlemesi", "Seslerin daha iyi duyulması"], e: "Şehir ışıkları gökyüzünü aydınlattığı için yıldızlar görünmez." },
        { q: "Ses kirliliğini azaltmak için hangisi yapılmalıdır?", o: ["Gereksiz yere korna çalınmamalı.", "Müzik yüksek sesle dinlenmeli.", "Gece geç saatte matkap kullanılmalı.", "Evde yüksek sesle bağırılmalı."], e: "Gereksiz korna gürültü oluşturur." },
        { q: "Aşağıdakilerden hangisi geçmişten günümüze aydınlatma araçlarının doğru sıralamasıdır?", o: ["Meşale → Mum → Gaz lambası → Ampul", "Ampul → Mum → Meşale → Gaz lambası", "Gaz lambası → Ampul → Meşale → Mum", "Mum → Ampul → Meşale → Gaz lambası"], e: "İnsanlar önce ateşten (meşale), sonra mumdan, gaz lambasından ve en son elektrikli ampulden yararlanmıştır." },
        { q: "Uzun süre yüksek sesle müzik dinlemek hangisine neden olabilir?", o: ["İşitme kaybına", "Görme bozukluğuna", "Diş çürümesine", "Saç dökülmesine"], e: "Yüksek ses kulaklarımıza zarar verir." },
        { q: "Enerji tasarrufu için hangi tür ampul tercih edilmelidir?", o: ["LED ampul", "Eski tip akkor ampul", "En parlak ampul", "En ucuz ampul"], e: "LED ampuller daha az enerji harcar ve uzun ömürlüdür." },
        { q: "Sesin oluşması için cisimlerin ne yapması gerekir?", o: ["Titreşmesi", "Isınması", "Parlaması", "Erimesi"], e: "Ses, titreşimlerle oluşur. Gitar telini çekince tel titreşir ve ses çıkar." },
        { q: "Ay ile ilgili hangisi doğrudur?", o: ["Güneş'ten aldığı ışığı yansıtır.", "Kendi ışığını üretir.", "Yapay bir ışık kaynağıdır.", "Güneş'ten daha çok ışık verir."], e: "Ay bir ışık kaynağı değildir; Güneş'in ışığını yansıtır." },
        { q: "Göçmen kuşların gece yönlerini şaşırmasına neden olan durum hangisidir?", o: ["Işık kirliliği", "Toprak kirliliği", "Erozyon", "Deprem"], e: "Fazla ve yanlış aydınlatma kuşların yön bulmasını zorlaştırır." }
      ]
    },
    {
      key: "f6", name: "İnsan ve Çevre", emoji: "♻️",
      lesson: [
        { h: "🛒 Bilinçli Tüketici", x: "• İhtiyacı kadar alır, israf etmez.<br>• Son kullanma tarihine ve <b>TSE</b> belgesine bakar.<br>• Fiş veya fatura ister.<br>• Su, elektrik ve doğal kaynakları tasarruflu kullanır.", ex: "", tip: "" },
        { h: "♻️ Geri Dönüşüm", x: "Kullanılmış atıkların işlenerek yeniden kullanılabilir hâle getirilmesidir.<br>Geri dönüştürülebilen atıklar: <b>kâğıt, cam, plastik, metal</b><br>Atık piller <b>atık pil kutusuna</b> atılmalıdır, çünkü toprağı ve suyu zehirler.", ex: "", tip: "Geri dönüşüm sayesinde ağaçlar kesilmez, enerji ve kaynak tasarrufu olur." },
        { h: "💧 Tasarruf", x: "• Dişlerimizi fırçalarken musluğu kapatırız.<br>• Odadan çıkarken ışığı söndürürüz.<br>• Buzdolabının kapağını açık bırakmayız.", ex: "", tip: "" }
      ],
      qs: [
        { q: "Aşağıdakilerden hangisi suyu tasarruflu kullanmaya örnektir?", o: ["Dişlerimizi fırçalarken musluğu kapatmak", "Bulaşıkları akan suyun altında uzun süre yıkamak", "Musluğu açık unutmak", "Arabayı her gün hortumla yıkamak"], e: "Musluğu kapatarak litrelerce suyu boşa harcamayız." },
        { q: "Kullanılmış piller nereye atılmalıdır?", o: ["Atık pil toplama kutusuna", "Çöp kutusuna", "Toprağa", "Lavaboya"], e: "Piller toprağı ve suyu zehirleyen maddeler içerir." },
        { q: "Aşağıdakilerden hangisi geri dönüşüm kutusuna atılmaz?", o: ["Meyve kabukları", "Cam şişe", "Gazete kâğıdı", "Metal içecek kutusu"], e: "Meyve kabukları organik atıktır. Cam, kâğıt ve metal geri dönüştürülür." },
        { q: "Bilinçli bir tüketici alışverişte hangisini yapar?", o: ["İhtiyacı kadar ürün alır.", "Reklamda gördüğü her ürünü alır.", "Fiş almaz.", "Son kullanma tarihine bakmaz."], e: "Bilinçli tüketici ihtiyacı kadar alır, israf etmez." },
        { q: "Ürünlerin güvenli ve standartlara uygun olduğunu gösteren belge hangisidir?", o: ["TSE belgesi", "Kimlik kartı", "Karne", "Pasaport"], e: "TSE, Türk Standartları Enstitüsü'nün verdiği belgedir." },
        { q: "Elektrik tasarrufu için hangisi yapılmalıdır?", o: ["Odadan çıkarken ışığı kapatmak", "Televizyonu açık bırakarak uyumak", "Gündüz tüm ışıkları yakmak", "Buzdolabı kapağını açık bırakmak"], e: "Kullanılmayan ışıkları kapatmak elektrik tasarrufu sağlar." },
        { q: "Kâğıtların geri dönüştürülmesinin en önemli yararı hangisidir?", o: ["Daha az ağaç kesilmesi", "Daha çok çöp oluşması", "Havanın ısınması", "Suların kirlenmesi"], e: "Kâğıt ağaçlardan yapılır. Geri dönüşüm ağaçları korur." }
      ]
    },
    {
      key: "f7", name: "Basit Elektrik Devreleri", emoji: "🔋",
      lesson: [
        { h: "🔋 Devre Elemanları", x: "• <b>Pil</b>: Devrenin enerji kaynağıdır. (+) ve (−) kutupları vardır.<br>• <b>Ampul</b>: Elektrik enerjisini ışığa dönüştürür.<br>• <b>Anahtar</b>: Devreyi açıp kapatır.<br>• <b>Bağlantı kabloları</b>: Elektriği iletir.", ex: "", tip: "Anahtar <b>kapalı</b> olunca devre tamamlanır ve ampul yanar. Anahtar <b>açık</b> olunca ampul söner." },
        { h: "⚠️ Elektriğin Güvenli Kullanımı", x: "• Prizlere çatal, tel gibi cisimler sokmamalıyız.<br>• Islak elle elektrikli araçlara dokunmamalıyız.<br>• Bir prize çok fazla cihaz takmamalıyız.<br>• Şehir elektriği çok tehlikelidir; deneylerimizi pille yapmalıyız.", ex: "", tip: "" }
      ],
      qs: [
        { q: "Basit bir elektrik devresinde enerji kaynağı hangisidir?", o: ["Pil", "Ampul", "Anahtar", "Kablo"], e: "Pil, devreye elektrik enerjisi sağlar." },
        { q: "Bir devrede ampulün yanması için anahtarın durumu nasıl olmalıdır?", o: ["Kapalı olmalı (devre tamamlanmalı)", "Açık olmalı", "Devreden çıkarılmalı", "Ters takılmalı"], e: "Anahtar kapalı olunca devre tamamlanır ve elektrik akar." },
        { q: "Aşağıdakilerden hangisi elektriği güvenli kullanmaya örnektir?", o: ["Prizlere çatal, tel gibi cisimler sokmamak", "Islak elle fişe dokunmak", "Elektrik kablosuyla oynamak", "Bir prize çok fazla cihaz takmak"], e: "Prize cisim sokmak elektrik çarpmasına neden olabilir." },
        { q: "Devrede elektrik enerjisini ışık enerjisine dönüştüren eleman hangisidir?", o: ["Ampul", "Pil", "Anahtar", "Kablo"], e: "Ampul ışık verir." },
        { q: "Aşağıdakilerden hangisi elektrikle çalışan bir araç değildir?", o: ["Pedallı bisiklet", "Buzdolabı", "Çamaşır makinesi", "Televizyon"], e: "Pedallı bisiklet kas gücüyle çalışır." },
        { q: "Bir devrede pil bitmişse ne olur?", o: ["Ampul yanmaz.", "Ampul daha parlak yanar.", "Anahtar kendiliğinden açılır.", "Kablolar uzar."], e: "Enerji kaynağı olmadan ampul yanmaz." },
        { q: "Pilin kaç kutbu vardır?", o: ["2 (artı ve eksi)", "1", "3", "4"], e: "Pilin (+) ve (−) olmak üzere iki kutbu vardır." }
      ]
    }
  ]
});
