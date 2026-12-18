// İngilizce, Din Kültürü ve Mantık — 4. sınıf. Her sorunun ilk şıkkı doğru cevaptır (uygulama şıkları karıştırır).
window.SUBJECTS = window.SUBJECTS || [];

SUBJECTS.push({
  key: "ing", name: "İngilizce", emoji: "🇬🇧", color: "#7B2CBF",
  topics: [
    {
      key: "e1", name: "Classroom Rules & Numbers", emoji: "🏫",
      lesson: [
        { h: "🏫 Classroom Rules (Sınıf Kuralları)", x: "<b>Open</b> the door. → Kapıyı aç.<br><b>Close</b> the window. → Pencereyi kapat.<br><b>Sit down</b>. → Otur. · <b>Stand up</b>. → Ayağa kalk.<br><b>Be quiet</b>, please. → Sessiz ol lütfen.<br><b>Don't</b> run in the classroom. → Sınıfta koşma.", ex: "Can I come in? → İçeri girebilir miyim?<br>Can I go out? → Dışarı çıkabilir miyim?<br>Can I sharpen my pencil? → Kalemimi açabilir miyim?", tip: "\"Don't\" bir şeyi yapmamamızı söyler." },
        { h: "🔢 Numbers (Sayılar)", x: "10 ten · 20 twenty · 30 thirty · 40 forty · 50 fifty · 60 sixty · 70 seventy · 80 eighty · 90 ninety · 100 one hundred", ex: "45 → forty-five · 72 → seventy-two", tip: "\"Forty\" yazılırken \"u\" yoktur: fo<b>r</b>ty ✔ (fourty ✘)" }
      ],
      qs: [
        { q: "\"Kapıyı aç.\" cümlesinin İngilizcesi hangisidir?", o: ["Open the door.", "Close the door.", "Open the window.", "Sit down."], e: "Open = aç, door = kapı." },
        { q: "Teacher: \"Be quiet, please!\"<br>Öğretmen ne istiyor?", o: ["Sessiz olmamızı", "Ayağa kalkmamızı", "Kapıyı kapatmamızı", "Pencereyi açmamızı"], e: "Be quiet = sessiz ol." },
        { q: "Sınıfa girmek için izin isterken ne söyleriz?", o: ["Can I come in?", "Can I go out?", "Sit down, please.", "Close the window."], e: "Come in = içeri girmek." },
        { q: "\"Forty-five\" hangi sayıdır?", o: ["45", "54", "40", "14"], e: "Forty = 40, five = 5 → 45." },
        { q: "\"Don't run in the classroom.\" cümlesinin anlamı nedir?", o: ["Sınıfta koşma.", "Sınıfta otur.", "Sınıfta koş.", "Sınıfta yemek ye."], e: "Don't run = koşma." },
        { q: "\"Seventy-two\" hangi sayıdır?", o: ["72", "27", "70", "62"], e: "Seventy = 70, two = 2 → 72." }
      ]
    },
    {
      key: "e2", name: "Nationality & Countries", emoji: "🌍",
      lesson: [
        { h: "🌍 Countries and Nationalities", x: "Türkiye → Turkish · Germany → German · England → English · France → French · Italy → Italian · Japan → Japanese · Russia → Russian · Spain → Spanish", ex: "Where are you from? → Nerelisin?<br>I'm from Türkiye. I'm Turkish. → Türkiye'denim. Türk'üm.", tip: "Ülke ve milliyet isimleri İngilizcede her zaman büyük harfle başlar." }
      ],
      qs: [
        { q: "\"Where are you from?\" sorusuna hangisi cevap olabilir?", o: ["I'm from Türkiye.", "I'm ten years old.", "I'm fine, thanks.", "My name is Ali."], e: "Where are you from? = Nerelisin?" },
        { q: "Japan → ?<br>Japonya'dan olan birine ne denir?", o: ["Japanese", "Japanish", "Japan", "Japon"], e: "Japan → Japanese." },
        { q: "\"I'm from Germany. I'm ______.\"", o: ["German", "Germany", "Germanish", "English"], e: "Germany → German." },
        { q: "\"İtalya\" kelimesinin İngilizcesi hangisidir?", o: ["Italy", "Italian", "Itali", "Italya"], e: "Ülke: Italy · Milliyet: Italian." },
        { q: "\"French\" olan insanlar hangi ülkedendir?", o: ["France", "Spain", "England", "Japan"], e: "France → French." }
      ]
    },
    {
      key: "e3", name: "Can / Can't & Adjectives", emoji: "🦸",
      lesson: [
        { h: "🦸 Can / Can't", x: "<b>can</b> = -ebilir, <b>can't</b> = -emez<br>Birds <b>can</b> fly. → Kuşlar uçabilir.<br>Fish <b>can't</b> walk. → Balıklar yürüyemez.", ex: "Can you swim? → Yes, I can. / No, I can't.", tip: "" },
        { h: "💪 Adjectives (Sıfatlar)", x: "strong → güçlü · weak → güçsüz<br>fast → hızlı · slow → yavaş<br>tall → uzun boylu · short → kısa<br>brave → cesur · clever → zeki", ex: "", tip: "" }
      ],
      qs: [
        { q: "\"Kuşlar uçabilir.\" cümlesinin İngilizcesi hangisidir?", o: ["Birds can fly.", "Birds can't fly.", "Birds can swim.", "Fish can fly."], e: "Can = -ebilir, fly = uçmak." },
        { q: "Which one is TRUE? (Hangisi doğrudur?)", o: ["A fish can swim.", "A fish can fly.", "A fish can run.", "A fish can climb trees."], e: "Balıklar yüzebilir (swim)." },
        { q: "\"Strong\" kelimesinin anlamı nedir?", o: ["Güçlü", "Hızlı", "Uzun", "Yavaş"], e: "Strong = güçlü." },
        { q: "\"Fast\" kelimesinin zıt anlamlısı hangisidir?", o: ["Slow", "Tall", "Strong", "Brave"], e: "Fast (hızlı) ↔ slow (yavaş)." },
        { q: "\"Can you ride a bike?\" — \"Yes, I ______.\"", o: ["can", "can't", "am", "do"], e: "Can ile sorulan soruya \"Yes, I can.\" diye cevap verilir." }
      ]
    },
    {
      key: "e4", name: "My Day & Free Time", emoji: "⏰",
      lesson: [
        { h: "📅 Days of the Week", x: "Monday (Pazartesi) · Tuesday (Salı) · Wednesday (Çarşamba) · Thursday (Perşembe) · Friday (Cuma) · Saturday (Cumartesi) · Sunday (Pazar)", ex: "", tip: "" },
        { h: "🌞 Daily Routines", x: "wake up → uyanmak · get dressed → giyinmek · have breakfast → kahvaltı yapmak · go to school → okula gitmek · have lunch → öğle yemeği yemek · do homework → ödev yapmak · go to bed → yatmak", ex: "What time is it? → Saat kaç?<br>It's seven o'clock. → Saat yedi.", tip: "" },
        { h: "⚽ Free Time", x: "play chess → satranç oynamak · ride a bike → bisiklet sürmek · read books → kitap okumak · play football → futbol oynamak", ex: "", tip: "" }
      ],
      qs: [
        { q: "\"Pazartesi\" gününün İngilizcesi hangisidir?", o: ["Monday", "Sunday", "Tuesday", "Friday"], e: "Monday = Pazartesi." },
        { q: "\"I have breakfast at 7 o'clock.\" cümlesinde ne anlatılıyor?", o: ["Saat 7'de kahvaltı yaparım.", "Saat 7'de uyurum.", "Saat 7'de okula giderim.", "Saat 7'de öğle yemeği yerim."], e: "Have breakfast = kahvaltı yapmak." },
        { q: "\"What time is it?\" sorusunun anlamı nedir?", o: ["Saat kaç?", "Bugün günlerden ne?", "Nasılsın?", "Kaç yaşındasın?"], e: "Time = zaman, saat." },
        { q: "Sunday'den sonra hangi gün gelir?", o: ["Monday", "Saturday", "Friday", "Thursday"], e: "Pazar (Sunday) → Pazartesi (Monday)." },
        { q: "\"Go to bed\" ifadesinin anlamı nedir?", o: ["Yatmak", "Uyanmak", "Kahvaltı yapmak", "Okula gitmek"], e: "Bed = yatak. Go to bed = yatmaya gitmek." },
        { q: "\"I like playing chess.\" diyen çocuk neyi sever?", o: ["Satranç oynamayı", "Futbol oynamayı", "Bisiklet sürmeyi", "Kitap okumayı"], e: "Chess = satranç." }
      ]
    },
    {
      key: "e5", name: "Jobs, Clothes & Food", emoji: "👩‍⚕️",
      lesson: [
        { h: "👩‍⚕️ Jobs (Meslekler)", x: "doctor → doktor · teacher → öğretmen · pilot → pilot · farmer → çiftçi · cook → aşçı · vet → veteriner · firefighter → itfaiyeci · police officer → polis", ex: "What does your father do? → He is a doctor.", tip: "" },
        { h: "🧥 Clothes & Weather", x: "T-shirt → tişört · trousers → pantolon · skirt → etek · jacket → ceket · boots → bot · gloves → eldiven · scarf → atkı<br>sunny → güneşli · rainy → yağmurlu · snowy → karlı · cold → soğuk · hot → sıcak", ex: "It's snowy. I need my gloves.", tip: "" },
        { h: "🍎 Food & Drinks", x: "I'm hungry. → Acıktım. · I'm thirsty. → Susadım.<br>Can I have an apple, please? → Bir elma alabilir miyim, lütfen?", ex: "", tip: "" }
      ],
      qs: [
        { q: "Hayvanları tedavi eden kişiye İngilizcede ne denir?", o: ["Vet", "Pilot", "Cook", "Farmer"], e: "Vet = veteriner." },
        { q: "\"It's snowy and cold. I need my ______.\"", o: ["gloves", "sunglasses", "shorts", "swimsuit"], e: "Karlı ve soğuk havada eldiven (gloves) giyeriz." },
        { q: "\"I'm thirsty.\" diyen bir çocuğun neye ihtiyacı vardır?", o: ["Su (water)", "Uyku (sleep)", "Kitap (book)", "Mont (jacket)"], e: "Thirsty = susamış." },
        { q: "\"He flies a plane. He is a ______.\"", o: ["pilot", "teacher", "doctor", "farmer"], e: "Uçak uçuran kişi pilottur." },
        { q: "\"Trousers\" kelimesinin anlamı nedir?", o: ["Pantolon", "Etek", "Gömlek", "Ayakkabı"], e: "Trousers = pantolon." },
        { q: "\"Can I have an apple, please?\" cümlesi ne için söylenir?", o: ["Bir elma istemek için", "Elma satmak için", "Elmaları saymak için", "Elma ağacı dikmek için"], e: "Can I have ...? = ... alabilir miyim?" }
      ]
    }
  ]
});

