// Soru zorluk derecesi: 1 = Kolay, 2 = Orta, 3 = Zor.
// Soruda "d" alanı yazılıysa o kullanılır; yoksa sorunun yapısına bakılarak otomatik belirlenir:
// metin/okuma parçası uzunluğu, olumsuz soru kökü, işlem adımı sayısı, tablo-şekil yorumlama, uzun şıklar, açıklamanın uzunluğu.
(function () {
  var NEG = /(değildir|yanlıştır|olamaz|söylenemez|ulaşılamaz|yoktur|bulunmaz|kullanılmaz)\s*\??\s*$|hangisi(nde|ne|nin)?\s[^?]*\bdeğil/i;
  var STEP = /(kalan|geriye|toplam|farkı|katı|fazla|eksik|her biri|her birine|kaç tane|ortalama|günde|haftada|ayda|yılda|tanesi|indirim|para üstü|kaçar)/i;
  var VISUAL = /(tablo|grafik|şekilde|şekildeki|şemada|örüntü|şifre|sıralama|sırayla)/i;

  function plain(s) { return (window.GRAFIK ? GRAFIK.oku(s || "") : String(s || "")).replace(/\[\[(\d+)\/(\d+)\]\]/g, "$1/$2").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(); }

  // Sorunun temizlenmiş metin ölçüleri: puan ve değer aynı ölçüleri kullanır, metin bir kez temizlenir
  function sizes(q) {
    return { t: plain(q.q), avg: q.o.reduce(function (a, o) { return a + plain(o).length; }, 0) / q.o.length, e: plain(q.e).length };
  }
  function score(q, subjKey, topicName, z) {
    z = z || sizes(q);
    var t = z.t, sc = 0;
    if (q.p) sc += 2;
    if (t.length >= 110) sc++;
    if (t.length >= 180) sc++;
    if (NEG.test(t)) sc++;
    var nums = (t.match(/\d+(?:[.,]\d+)?/g) || []).length;
    if (nums >= 3) sc++;
    if (nums >= 5) sc++;
    if (nums >= 2 && STEP.test(t)) sc++;
    if (VISUAL.test(t)) sc++;
    // Senaryolu (uygulama) sorusu: soru kökünden önce en az bir anlatım cümlesi var
    if (t.split(/[.!?…]\s+(?=[A-ZÇĞİÖŞÜ"“0-9])/).length >= 2) sc++;
    if (z.avg > 35) sc++;
    if (z.e > 140) sc++;
    if (subjKey === "man" || /yeni nesil/i.test(topicName || "")) sc++;
    return sc;
  }
  function level(q, subjKey, topicName) {
    if (q.d === 1 || q.d === 2 || q.d === 3) return q.d;
    var sc = score(q, subjKey, topicName);
    return sc <= 1 ? 1 : sc <= 3 ? 2 : 3;
  }
  // Puan eşitliklerini çözmek için sürekli bir "zorluk değeri": yapısal puan + metin, şık ve açıklama uzunlukları
  function value(q, sc, z) {
    return sc * 100 + z.t.length + plain(q.p).length / 3 + z.avg + z.e / 4;
  }
  // Bir konunun sorularına seviye ver: belirgin zor sorular (puan ≥ 4) her zaman Zor; kalanlar konu içinde
  // zorluk değerine göre sıralanır: en kolay %40 Kolay, sonraki %40 Orta, en zor %20 Zor. Elle yazılmış "d" korunur.
  function assignTopic(qs, subjKey, topicName) {
    var free = [];
    qs.forEach(function (q) {
      if (q.d === 1 || q.d === 2 || q.d === 3) return;
      var z = sizes(q), sc = score(q, subjKey, topicName, z);
      if (sc >= 4) { q.d = 3; return; }
      free.push({ q: q, v: value(q, sc, z), s: sc });
    });
    free.sort(function (a, b) { return a.v - b.v; });
    var n = free.length;
    free.forEach(function (x, i) {
      var r = n > 1 ? i / (n - 1) : 0, d = r < 0.4 ? 1 : r < 0.8 ? 2 : 3;
      if (x.s === 0 && d > 2) d = 2;   // zorlaştıran hiçbir özelliği olmayan soru en fazla Orta olur
      if (x.s >= 2 && d < 2) d = 2;    // iki ya da daha fazla zorlaştıran özelliği olan soru en az Orta olur
      x.q.d = d;
    });
  }
  // Üretilen matematik soruları: türüne göre sabit seviye
  var GEN_LEVEL = { basamak: 1, yuvarlama: 1, toplama: 1, cikarma: 1, carpma: 2, bolme: 2, kesir: 2, zaman: 2 };

  window.ZORLUK = {
    level: level, score: score, assignTopic: assignTopic, genLevel: function (kind) { return GEN_LEVEL[kind] || 2; },
    LABELS: { 1: "Kolay", 2: "Orta", 3: "Zor" },
    ICONS: { 1: "🟢", 2: "🟡", 3: "🔴" }
  };
})();