SUBJECTS.push({
  key: "din", name: "Din Kültürü", emoji: "🕌", color: "#2A9D8F",
  topics: [
    {
      key: "d1", name: "Günlük Hayatta Dinî İfadeler ve Temizlik", emoji: "🤲",
      lesson: [
        { h: "🤲 Dinî İfadeler", x: "• <b>Besmele</b> (Bismillahirrahmanirrahim): İşe başlarken söylenir. \"Rahman ve Rahim olan Allah'ın adıyla\" demektir.<br>• <b>Elhamdülillah</b>: \"Allah'a hamdolsun\" — şükür bildirir.<br>• <b>Selam</b> (Esselamu aleyküm): \"Allah'ın selamı ve esenliği üzerinize olsun\" — cevabı: Ve aleyküm selam.<br>• <b>İnşallah</b>: \"Allah izin verirse\"<br>• <b>Maşallah</b>: Beğeni ve hayranlık bildirir.", ex: "", tip: "" },
        { h: "🧼 Din ve Temizlik", x: "İslam dini temizliğe çok önem verir. Beden, elbise ve çevre temizliği önemlidir.<br>Namazdan önce belirli organları yıkayarak yapılan temizliğe <b>abdest</b> denir.", ex: "", tip: "" }
      ],
      qs: [
        { q: "Bir işe başlarken söylenen \"Bismillahirrahmanirrahim\" ifadesine ne ad verilir?", o: ["Besmele", "Tekbir", "Selam", "Kamet"], e: "Bu ifadeye besmele denir." },
        { q: "\"Esselamu aleyküm\" ifadesinin anlamı nedir?", o: ["Allah'ın selamı ve esenliği üzerinize olsun.", "Afiyet olsun.", "Kolay gelsin.", "Güle güle."], e: "Selamlaşma esenlik dilemektir." },
        { q: "\"Elhamdülillah\" ifadesinin anlamı nedir?", o: ["Allah'a hamdolsun.", "Allah büyüktür.", "Allah izin verirse.", "Allah korusun."], e: "Elhamdülillah şükür bildirir." },
        { q: "Namaz kılmadan önce belirli organları yıkayarak yapılan temizliğe ne denir?", o: ["Abdest", "Oruç", "Zekât", "Sadaka"], e: "Bu temizliğe abdest denir." },
        { q: "Gelecekte yapacağı bir iş için \"Allah izin verirse\" anlamında hangi ifade kullanılır?", o: ["İnşallah", "Maşallah", "Elhamdülillah", "Estağfurullah"], e: "İnşallah, Allah izin verirse demektir." }
      ]
    },
    {
      key: "d2", name: "Hz. Muhammed'in Hayatı", emoji: "🌙",
      lesson: [
        { h: "🌙 Hz. Muhammed'in Ailesi", x: "Hz. Muhammed <b>571</b> yılında <b>Mekke</b>'de doğdu.<br>• Babası: <b>Abdullah</b> (o doğmadan vefat etti)<br>• Annesi: <b>Âmine</b><br>• Süt annesi: <b>Halime</b><br>• Dedesi: <b>Abdülmuttalip</b><br>• Amcası: <b>Ebû Talip</b>", ex: "", tip: "" },
        { h: "🤝 Güvenilir İnsan", x: "Hz. Muhammed gençliğinde dürüstlüğü ve güvenilirliği ile tanındı. Bu yüzden ona <b>\"Muhammedü'l-Emin\"</b> (güvenilir Muhammed) denildi.", ex: "", tip: "" }
      ],
      qs: [
        { q: "Hz. Muhammed nerede doğmuştur?", o: ["Mekke", "Medine", "Kudüs", "Taif"], e: "Hz. Muhammed 571 yılında Mekke'de doğdu." },
        { q: "Hz. Muhammed'in annesinin adı nedir?", o: ["Âmine", "Halime", "Hatice", "Fatıma"], e: "Annesi Âmine Hatun'dur." },
        { q: "Hz. Muhammed'in süt annesi kimdir?", o: ["Halime", "Âmine", "Hatice", "Aişe"], e: "Süt annesi Halime'dir." },
        { q: "Hz. Muhammed'e gençliğinde güvenilir olduğu için verilen lakap hangisidir?", o: ["Muhammedü'l-Emin", "Halil", "Faruk", "Sıddık"], e: "Emin, güvenilir demektir." },
        { q: "Annesi vefat ettikten sonra Hz. Muhammed'e bakan dedesi kimdir?", o: ["Abdülmuttalip", "Ebû Talip", "Abdullah", "Hamza"], e: "Dedesi Abdülmuttalip ona baktı; o da vefat edince amcası Ebû Talip baktı." }
      ]
    },
    {
      key: "d3", name: "Kur'an-ı Kerim ve Güzel Ahlak", emoji: "📗",
      lesson: [
        { h: "📗 Kur'an-ı Kerim", x: "Kur'an-ı Kerim'de <b>114 sure</b> vardır. İlk suresi <b>Fatiha</b>, son suresi <b>Nas Suresi</b>'dir.", ex: "", tip: "" },
        { h: "💖 Güzel Ahlak", x: "Doğru sözlü olmak, yardımlaşmak, merhametli olmak, büyüklere saygı ve küçüklere sevgi göstermek, kul hakkı yememek güzel ahlakın göstergesidir.", ex: "", tip: "" }
      ],
      qs: [
        { q: "Kur'an-ı Kerim'in ilk suresi hangisidir?", o: ["Fatiha Suresi", "İhlas Suresi", "Nas Suresi", "Kevser Suresi"], e: "Kur'an-ı Kerim Fatiha suresiyle başlar." },
        { q: "Kur'an-ı Kerim'de kaç sure vardır?", o: ["114", "99", "30", "40"], e: "Kur'an-ı Kerim'de 114 sure vardır." },
        { q: "Aşağıdakilerden hangisi güzel ahlaka örnektir?", o: ["Doğru sözlü olmak", "Yalan söylemek", "Kul hakkı yemek", "Kibirli olmak"], e: "Doğruluk güzel ahlakın temelidir." },
        { q: "Kur'an-ı Kerim'in son suresi hangisidir?", o: ["Nas Suresi", "Fatiha Suresi", "Bakara Suresi", "Yasin Suresi"], e: "Son sure Nas Suresi'dir." },
        { q: "Komşusuna yardım eden, hayvanları besleyen bir kişi hangi güzel davranışı göstermektedir?", o: ["Merhamet ve yardımlaşma", "Kibir", "Cimrilik", "Kıskançlık"], e: "Yardım etmek merhametli olmanın göstergesidir." }
      ]
    }
  ]
});

SUBJECTS.push({
  key: "man", name: "Mantık ve Muhakeme", emoji: "🧩", color: "#F3722C",
  topics: [
    {
      key: "l1", name: "Örüntüler ve Şifreler", emoji: "🔁",
      lesson: [
        { h: "🔁 Örüntünün Kuralını Bulmak", x: "Sayıların arasındaki farka bak: Artıyor mu, azalıyor mu? Fark hep aynı mı, yoksa o da mı artıyor? Bazen kural çarpmadır (2, 4, 8, 16 → her seferinde 2 katı).", ex: "3, 5, 9, 15, 23 → farklar 2, 4, 6, 8 → sonraki fark 10 → 33", tip: "Farklar da bir örüntü olabilir! Farkların farkına bak. 🕵️" },
        { h: "🔴🔵 Tekrarlayan Şekiller", x: "Şekil örüntülerinde tekrar eden grubu bul. Grup kaç elemanlıysa, istenen sıra numarasını o sayıya böl; <b>kalana</b> bak.", ex: "🔴🔵🔵 tekrar ediyor (3'lü grup). 10. şekil: 10 ÷ 3 → kalan 1 → grubun 1. şekli 🔴", tip: "Kalan 0 ise grubun son şeklidir." },
        { h: "🔐 Şifreler", x: "Şifre sorularında her sembolün neyi gösterdiğini dikkatle eşleştir.", ex: "☀ = 1, 🌙 = 2, ⭐ = 3 ise ☀⭐🌙 = 132", tip: "" }
      ],
      qs: [
        { q: "2, 4, 8, 16, ? örüntüsünde ? yerine hangi sayı gelmelidir?", o: ["32", "24", "18", "20"], e: "Her sayı bir öncekinin 2 katıdır: 16 × 2 = 32." },
        { q: "1, 4, 9, 16, 25, ? örüntüsünde ? yerine hangi sayı gelmelidir?", o: ["36", "30", "35", "49"], e: "1×1, 2×2, 3×3, 4×4, 5×5, 6×6 = 36." },
        { q: "🔴🔵🔵🔴🔵🔵🔴🔵🔵 ... örüntüsü böyle devam ederse 10. şekil hangisi olur?", o: ["🔴", "🔵", "🟢", "🟡"], e: "3'lü grup tekrar ediyor. 10 ÷ 3 → kalan 1 → grubun ilk şekli 🔴." },
        { q: "🍎 = 3 ve 🍌 = 5 ise 🍎 + 🍎 + 🍌 kaçtır?", o: ["11", "13", "8", "10"], e: "3 + 3 + 5 = 11." },
        { q: "20, 17, 14, 11, ? örüntüsünde ? yerine hangi sayı gelmelidir?", o: ["8", "9", "7", "10"], e: "Her adımda 3 azalıyor: 11 − 3 = 8." },
        { q: "Bir makine kendisine verilen sayıyı 2 ile çarpıp 1 ekliyor. 5 verilince 11 veriyor. 7 verilirse ne verir?", o: ["15", "14", "16", "13"], e: "7 × 2 = 14, 14 + 1 = 15." },
        { q: "3, 5, 9, 15, 23, ? örüntüsünde ? yerine hangi sayı gelmelidir?", o: ["33", "31", "29", "35"], e: "Farklar 2, 4, 6, 8 şeklinde artıyor. Sonraki fark 10: 23 + 10 = 33." },
        { q: "☀ = 1, 🌙 = 2, ⭐ = 3 ise ⭐☀🌙 hangi sayıyı gösterir?", o: ["312", "321", "132", "213"], e: "⭐ = 3, ☀ = 1, 🌙 = 2 → 312." },
        { q: "A, C, E, G, ? harf örüntüsünde ? yerine hangi harf gelmelidir? (İngiliz alfabesi: A B C D E F G H I J ...)", o: ["I", "H", "J", "K"], e: "Birer harf atlanıyor: G'den sonra H atlanır, I gelir." }
      ]
    },
    {
      key: "l2", name: "Akıl Yürütme Problemleri", emoji: "🤔",
      lesson: [
        { h: "🤔 Sıralama Problemleri", x: "Birden fazla kişiyi karşılaştırırken bir çizgi çiz ve kişileri üzerine yerleştir.", ex: "Ali, Ece'den uzun; Ece, Can'dan uzun → Ali > Ece > Can. En kısa Can.", tip: "" },
        { h: "🚶 Sıradaki Yer", x: "Bir kişi baştan a., sondan b. sıradaysa sıradaki toplam kişi sayısı: <b>a + b − 1</b> (kişi iki kez sayıldığı için 1 çıkarılır).", ex: "Baştan 4., sondan 6. → 4 + 6 − 1 = 9 kişi", tip: "" },
        { h: "✂️ Kesme ve Aralık", x: "Bir ipi n parçaya ayırmak için <b>n − 1</b> kez kesmek yeterlidir.", ex: "4 parça için 3 kesik", tip: "Böyle sorularda kâğıda çizim yapmak çok işe yarar! ✏️" }
      ],
      qs: [
        { q: "Ali, Ece'den uzun; Ece de Can'dan uzundur. En kısa kimdir?", o: ["Can", "Ali", "Ece", "Hepsi eşit"], e: "Ali > Ece > Can. En kısa Can'dır." },
        { q: "Bir sırada Ayşe baştan 4., sondan 6. sıradadır. Sırada kaç kişi vardır?", o: ["9", "10", "11", "8"], e: "4 + 6 − 1 = 9 (Ayşe iki kez sayılmıştır)." },
        { q: "Bugün çarşamba ise 10 gün sonra hangi gün olur?", o: ["Cumartesi", "Cuma", "Pazar", "Perşembe"], e: "7 gün sonra yine çarşamba, 3 gün daha → cumartesi." },
        { q: "Bir çiftlikte tavuklar ve inekler vardır. Toplam 5 hayvanın 14 ayağı vardır. Çiftlikte kaç inek vardır?", o: ["2", "3", "1", "4"], e: "Hepsi tavuk olsaydı 10 ayak olurdu. Fazla 4 ayak → her inek 2 ayak fazla → 2 inek." },
        { q: "Bir kutuda 3 kırmızı ve 4 mavi top var. Gözümüz kapalı en az kaç top çekersek kesinlikle 1 mavi top almış oluruz?", o: ["4", "2", "5", "1"], e: "En kötü durumda önce 3 kırmızıyı çekeriz. 4. top kesinlikle mavidir." },
        { q: "Annem 35, ben 9 yaşındayım. Kaç yıl sonra annemin yaşı benim yaşımın 3 katı olur?", o: ["4", "3", "5", "6"], e: "4 yıl sonra annem 39, ben 13 yaşında olurum. 13 × 3 = 39 ✔" },
        { q: "Bir ipi 4 eş parçaya ayırmak için kaç kez kesmek gerekir?", o: ["3", "4", "5", "2"], e: "Parça sayısından 1 eksik kesik yeterlidir: 4 − 1 = 3." },
        { q: "Bir binada her katta 4 daire vardır. 1. kattaki daireler 1, 2, 3, 4 diye numaralandırılmıştır. 7. kattaki son dairenin numarası kaçtır?", o: ["28", "27", "24", "32"], e: "Her kat 4 daire: 7 × 4 = 28." },
        { q: "5 arkadaş birbirleriyle birer kez tokalaşırsa toplam kaç tokalaşma olur?", o: ["10", "20", "25", "5"], e: "1. kişi 4, 2. kişi 3, 3. kişi 2, 4. kişi 1 kişiyle tokalaşır: 4+3+2+1 = 10." },
        { q: "Bir kurbağa her gün 3 basamak çıkıp 1 basamak geri iniyor. 2 gün sonunda kaçıncı basamakta olur?", o: ["4", "6", "2", "5"], e: "Her gün 3 − 1 = 2 basamak ilerler. 2 günde 4 basamak." }
      ]
    },
    {
      key: "l3", name: "Şekiller ve Uzamsal Düşünme", emoji: "🧊",
      lesson: [
        { h: "🧊 Küp ve Zar", x: "Küpün <b>6 yüzü, 8 köşesi, 12 ayrıtı</b> vardır.<br>Bir oyun zarında karşılıklı yüzlerdeki sayıların toplamı <b>7</b>'dir: 1-6, 2-5, 3-4.", ex: "", tip: "" },
        { h: "🪞 Ayna ve Simetri", x: "Aynada sağ ve sol yer değiştirir. Simetri ekseni şekli iki eş parçaya ayırır.", ex: "Saat 3.00 aynada 9.00 gibi görünür.", tip: "" }
      ],
      qs: [
        { q: "Bir küpün kaç yüzü vardır?", o: ["6", "4", "8", "12"], e: "Küpün 6 kare yüzü vardır." },
        { q: "Bir küpün kaç köşesi vardır?", o: ["8", "6", "12", "4"], e: "Küpün üstte 4, altta 4 olmak üzere 8 köşesi vardır." },
        { q: "Tam 3.00'ü gösteren bir duvar saatinin aynadaki görüntüsü saati kaç gibi gösterir?", o: ["9.00", "3.00", "6.00", "12.00"], e: "Aynada sağ-sol yer değiştirir; akrep 3 yerine 9'u gösteriyormuş gibi görünür." },
        { q: "Kare bir kâğıt ortadan bir kez katlanıyor, katlı hâldeyken ortadan bir kez daha katlanıyor. Kâğıt açılınca kaç eş parça görülür?", o: ["4", "2", "3", "8"], e: "Her katlama parça sayısını 2 katına çıkarır: 1 → 2 → 4." },
        { q: "Bir oyun zarında karşılıklı yüzlerdeki sayıların toplamı 7'dir. 2'nin karşısında hangi sayı vardır?", o: ["5", "4", "6", "3"], e: "7 − 2 = 5." },
        { q: "Dikdörtgen bir bahçenin 4 köşesine birer ağaç, 4 kenarının tam ortasına da birer ağaç dikiliyor. Toplam kaç ağaç dikilir?", o: ["8", "4", "6", "12"], e: "4 köşe + 4 kenar ortası = 8 ağaç." },
        { q: "Bir üçgenin bir köşesini düz bir çizgiyle keserek atarsak yeni şeklin kaç köşesi olur?", o: ["4", "3", "5", "2"], e: "Kesilen 1 köşenin yerine 2 yeni köşe oluşur: 3 − 1 + 2 = 4." },
        { q: "Bir küpün kaç ayrıtı (kenarı) vardır?", o: ["12", "8", "6", "10"], e: "Üstte 4, altta 4, yanlarda 4 → 12 ayrıt." }
      ]
    }
  ]
});
