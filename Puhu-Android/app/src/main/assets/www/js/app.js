(function () {
  "use strict";

  // ---------- Veri hazırlığı ----------
  var ORDER = ["tr", "mat", "fen", "sos", "ing", "din", "man"];
  var SUBJ = (window.SUBJECTS || []).slice().sort(function (a, b) { return ORDER.indexOf(a.key) - ORDER.indexOf(b.key); });
  // Ek sorular ve konular (data-ek2.js)
  (window.EXTRA || []).forEach(function (x) {
    var S = null; SUBJ.forEach(function (s) { if (s.key === x.s) S = s; });
    if (!S) return;
    if (x.topic) {
      var bi = -1; if (x.before) S.topics.forEach(function (t, i) { if (t.key === x.before) bi = i; });
      if (bi >= 0) S.topics.splice(bi, 0, x.topic); else S.topics.push(x.topic);
      return;
    }
    S.topics.forEach(function (t) {
      if (t.key !== x.t) return;
      if (x.lesson) t.lesson = t.lesson.concat(x.lesson);
      if (x.qs) t.qs = t.qs.concat(x.qs);
    });
  });
  SUBJ.forEach(function (s) {
    s.topics.forEach(function (t) {
      t.qs.forEach(function (q, i) { q.id = s.key + "." + t.key + "." + i; q.s = s.key; q.t = t.key; });
      if (window.ZORLUK) ZORLUK.assignTopic(t.qs, s.key, t.name); // her soruya Kolay/Orta/Zor seviyesi (q.d)
    });
  });
  function subj(k) { for (var i = 0; i < SUBJ.length; i++) if (SUBJ[i].key === k) return SUBJ[i]; return null; }
  function topic(s, t) { var S = subj(s); if (!S) return null; for (var i = 0; i < S.topics.length; i++) if (S.topics[i].key === t) return S.topics[i]; return null; }

  var EXAMS = [
    { key: "proje70", emoji: "🏛️", name: "Proje Okulu Denemesi", desc: "70 soru · 120 dakika", kisa: "Proje okullarında yaygın düzen", note: "Proje imam hatip ortaokullarında yaygın format: Türkçe 15, Matematik 15, Fen 15, Sosyal 10, İngilizce 10, Din Kültürü 5", dist: { tr: 15, mat: 15, fen: 15, sos: 10, ing: 10, din: 5 }, min: 120 },
    { key: "tmf60", emoji: "📚", name: "Türkçe–Matematik–Fen Denemesi", desc: "60 soru · 120 dakika", kisa: "Bazı proje okullarının düzeni", note: "Bazı proje okullarının formatı: Türkçe 20, Matematik 20, Fen Bilimleri 20", dist: { tr: 20, mat: 20, fen: 20 }, min: 120 },
    { key: "burs40", emoji: "🏆", name: "Özel Okul Bursluluk Denemesi", desc: "40 soru · 60 dakika", kisa: "Özel okul sınavı tarzında", note: "Özel okul bursluluk sınavı tarzı, mantık-muhakeme soruları dahil", dist: { tr: 10, mat: 12, fen: 6, sos: 4, ing: 4, man: 4 }, min: 60 },
    { key: "mini20", emoji: "🚀", name: "Mini Deneme", desc: "20 soru · 30 dakika", kisa: "Kısa ve hızlı genel tekrar", note: "Kısa ve hızlı bir genel tekrar", dist: { tr: 5, mat: 6, fen: 3, sos: 2, ing: 2, man: 2 }, min: 30 }
  ];

  var BADGES = [
    { min: 0, e: "🐣", name: "Minik Kaşif" },
    { min: 30, e: "🔍", name: "Meraklı Öğrenci" },
    { min: 60, e: "📚", name: "Kitap Kurdu" },
    { min: 100, e: "🎯", name: "Bilgi Avcısı" },
    { min: 175, e: "🧩", name: "Soru Çözücü" },
    { min: 250, e: "🚀", name: "Süper Öğrenci" },
    { min: 375, e: "💡", name: "Parlak Zihin" },
    { min: 500, e: "🧠", name: "Dâhi Beyin" },
    { min: 750, e: "🌟", name: "Bilge Baykuş" },
    { min: 1000, e: "🦉", name: "Usta Puhu" },
    { min: 1500, e: "👑", name: "Efsane Puhu" },
    { min: 2000, e: "🏆", name: "Yıldız Şampiyonu" }
  ];
  var PRAISE = ["Harika! 🎉", "Süpersin! ⭐", "Bravo! 👏", "Doğru cevap! 🥳", "Mükemmel! 🌟", "Aferin sana! 💯"];
  var ENCOURAGE = ["Olsun, birlikte öğrenelim 💪", "Az kaldı! Açıklamayı oku 📖", "Hata yapmak öğrenmenin parçası 🌱", "Bir dahakine kesin bilirsin! 🙌"];

  // ---------- Kayıt ----------
  var KEY = "puhu4";
  function defaults() { return { name: "", onboarded: false, stars: 0, topics: {}, wrong: [], exams: [], sound: true, big: false, streak: { last: "", count: 0 }, answered: 0, correct: 0, pin: "", past: {} }; }
  // Eski kayıtlarda seviye adı (rozet) ile konu zorlukları aynı alandaydı; ayrılır
  function migrate(o) {
    if (typeof o.lvl === "string") { o.rank = o.lvl; o.lvl = {}; }
    return o;
  }
  var st = (function () { try { var d = JSON.parse(localStorage.getItem(KEY) || "{}"); var o = defaults(); for (var k in d) o[k] = d[k]; return migrate(o); } catch (e) { return defaults(); } })();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { } if (window.HATIR) HATIR.esitle(); }

  // ---------- Yardımcılar ----------
  function h(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function fmt(s) { return String(s).replace(/\[\[(\d+)\/(\d+)\]\]/g, '<span class="frac"><span class="n">$1</span><span class="d">$2</span></span>'); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function rnd(a) { return a[Math.floor(Math.random() * a.length)]; }
  function mmss(s) { s = Math.max(0, Math.round(s)); var m = Math.floor(s / 60), x = s % 60; return (m < 10 ? "0" : "") + m + ":" + (x < 10 ? "0" : "") + x; }
  function today() { var d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function starCount(p) { if (p == null) return 0; return p >= 90 ? 3 : p >= 70 ? 2 : p >= 40 ? 1 : 0; }
  function starsHtml(n, big) { var o = ""; for (var i = 0; i < 3; i++) o += '<span class="st ' + (i < n ? "on" : "") + (big ? " big" : "") + '">★</span>'; return o; }
  function badge() { var b = BADGES[0]; BADGES.forEach(function (x) { if (st.stars >= x.min) b = x; }); return b; }
  function nextBadge() { for (var i = 0; i < BADGES.length; i++) if (st.stars < BADGES[i].min) return BADGES[i]; return null; }
  function subjProgress(s) { var tot = 0; s.topics.forEach(function (t) { var r = st.topics[s.key + "." + t.key]; tot += starCount(r && r.best); }); return Math.round(tot / (s.topics.length * 3) * 100); }
  function touchStreak() {
    var t = today(); if (st.streak.last === t) return;
    var y = new Date(); y.setDate(y.getDate() - 1);
    var ys = y.getFullYear() + "-" + (y.getMonth() + 1) + "-" + y.getDate();
    st.streak.count = st.streak.last === ys ? st.streak.count + 1 : 1; st.streak.last = t;
    st.streak.best = Math.max(st.streak.best || 0, st.streak.count);
  }

  function owl(size, cls, mood) {
    var happy = mood === "happy" || mood === "celebrate", enc = mood === "encourage", cel = mood === "celebrate";
    var eyes = happy
      ? '<path d="M29 46 Q36 37 43 46 M57 46 Q64 37 71 46" stroke="#222" stroke-width="3.6" fill="none" stroke-linecap="round"/>'
      : '<circle class="pupil" cx="38" cy="' + (enc ? 47 : 46) + '" r="6.5" fill="#222"/><circle class="pupil" cx="62" cy="' + (enc ? 47 : 46) + '" r="6.5" fill="#222"/>' +
        '<circle cx="40" cy="' + (enc ? 44.5 : 43.5) + '" r="2.2" fill="#fff"/><circle cx="64" cy="' + (enc ? 44.5 : 43.5) + '" r="2.2" fill="#fff"/>' +
        (enc ? '<path d="M26 35 Q35 31 44 35 M56 35 Q65 31 74 35" stroke="#6E4528" stroke-width="2.6" fill="none" stroke-linecap="round"/>' : "");
    var cheeks = happy
      ? '<ellipse cx="26" cy="55" rx="5.5" ry="3.2" fill="#FF8FA3" opacity=".75"/><ellipse cx="74" cy="55" rx="5.5" ry="3.2" fill="#FF8FA3" opacity=".75"/>'
      : '<ellipse cx="27" cy="56" rx="4.2" ry="2.4" fill="#FF8FA3" opacity=".42"/><ellipse cx="73" cy="56" rx="4.2" ry="2.4" fill="#FF8FA3" opacity=".42"/>';
    var wings = cel
      ? '<path d="M20 62 Q7 46 16 32" stroke="#6E4528" stroke-width="5.5" fill="none" stroke-linecap="round"/><path d="M80 62 Q93 46 84 32" stroke="#6E4528" stroke-width="5.5" fill="none" stroke-linecap="round"/>'
      : '<path d="M22 70 Q14 58 20 46" stroke="#6E4528" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M78 70 Q86 58 80 46" stroke="#6E4528" stroke-width="5" fill="none" stroke-linecap="round"/>';
    var fx = cel
      ? '<path d="M12 22 l2 -5 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2z" fill="#FFD166"/><path d="M86 16 l1.6 -4 l1.6 4 l4 1.6 l-4 1.6 l-1.6 4 l-1.6 -4 l-4 -1.6z" fill="#FFD166"/>'
      : happy ? '<circle cx="14" cy="30" r="2.6" fill="#FFD166"/><circle cx="88" cy="28" r="2.2" fill="#FFD166"/>' : "";
    return '<svg class="owl ' + (cls || "") + '" width="' + size + '" height="' + size + '" viewBox="0 0 100 100" aria-hidden="true">' +
      '<path d="M28 38 L22 22 L40 31Z M72 38 L78 22 L60 31Z" fill="#6E4528"/>' +
      '<ellipse cx="50" cy="58" rx="34" ry="36" fill="#8D5B3A"/><ellipse cx="50" cy="67" rx="22" ry="24" fill="#F1D2AE"/>' +
      '<circle cx="36" cy="45" r="14" fill="#fff"/><circle cx="64" cy="45" r="14" fill="#fff"/>' +
      eyes + cheeks +
      '<path d="M45 55 L55 55 L50 64 Z" fill="#FFB703"/>' +
      wings +
      '<path d="M50 9 L78 19 L50 29 L22 19 Z" fill="#2B2D42"/><rect x="34" y="21" width="32" height="7" rx="2" fill="#2B2D42"/>' +
      '<path d="M74 20 L76 34" stroke="#FFB703" stroke-width="2"/><circle cx="76" cy="35" r="3" fill="#FFB703"/>' + fx + "</svg>";
  }

  // ---------- Ses efektleri ----------
  var actx = null;
  function tone(freqs, dur, type) {
    if (!st.sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === "suspended") actx.resume();
      var t = actx.currentTime;
      freqs.forEach(function (fq, i) {
        var o = actx.createOscillator(), g = actx.createGain();
        o.type = type || "sine"; o.frequency.value = fq;
        g.gain.setValueAtTime(0.0001, t + i * dur);
        g.gain.exponentialRampToValueAtTime(0.22, t + i * dur + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + (i + 1) * dur);
        o.connect(g); g.connect(actx.destination);
        o.start(t + i * dur); o.stop(t + (i + 1) * dur + 0.05);
      });
    } catch (e) { }
  }
  var sfx = {
    ok: function () { tone([660, 880], 0.12); },
    bad: function () { tone([240, 190], 0.18, "triangle"); },
    win: function () { tone([523, 659, 784, 1047], 0.13); },
    tap: function () { tone([520], 0.05); }
  };

  // ---------- Sesli okuma ----------
  function fracSuffix(n) {
    n = +n; var last = n % 10;
    var m1 = { 1: "'de", 2: "'de", 3: "'te", 4: "'te", 5: "'te", 6: "'da", 7: "'de", 8: "'de", 9: "'da" };
    if (last) return m1[last];
    var tens = { 10: "'da", 20: "'de", 30: "'da", 40: "'ta", 50: "'de", 60: "'ta", 70: "'te", 80: "'de", 90: "'da" };
    return tens[n % 100] || "'de";
  }
  // Kesirler akıcı okunsun: "3/4'ünü" → "dörtte üçünü" (ek, paya ses uyumuyla bitişik eklenir)
  var NUM_W = ["sıfır", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz", "on"];
  function harm(word, suf) {
    var lv = (word.match(/[aeıioöuü](?=[^aeıioöuü]*$)/) || ["e"])[0];
    var hi = { a: "ı", ı: "ı", o: "u", u: "u", e: "i", i: "i", ö: "ü", ü: "ü" }[lv], lo = /[aıou]/.test(lv) ? "a" : "e";
    return suf.replace(/[aeıioöuü]/g, function (v) { return /[ıiuü]/.test(v) ? hi : lo; });
  }
  function fracSay(a, b, suf) {
    var den = +b <= 10 ? NUM_W[+b] + fracSuffix(b).slice(1) : b + fracSuffix(b);
    var num = +a <= 10 ? NUM_W[+a] : a;
    if (suf) {
      var raw = suf; suf = suf.toLowerCase().replace(/^s(?=[aeıioöuü])/, "");
      if (+a <= 10) {
        if (/[aeıioöuü]$/.test(num)) num += harm(num, "s" + suf);
        else { if (num === "dört") num = "dörd"; num += harm(num, suf); }
      } else num += "'" + raw;
    }
    return " " + den + " " + num + " ";
  }
  function plain(html) {
    return (window.GRAFIK ? GRAFIK.oku(html) : String(html))
      .replace(/\[\[(\d+)\/(\d+)\]\](?:['’]([a-zçğıöşü]+))?/gi, function (m, a, b, x) { return fracSay(a, b, x); })
      .replace(/<br\s*\/?>/gi, ". ").replace(/<\/(td|th|li|tr)>/gi, ", ")
      // Kalın yazılan hece ya da ekten önceki etiket sözcüğü bölmesin: "İ<b>hra</b>cat", "<b>Bayramı</b>'nda"
      .replace(/([0-9A-Za-zÇĞİÖŞÜçğıöşüâîû])<\/?(?:b|i|u|em|strong|mark)>(?=[a-zçğıöşüâîû]|['’][a-zçğıöşü])/g, "$1")
      .replace(/<[^>]+>/g, " ")
      .replace(/&nbsp;/g, " ").replace(/[→•·]/g, ", ")
      .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu, " ")
      .replace(/\s+/g, " ").trim();
  }
  // Ekrandaki metni kulağa doğal gelecek şekilde okunuşa çevirir (sembol, birim, kısaltma, kesir).
  var UNIT_W = { "km²": "kilometrekare", "m²": "metrekare", "cm²": "santimetrekare", "mm²": "milimetrekare", "m³": "metreküp", "cm³": "santimetreküp", km: "kilometre", cm: "santimetre", mm: "milimetre", m: "metre", kg: "kilogram", g: "gram", mL: "mililitre", ml: "mililitre", L: "litre", sn: "saniye", dk: "dakika", sa: "saat", TL: "lira" };
  var UFRAC_P = { "½": [1, 2], "¼": [1, 4], "¾": [3, 4], "⅓": [1, 3], "⅔": [2, 3] };
  // Sayının okunuşu: 45728 → "kırk beş bin yedi yüz yirmi sekiz"
  function numSay(d) {
    var n = +d, out = [], bas = ["", " bin", " milyon", " milyar"], i = 0;
    if (!n || d.length > 12) return n ? d : "sıfır";
    for (; n; n = Math.floor(n / 1000), i++) {
      var u = n % 1000, y = Math.floor(u / 100), o = Math.floor(u / 10) % 10, b = u % 10;
      if (!u) continue;
      var w = (y ? (y > 1 ? NUM_W[y] + " " : "") + "yüz " : "") + (o ? ["", "on", "yirmi", "otuz", "kırk", "elli", "altmış", "yetmiş", "seksen", "doksan"][o] + " " : "") + (b ? NUM_W[b] : "");
      out.unshift(i === 1 && u === 1 ? "bin" : w.trim() + bas[i]);
    }
    return (d.match(/^0+/) ? d.match(/^0+/)[0].replace(/0/g, "sıfır ") : "") + out.join(" ");
  }
  // Cümle sonundaki "= 8." sıra sayısı ("sekizinci") sanılmasın; "4. sınıf", "Baştan 4., sondan 6." olduğu gibi kalır
  function numEnd(t, en) {
    return t.replace(/(^|[^\d.,]|[^\d][.,])(\d+(?:[.,]\d+)?)(?:\.{2,}(?:\s*,)?|\.(?:\s*,)?(?=\s*$|\s+[^\sa-zçğıöşü]|\s+(?:ikide|üçte|dörtte|beşte|altıda|yedide|sekizde|dokuzda|onda) ))/g, function (m, pre, d, at) {
      var once = t.slice(0, at) + pre, son = /^\s*$/.test(t.slice(at + m.length)), sonra = t.slice(at + m.length).trim();
      if (/(baştan|sondan|soldan|sağdan)\s*$/i.test(once) || /^(Sınıf|Dünya|Yüzyıl|Ünite|Bölüm|Dönem|Murat|Mehmet|Mahmut|Selim)(?![a-zçğıöşü])/.test(sonra)) return m;
      if (en || /[.,]/.test(d)) return pre + d + (son ? "" : ",");
      return pre + numSay(d) + (!son && /(^|[.!?:]\s*)$/.test(once) ? "," : ".");
    });
  }
  // Harf harf okunmasın: telefonun Türkçe sesi tanımadığı BÜYÜK HARFLİ sözcüğü (KAPAN, CADDE), sonu iki ünsüzle biten bazı sözcükleri
  // ve rakamdan sonra gelmeyen birimleri ("kaç cm'dir?", "(kg)") kısaltma sanıp harfler. Gerçek kısaltmalar (TDK, GB, TRT) olduğu gibi kalır.
  var HRF = "A-Za-zÀ-ɏ", OKU = { "nötr": "nötür", asr: "asır", necm: "necim", azm: "azim", "fıtr": "fıtır", nahl: "nahıl", sevr: "sevir", ibn: "ibin", adl: "adıl", alg: "alk", unesco: "unesko", pzt: "pazartesi", cmt: "cumartesi" };
  var OKU_RE = new RegExp("(^|[^" + HRF + "])(" + Object.keys(OKU).join("|").replace(/i/g, "[iİ]") + ")(?![" + HRF + "])", "gi");
  function kelimeOku(t) {
    return t.replace(new RegExp("(^|[^" + HRF + "])(km²|m²|cm²|mm²|m³|cm³|km|cm|mm|kg|mL)(?![" + HRF + "²³])", "g"), function (m, p, u) { return p + UNIT_W[u]; })
      .replace(/(metre|gram|litre|kare|küp|dakika|saniye)['’](?=[a-zçğıöşü])/g, "$1")
      .replace(/(^|[^A-Za-zÀ-ɏ])([A-ZÇĞİÖŞÜÂÎÛ]{2,})(?![A-Za-zÀ-ɏ])/g, function (m, p, w) {
        return p + (!/^[IVXLCDM]+$/.test(w) && (w.length > 3 && /[AEIİOÖUÜÂÎÛ]/.test(w) || /^(EN|BU|VE|AÇ|AY|EV|EL|ÜÇ|İKİ|ALT|ÜST|İLK)$/.test(w) || /^(?:[^AEIİOÖUÜÂÎÛ][AEIİOÖUÜÂÎÛ][^AEIİOÖUÜÂÎÛ]|[AEIİOÖUÜÂÎÛ][^AEIİOÖUÜÂÎÛ][AEIİOÖUÜÂÎÛ])$/.test(w)) ? w.toLocaleLowerCase("tr") : w);
      })
      .replace(OKU_RE, function (m, p, w) { var o = OKU[w.toLocaleLowerCase("tr")]; return p + (!o ? w : /^[A-ZÇĞİÖŞÜ]/.test(w) ? o.charAt(0).toLocaleUpperCase("tr") + o.slice(1) : o); });
  }
  function speechText(html, en) {
    // İngilizce metinde "I" (ben) Roma rakamı sanılmasın
    var t = en ? plain(html).replace(/\bI(?=['’\s])/g, "\u0001") : plain(html);
    t = numEnd(t
      // Üçerli gruplanmış sayılar tek sayı olarak okunsun: "45 728" → "45728"
      .replace(/(^|[^\d.,])(\d{1,3}(?: \d{3})+)(?!\d)/g, function (m, pre, d) { return pre + d.replace(/ /g, ""); })
      .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, " ve ").replace(/&quot;/g, "")
      .replace(/([½¼¾⅓⅔])(?:['’]([a-zçğıöşü]+))?/gi, function (m, c, x) { var p = UFRAC_P[c]; return p ? fracSay(p[0], p[1], x) : m; })
      .replace(/\(s\.a\.v\.?\)/gi, " sallallahu aleyhi ve sellem ").replace(/\bHz\./g, "Hazreti")
      // Türkçe ses "sure" sözcüğünü İngilizce "sure" gibi okuyor: uzun u ile verilir ("suret" ve İngilizce metin değişmez)
      .replace(/(^|[^A-Za-zÀ-ɏ])([Ss])ure(?!t)/g, en ? "$&" : "$1$2ûre").replace(/T\.C\./g, "Te Ce")
      .replace(/\bvb\./gi, "ve benzeri").replace(/(^|[\s(])(?:örn|Örn)\./g, "$1örneğin").replace(/\bdk\./gi, "dakika").replace(/\bsn\./gi, "saniye").replace(/\bsa\./gi, "saat").replace(/\bs\.\s?(\d)/g, "sayfa $1")
      .replace(/\bTBMM\b/g, "Te Be Me Me").replace(/\bTSE\b/g, "Te Se E").replace(/\bTDK\b/g, "Te De Ka").replace(/\bKKTC\b/g, "Ka Ka Te Ce").replace(/\bLED\b/g, "led")
      .replace(/\bMEB\b/g, "Meb").replace(/\bAFAD\b/g, "Afad").replace(/\bTEMA\b/g, "Tema")
      .replace(/(\d+)\s*\/\s*(\d+)(?:['’]([a-zçğıöşü]+))?/gi, function (m, a, b, x) { return fracSay(a, b, x); })
      .replace(/~\s*(\d)/g, "yaklaşık $1")
      .replace(/%\s?(\d+)/g, "yüzde $1")
      .replace(/(\d)\s*°C/g, "$1 derece").replace(/(\d)\s*°/g, "$1 derece").replace(/₺/g, " lira")
      .replace(/(\d)\s*(km²|m²|cm²|mm²|m³|cm³|km|cm|mm|kg|mL|ml|sn|dk|sa|TL|m|g|L)(?![a-zA-ZçğıöşüÇĞİÖŞÜ])/g, function (m, d, u) { return d + " " + UNIT_W[u]; })
      .replace(/\s*×\s*/g, " çarpı ").replace(/\s*÷\s*/g, " bölü ").replace(/\s*=\s*/g, " eşittir ").replace(/(\d)\s*\+\s*(?=\d)/g, "$1 artı ")
      .replace(/(\d)\s*[−–-]\s*(?=\d)/g, "$1 eksi ").replace(/(\d)\s*<\s*(?=\d)/g, "$1 küçüktür ").replace(/(\d)\s*>\s*(?=\d)/g, "$1 büyüktür ")
      .replace(/[“”"«»]/g, "").replace(/\s*…\s*/g, ", ").replace(/\s*[—–]\s*/g, ", ").replace(/_+/g, " boşluk ")
      // Öncüllerdeki "I. II. III." numaraları ve şık harfleri doğal okunsun
      .replace(/(^|[\s.,:;])(IV|III|II|I|V)\.\s+(?=[A-ZÇĞİÖŞÜ0-9])/g, function (m, pre, r) { return pre + { I: "Bir", II: "İki", III: "Üç", IV: "Dört", V: "Beş" }[r] + ", "; })
      .replace(/(^|[\s.,:;?!])([A-E])\)\s+/g, function (m, pre, L) { return (pre.trim() ? pre + " " : ". ") + L + " şıkkı, "; })
      // Şıklardaki tek başına Roma rakamları ("Yalnız I", "I ve III"); İngilizcedeki "I" bozulmasın diye yalnızca bu kalıplarda
      .replace(/\b(IV|III|II)\b/g, function (m) { return { II: "iki", III: "üç", IV: "dört" }[m]; })
      .replace(/(Yalnız |ve |, )I\b/g, "$1bir").replace(/\bI(?=( ve |, ?)(bir|iki|üç|dört)\b)/g, "bir")
      // Parantez içleri kısa bir duraklamayla okunsun
      .replace(/\s*\(([^()]{1,120})\)/g, ", $1,")
      .replace(/\s+([.,!?;:])/g, "$1").replace(/([,;:])\s*(?=[,.!?])/g, "").replace(/([?!])\s*\./g, "$1").replace(/\.\s*\./g, ".")
      .replace(/,{2,}/g, ",").replace(/^[\s.,]+/, "").replace(/\s+/g, " ").replace(/\u0001/g, "I").trim(), en);
    return en ? t : kelimeOku(t);
  }
  var spTok = 0;
  // ---------- İngilizce okuma ----------
  // İngilizce konularda İngilizce kelimeler İngiliz aksanıyla, Türkçe açıklamalar Türkçe sesle okunur.
  // İngilizce parçalar ⟪ ⟫ işaretleriyle sarılır; telefon tarafı her parçayı kendi diliyle seslendirir.
  var EN_W = {}, EN_AMB = { a: 1, an: 1, on: 1, o: 1, i: 1, pilot: 1, bot: 1, ten: 1, me: 1, bus: 1 };
  ("a an the and or but not no yes of to in on at for with from by up down out off about into over under after before " +
   "i me my mine you your yours he him his she her hers it its we us our they them their this that these those there here " +
   "what where when who whose which why how many much some any all every very too also please thanks thank sorry hello hi bye goodbye " +
   "am is are was were be been do does did don't doesn't didn't can can't cannot could will won't would should must have has had haven't hasn't " +
   "i'm you're he's she's it's we're they're isn't aren't i've let's what's where's o'clock ok okay " +
   "get got go goes going went come comes came make makes take takes give like likes love loves want wants need needs know think see look " +
   "listen speak say tell ask answer read write draw paint cut fold mix stick colour color count open close sit stand run walk jump swim fly climb " +
   "dance sing play plays playing ride drive cook eat drink sleep wake help helps work works wash brush wear put sharpen borrow lend clean " +
   "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty " +
   "thirty forty fourty fifty sixty seventy eighty ninety hundred thousand first second third " +
   "monday tuesday wednesday thursday friday saturday sunday day days week weekend today tomorrow yesterday morning afternoon evening night time " +
   "january february march april may june july august september october november december month year years old " +
   "red blue yellow green orange purple pink white black brown grey gray colours colors " +
   "big small little long short tall fast slow strong weak brave clever kind funny happy sad angry tired hungry thirsty sick ill fine good bad nice " +
   "beautiful cute ugly new hot cold warm cool sunny rainy snowy windy cloudy stormy foggy weather curly straight blond fat thin young " +
   "classroom school class lesson teacher student pupil friend friends book books pen pencil eraser rubber ruler bag notebook desk chair door window board " +
   "paper scissors glue crayon sharpener homework rules quiet " +
   "family mother father mom mum dad sister brother grandmother grandfather grandma grandpa baby uncle aunt cousin people man woman boy girl child children " +
   "doctor teacher farmer cook vet nurse driver firefighter police officer policeman chef dentist singer dancer pilot engineer waiter jobs job " +
   "apple apples banana orange cake bread milk water juice tea egg eggs cheese chicken fish meat rice soup salad pizza sandwich food drinks breakfast lunch dinner " +
   "t shirt shirt trousers skirt dress jacket coat boots shoes socks hat cap gloves scarf shorts sunglasses swimsuit clothes umbrella " +
   "cat dog bird birds horse cow sheep duck rabbit mouse lion tiger elephant monkey bear snake frog animal animals " +
   "head eyes eye ears nose mouth hair hand hands arm leg legs foot feet face teeth " +
   "house home room kitchen bedroom bathroom garden park hospital bed table car plane train bus bike bicycle street city country countries " +
   "turkey turkish germany german england english france french italy italian japan japanese russia russian spain spanish america american " +
   "china chinese nationality nationalities name hobby hobbies free fun chess football basketball tennis volleyball games game toys toy " +
   "science experiment trees tree flower flowers sun moon star sky rain snow wind world music art sport picture photo " +
   "routines daily dressed homework adjectives numbers true false right wrong").split(" ").forEach(function (w) { if (w) EN_W[w] = 1; });
  var WRD = /[A-Za-zÇĞİÖŞÜçğıöşüâîû]+(?:['’][A-Za-zçğıöşü]+)*/g;
  function enMark(t) {
    var toks = [], last = 0, m;
    function push(x, c) { if (x) toks.push({ x: x, c: c }); }
    WRD.lastIndex = 0;
    while ((m = WRD.exec(t))) {
      push(t.slice(last, m.index), "n"); last = m.index + m[0].length;
      var w = m[0], k = w.toLowerCase().replace(/’/g, "'"), base = k.split("'")[0];
      if (/[çğıöşüâîû]/.test(k)) push(w, "t");
      else if (EN_W[k]) push(w, EN_AMB[k] ? "a" : "e");
      else if (k.indexOf("'") > 0 && EN_W[base] && !EN_AMB[base]) { push(w.slice(0, base.length), "e"); push(w.slice(base.length + 1), "t"); }
      else push(w, "t");
    }
    push(t.slice(last), "n");
    // İki dilde de olan kısa kelimeler ("a", "on", "o") araya noktalama girmeden bitişen İngilizce kelime varsa İngilizce sayılır
    function sp(x) { return x && x.c === "n" && /^[\s'-]+$/.test(x.x); }
    toks.forEach(function (o, i) {
      if (o.c !== "a") return;
      var l = sp(toks[i - 1]) ? toks[i - 2] : null, r = sp(toks[i + 1]) ? toks[i + 2] : null;
      o.c = (l && l.c === "e") || (r && (r.c === "e" || r.c === "a")) ? "e" : "t";
    });
    var out = "", inEn = false;
    toks.forEach(function (o, i) {
      if (o.c === "e") { if (!inEn) { out += "⟪"; inEn = true; } out += o.x; return; }
      if (o.c === "n" && inEn) {
        var nx = null; for (var j = i + 1; j < toks.length; j++) if (toks[j].c !== "n") { nx = toks[j].c; break; }
        if (nx === "e" && !/[→=:;]/.test(o.x)) { out += o.x; return; }
        var p = o.x.match(/^[?.!,]*/)[0]; out += p + "⟫" + o.x.slice(p.length); inEn = false; return;
      }
      if (inEn) { out += "⟫"; inEn = false; }
      out += o.x;
    });
    if (inEn) out += "⟫";
    return out.replace(/⟪⟫/g, "");
  }
  function enSegs(t) {
    var a = [], re = /⟪([^⟫]*)⟫/g, last = 0, m;
    while ((m = re.exec(t))) { if (m.index > last) a.push({ en: false, t: t.slice(last, m.index) }); a.push({ en: true, t: m[1] }); last = m.index + m[0].length; }
    if (last < t.length) a.push({ en: false, t: t.slice(last) });
    return a.filter(function (s) { return /[A-Za-z0-9ÇĞİÖŞÜçğıöşü]/.test(s.t); });
  }
  function speak(text, en) {
    if (en === undefined) { var c = cur(); en = !!(c && c.s === "ing"); }
    var t = speechText(text, en);
    if (!t) return;
    if (en) t = enMark(t);
    try { if (window.Android && Android.speak) { if (Android.ttsOk && !Android.ttsOk()) toast("Telefonunda Türkçe ses paketi bulunamadı 😕"); Android.speak(t); return; } } catch (e) { }
    if ("speechSynthesis" in window) {
      speechSynthesis.cancel();
      var all = speechSynthesis.getVoices();
      var tv = all.filter(function (x) { return /^tr/i.test(x.lang); });
      var v = tv.filter(function (x) { return x.name === st.voice; })[0] || tv.filter(function (x) { return /natural|online|google|enhanced|premium/i.test(x.name); })[0] || tv[0];
      var ev = all.filter(function (x) { return /^en[-_]GB/i.test(x.lang); }), eb = ev.filter(function (x) { return /natural|online|google|enhanced|premium/i.test(x.name); })[0] || ev[0];
      var segs = enSegs(t);
      // Konuşmanın bittiği "Puhu Anlatıyor" ekranına bildirilir (yalnızca en son başlatılan konuşma için)
      var tok = ++spTok, boy = 0, bas = segs.map(function (s) { var x = boy; boy += s.t.length; return x; });
      segs.forEach(function (s, i) {
        var u = new SpeechSynthesisUtterance(s.t); u.rate = st.rate || 0.95; u.pitch = 1;
        if (s.en) { u.lang = "en-GB"; if (eb) u.voice = eb; } else { u.lang = "tr-TR"; if (v) u.voice = v; }
        if (i === 0) u.onstart = function () { if (tok === spTok && window.onTtsState) onTtsState("start"); };
        u.onboundary = function (e) { if (tok === spTok && window.onTtsRange && e.name !== "sentence") onTtsRange(bas[i] + e.charIndex, bas[i] + e.charIndex + (e.charLength || (/^\S*/.exec(s.t.slice(e.charIndex))[0].length)), boy); };
        if (i === segs.length - 1) u.onend = function () { if (tok === spTok && window.onTtsState) onTtsState("done"); };
        u.onerror = function (e) { if (tok === spTok && window.onTtsState) onTtsState(e && /interrupt|cancel/.test(e.error) ? "stop" : "done"); };
        speechSynthesis.speak(u);
      });
    } else toast("Sesli okuma bu cihazda desteklenmiyor");
  }
  var RD = null;
  function rdBar() {
    var el = document.getElementById("rdbar");
    if (!RD) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement("div"); el.id = "rdbar"; document.body.appendChild(el); }
    el.innerHTML = '<span class="rd-t">🔊 ' + (RD.paused ? "Durduruldu" : "Sesli dinleniyor") + " <small>" + Math.min(RD.i + 1, RD.parts.length) + "/" + RD.parts.length + "</small></span>" +
      (RD.paused ? '<button data-act="rdResume">▶ Devam et</button>' : '<button data-act="rdPause">⏸ Durdur</button>') +
      '<button class="x" data-act="rdStop" aria-label="Kapat">✕</button>';
  }
  function rdNext() {
    if (!RD || RD.paused) return;
    if (RD.i >= RD.parts.length) { RD = null; rdBar(); return; }
    RD.busy = true; speak(RD.parts[RD.i], RD.en); rdBar();
  }
  function readAloud(text, en) {
    if (en === undefined) { var c = cur(); en = !!(c && c.s === "ing"); }
    var t = speechText(text, en); if (!t) return;
    // Her parça bir ya da birkaç kısa cümle (çok kısa parçalar arasında uzun boşluk olmasın)
    var parts = [], buf = "";
    (t.match(/[^.!?…:;]+[.!?…:;]*\s*/g) || [t]).forEach(function (p) { p = p.trim(); if (!p) return; buf = buf ? buf + " " + p : p; if (buf.length >= 60) { parts.push(buf); buf = ""; } });
    if (buf) parts.push(buf);
    if (!RD) {
      var prev = window.onTtsState;
      if (!window.__rdHook) {
        window.__rdHook = true;
        window.onTtsState = function (s) {
          if (RD && RD.busy) { if (s === "done") { RD.busy = false; RD.i++; setTimeout(rdNext, 120); } return; }
          if (window.__ttsPrev) window.__ttsPrev(s);
        };
        window.__ttsPrev = prev;
      }
    }
    RD = { parts: parts, i: 0, en: en, paused: false, busy: false, view: cur() };
    stopSpeak(); rdNext();
  }
  function rdPause() { if (!RD) return; RD.paused = true; RD.busy = false; stopSpeak(); rdBar(); }
  function rdResume() { if (!RD) return; RD.paused = false; rdNext(); }
  function rdStop() { RD = null; stopSpeak(); rdBar(); }
  document.addEventListener("visibilitychange", function () { if (document.hidden && RD && !RD.paused) rdPause(); });

  function stopSpeak() { try { if (window.Android && Android.stop) Android.stop(); else if ("speechSynthesis" in window) speechSynthesis.cancel(); } catch (e) { } }

  // ---------- Gezinme ----------
  var $app = document.getElementById("app");
  var EXTRA_VIEWS = {};
  var stack = [];
  var quiz = null, timer = null;
  function go(screen, replace) { stopSpeak(); if (replace) stack.pop(); stack.push(screen); render(true); }
  function cur() { return stack[stack.length - 1]; }
  function back() {
    if (modalOpen) { closeModal(); return true; }
    if (window.PZ && PZ.geri()) return true;
    if (window.KG && KG.close()) return true;
    if (stack.length <= 1) return false;
    var c = cur();
    if (c.name === "quiz" && quiz && !quiz.finished) {
      var msg = quiz.mode === "exam" ? "Denemeden çıkarsan cevapların kaydedilmez. Çıkmak istiyor musun?" : "Testten çıkmak istiyor musun? Şimdiye kadar kazandığın yıldızlar kaybolmaz.";
      confirmModal(msg, "Evet, çık", function () { endTimer(); quiz.finished = true; stack.pop(); render(true); }, "Devam et");
      return true;
    }
    if (window.AB && AB.onLeave[c.name]) { var r = AB.onLeave[c.name](c); if (r === true) return true; }
    if (c.name === "pastExam") {
      if (c.sheet) { c.sheet = false; var sh = document.getElementById("sheet"); if (sh) sh.classList.remove("open"); return true; }
      confirmModal("Sınavdan çıkarsan süre durur. Cevapların kaydedilir, sonra <b>kaldığın yerden devam</b> edebilirsin.", "Çık", function () { stopPastTimer(); stack.pop(); render(true); }, "Devam et");
      return true;
    }
    stopSpeak(); stack.pop(); render(true); return true;
  }
  window.appBack = back;

  function ico(name, size, fallback) { return window.IC && IC.has(name) ? IC.svg(name, size) : (fallback || ""); }
  var BNAV = [
    { k: "home", ic: "home", e: "🏠", l: "Ana Sayfa" },
    { k: "lessons", ic: "konular", e: "📖", l: "Konular" },
    { k: "games", ic: "oyunlar", e: "🎮", l: "Oyunlar" },
    { k: "exams", ic: "denemeler", e: "🏆", l: "Denemeler" }
  ];
  function hasBnav(name) { return name === "home" || name === "lessons" || name === "games" || name === "exams"; }
  function bnavHtml(name) {
    return '<nav class="bnav" aria-label="Ana menü">' + BNAV.map(function (t) {
      return '<button class="' + (t.k === name ? "on" : "") + '" data-act="bnavTab" data-k="' + t.k + '"><span>' + ico(t.ic, 28, t.e) + "</span><b>" + t.l + "</b></button>";
    }).join("") + "</nav>";
  }

  // Android: Akşam Modu'nda sistem tuşları ve açılış zemini de koyu görünüme uysun
  var dkLast = null;
  function sysDark(d) {
    if (d === dkLast) return; dkLast = d;
    try { if (window.Android && Android.setDark) Android.setDark(d); } catch (e) { }
  }
  // Yumuşak çizim: ekranı baştan kurmaz, yalnızca değişen parçayı günceller.
  // Böylece giriş canlandırmaları yeniden oynamaz, kaydırma ve yazılmakta olan metin yerinde kalır.
  function icoKey(n) { return n.nodeName === "svg" && n.getAttribute("class") === "ico" ? n.outerHTML.replace(/ic\d+_/g, "") : ""; }
  function morph(a, b) {
    var x = a.firstChild, y = b.firstChild, xn, yn, k;
    while (y) {
      yn = y.nextSibling;
      if (!x) a.appendChild(y);
      else {
        xn = x.nextSibling;
        if (!x.isEqualNode(y) && !((k = icoKey(x)) && k === icoKey(y))) {
          if (x.nodeType === 3 && y.nodeType === 3) x.data = y.data;
          else if (benzer(x, y)) { ozellik(x, y); if (!/(^| )exq .*done/.test(sinif(x))) morph(x, y); }
          else a.replaceChild(y, x);
        }
        x = xn;
      }
      y = yn;
    }
    while (x) { xn = x.nextSibling; a.removeChild(x); x = xn; }
  }
  function sinif(n) { return n.getAttribute("class") || ""; }
  function benzer(x, y) {
    if (x.nodeType !== 1 || y.nodeType !== 1 || x.nodeName !== y.nodeName) return false;
    var a = sinif(x), b = sinif(y);
    return a.split(" ")[0] === b.split(" ")[0] && /typing/.test(a) === /typing/.test(b);
  }
  function ozellik(x, y) {
    // Bu öğelerin sınıf ve biçimini dersUI ve exPick yönetir; silinirse kart görünmez olur, açılan cevap kapanır
    if (/(^| )(journey|lcard|lprog|exq|exo)( |$)/.test(sinif(x)) || (x.nodeName === "I" && x.hasAttribute("data-i"))) return;
    [].slice.call(x.attributes).forEach(function (t) { if (t.name !== "open" && !y.hasAttribute(t.name)) x.removeAttribute(t.name); });
    [].slice.call(y.attributes).forEach(function (t) { if (x.getAttribute(t.name) !== t.value) x.setAttribute(t.name, t.value); });
  }
  function renderSoft() { render(false, true); }

  function render(scrollTop, soft) {
    vwFlush(); if (window.PZ) PZ.sync(); if (AB.talk && AB.talk.ekran) AB.talk.ekran();
    if (RD && RD.view !== cur()) rdStop();
    var c = cur(), html = "", nav = hasBnav(c.name);
    var V = { home: vHome, onboard: vOnboard, subject: vSubject, topic: vTopic, quiz: vQuiz, result: vResult, review: vReview, wrong: vWrong, exams: vExams, past: vPast, videos: vVideos, player: vPlayer, pastSetup: vPastSetup, pastExam: vPastExam, pastKey: vPastKey, pastResult: vPastResult, pdfView: vPdfView, pastWait: vPastWait, mebBooks: vMebBooks, mebBook: vMebBook, lessons: vLessons, kavram: vKavram, settings: vSettings, about: vAbout, progress: vProgress };
    html = (V[c.name] || EXTRA_VIEWS[c.name] || vHome)(c);
    if (soft) { var tp = document.createElement("template"); tp.innerHTML = html + (nav ? bnavHtml(c.name) : ""); morph($app, tp.content); if (window.KG) KG.sync(); fbBoy(); return; }
    $app.innerHTML = html + (nav ? bnavHtml(c.name) : "");
    document.body.classList.toggle("has-bnav", nav);
    document.documentElement.classList.toggle("big", !!st.big);
    document.documentElement.classList.toggle("theme-paper", st.theme === "paper");
    document.documentElement.classList.toggle("theme-dark", st.theme === "dark");
    sysDark(st.theme === "dark");
    var head = $app.querySelector(".top, .hero");
    var col = head ? getComputedStyle(head).getPropertyValue("--c").trim() : "";
    document.documentElement.style.setProperty("--sbc", col || "#5B3FD9");
    if (scrollTop) window.scrollTo(0, 0);
    vwAttach();
    dersUI();
    if (window.KG) KG.sync();
    fbBoy();   // kâğıt kapandıktan sonra ölçülür
  }
  // Cevap paneli ne kadar yer kaplıyorsa sorunun altında o kadar pay bırakılır
  function fbBoy() { var f = document.getElementById("fb"); if (f && f.offsetHeight) document.documentElement.style.setProperty("--fbh", f.offsetHeight + "px"); }

  function header(title, color, right) {
    var showBack = stack.length > 1 && !hasBnav(cur().name);
    return '<header class="top" style="--c:' + (color || "#5B3FD9") + '">' +
      (showBack ? '<button class="icon-btn" data-act="back" aria-label="Geri">‹</button>' : '<span class="icon-sp"></span>') +
      "<h1>" + title + "</h1>" + (right != null ? right : '<span class="pill">⭐ ' + st.stars + "</span>") + "</header>";
  }

  // ---------- Ekranlar ----------
  var OB_COLS = [
    { v: "kahve", n: "Puhu Kahvesi", bg: "#8D5B3A", bd: "#6E4528" },
    { v: "mor", n: "Mor", bg: "#7B61F0", bd: "#5B3FD9" },
    { v: "mavi", n: "Mavi", bg: "#3A86FF", bd: "#2563C9" }
  ];
  function vOnboard(c) {
    var col = (c && c.col) || "kahve";
    var preview = window.AV && AV.svg ? AV.svg(136, { c: col, g: "mutlu", ap: "gok" }, "bounce") : owl(140, "bounce", "happy");
    return '<main class="onboard">' + preview +
      "<h1>Merhaba! Ben Puhu 🦉</h1><p>Seninle birlikte 4. sınıf konularını öğrenecek, oyunlarla pekiştirecek ve bursluluk sınavlarına hazırlanacağız!</p>" +
      '<label class="lbl" for="nm">1. Senin adın ne?</label><input id="nm" class="inp" maxlength="20" placeholder="Adını yaz" value="' + h((c && c.nm) || "") + '" autocomplete="off">' +
      '<span class="lbl">2. Baykuşunun rengini seç</span><div class="ob-cols">' +
      OB_COLS.map(function (x) {
        return '<button class="ob-col' + (col === x.v ? " on" : "") + '" data-act="obCol" data-v="' + x.v + '"><i style="background:' + x.bg + ";border-color:" + x.bd + '"></i><span>' + x.n + "</span></button>";
      }).join("") + "</div>" +
      '<button class="wide-btn" style="--c:#5B3FD9" data-act="saveName">Hadi Başlayalım! 🚀</button>' +
      '<button class="link" data-act="skipName">Şimdilik geç</button></main>';
  }

  var KISA = { tr: "Türkçe", mat: "Matematik", fen: "Fen", sos: "Sosyal", ing: "İngilizce", din: "Din Kültürü", man: "Mantık" };
  function kisa(k) { var S = subj(k); return KISA[k] || (S ? S.name : k); }
  // Konunun adımları: oku → test çöz → (varsa) video izle. n: adım sayısı, c: biten adım, tab/ad: sıradaki adım
  function adimlar(ts) {
    var L = [[ts.read, "ders", "📖 Sırada: konuyu oku"]];
    if (ts.hasTest) L.push([ts.test, "test", "✏️ Sırada: testi çöz"]);
    if (ts.hasVid) L.push([ts.watched > 0, "video", "🎬 Sırada: videoyu izle"]);
    var x = L.filter(function (a) { return !a[0]; })[0];
    return { n: L.length, c: L.filter(function (a) { return a[0]; }).length, tab: x ? x[1] : null, ad: x ? x[2] : "" };
  }
  // Sıradaki konu: önce yarım kalan son konu, yoksa günün dersinden yeni bir konu (gunluk.js planı bununla kurar)
  function oneriSec() {
    var son = null, yeni = [];
    SUBJ.forEach(function (S) {
      S.topics.forEach(function (T) {
        var k = S.key + "." + T.key, r = (st.study || {})[k] || {}, t = Math.max(r.r || 0, (st.topics[k] || {}).d || 0), a = adimlar(topicStatus(S, T));
        if (!a.c) yeni.push({ S: S, T: T, tab: "ders" }); else if (a.tab && a.tab !== "video" && t && (!son || t > son.at)) son = { at: t, S: S, T: T, tab: a.tab };
      });
    });
    var g = ["tr", "mat", "fen", "sos"][Math.floor(Date.now() / 86400000) % 4];
    return son || yeni.filter(function (x) { return x.S.key === g; })[0] || yeni[0] || null;
  }

  function vHome() {
    var b = badge(), nb = nextBadge(), wn = st.wrong.length;
    var prog = nb ? Math.round((st.stars - b.min) / (nb.min - b.min) * 100) : 100;
    return '<section class="hero" style="--c:#5B3FD9"><div class="hero-row"><div class="hero-txt">' +
      '<div class="hello">Merhaba' + (st.name ? ", " + h(st.name) : "") + "! 👋</div>" +
      '<div class="sub">Bugün ne öğrenmek istersin?</div></div>' + (window.AV && AV.has() ? '<button class="av-hero" data-act="avatar" aria-label="Baykuşum">' + AV.svg(92, null, "bounce") + "</button>" : owl(92, "bounce")) + "</div>" +
      '<div class="pills"><span class="pill">⭐ ' + st.stars + ' yıldız</span>' + (window.AV ? '<span class="pill">' + AV.ic + " " + AV.tuy() + " tüy</span>" : "") +
      (window.GUN && GUN.seri() > 1 ? '<span class="pill">🔥 ' + GUN.seri() + " gün</span>" : "") + "</div>" +
      (nb ? '<div class="lvl"><div class="lvl-bar"><i style="width:' + prog + '%"></i></div><small class="rz"><span>' + b.e + " " + b.name + "</span><span>" + nb.e + " " + nb.name + ": " + (nb.min - st.stars) + "⭐ kaldı</span></small></div>" : '<div class="lvl"><small>' + b.e + " " + b.name + "</small></div>") +
      // üç kısa yol yan yana: büyük simge + tek kelime (çocuk tek bakışta bulsun)
      '<nav class="hero-tiles">' +
      '<button data-act="progress"><span class="hi">' + ico("gelisim", 34, "📈") + '</span><b>Gelişimim</b><small>🏅 ' + achList().filter(function (a) { return (st.ach || {})[a.id]; }).length + " rozet</small></button>" +
      '<button data-act="track"><span class="hi">' + ico("takip", 34, "📋") + '</span><b>Takibim</b><small>Ne çalıştım?</small></button>' +
      (window.AV ? '<button data-act="avatar"' + (AV.has() ? "" : ' class="new"') + '><span class="hi">' + (AV.has() ? AV.svg(34) : owl(34, "", "happy")) + "</span><b>Baykuşum</b><small>" + (AV.has() ? AV.ownCount() + " parça" : "Oluştur!") + "</small></button>" : "") +
      "</nav>" +
      "</section>" +
      '<main class="wrap">' + (window.BURS ? BURS.kart() : "") + (window.GUN ? GUN.kart() : "") +
      '<h2 class="sec ilk">📚 Dersler</h2><div class="dersler">' +
      SUBJ.map(function (s) {
        return '<button style="--c:' + s.color + '" data-act="subject" data-s="' + s.key + '"><span class="e">' + ico(s.key, 42, s.emoji) + "</span><b>" + kisa(s.key) + '</b><span class="bar"><i style="width:' + subjProgress(s) + '%"></i></span></button>';
      }).join("") +
      '<button style="--c:#9B5DE5" data-act="kavram"><span class="e">' + ico("sozluk", 42, "📒") + '</span><b>Sözlük</b></button></div>' +
      '<div class="big-actions mt home-spot">' +
      '<button class="big-btn" style="--c:#5B3FD9" data-act="chat"><span class="e">' + ico("sor", 44, "💬") + '</span><b>Puhu\'ya Sor</b><small>Yaz ya da konuş, Puhu anlatsın</small></button>' +
      '<button class="big-btn" style="--c:#118AB2" data-act="wrong"><span class="e">' + ico("yanlis", 44, "🔁") + '</span><b>Yanlışlarım</b><small>' + (wn ? wn + " soru seni bekliyor" : "Hiç yanlışın yok 🎉") + "</small></button>" +
      "</div>" +
      '<div class="kisayol' + (window.KAR ? "" : " k2") + '">' +
      '<button data-act="videos"><span class="e">' + ico("video", 38, "🎬") + '</span><b>Videolar</b><small>Konu ve çözüm</small></button>' +
      '<button data-act="past"><span class="e">' + ico("gecmis", 38, "📂") + '</span><b>Geçmiş Sınavlar</b><small>Çıkmış sorular</small></button>' +
      (window.KAR ? '<button class="tek" data-act="karistir"><span class="e">' + ico("karistir", 38, "🔀") + '</span><b>Bu mu, O mu?</b><small>' + (KAR.say() ? KAR.say() + " / " + KAR.n + " kart" : "Farkı gör") + "</small></button>" : "") +
      "</div>" +
      '<div class="foot"><button class="link" data-act="settings">⚙️ Ayarlar</button><button class="link" data-act="about">ℹ️ Hakkında</button></div></main>';
  }

  // ----- Çalışma takibi: konu anlatımı okundu, test çözüldü, video izlendi -----
  function markStudy(s, t, what) {
    st.study = st.study || {}; var k = s + "." + t, r = st.study[k] = st.study[k] || {};
    if (r[what]) return false; r[what] = Date.now(); if (what === "r") readBonus(k); save(); if (window.GUN) GUN.bak(true); return true;
  }
  // Puhu tüyü: bir konu anlatımını ilk kez okuyunca +3 (aynı konu için bir kez)
  function readBonus(k) {
    st.tuyR = st.tuyR || {}; if (st.tuyR[k]) return;
    st.tuyR[k] = 1; st.tuyB = (st.tuyB || 0) + 3;
    setTimeout(function () { toast("🦉 +3 Puhu tüyü kazandın!"); }, 1600);
  }
  function vidId(it) { return it.list ? "l:" + it.list : "y:" + it.v; }
  // İzleme kaydı: st.watched[id] = { t: ilk açılış, last: son izleme, n: kaç kez açıldı, sec: toplam izlenen saniye, dur: video süresi, max: en ileri konum }
  function watchInfo(id) { var r = (st.watched || {})[id]; return r == null ? null : typeof r === "number" ? { t: r, sec: 0 } : r; }
  function isWatched(id) { return !!watchInfo(id); }
  function watchRec(id) { st.watched = st.watched || {}; var r = watchInfo(id); if (r) st.watched[id] = r; return r; }
  function fmtDur(sec) {
    sec = Math.round(sec || 0); if (sec < 60) return sec + " sn";
    var m = Math.floor(sec / 60), s = sec % 60; if (m >= 60) return Math.floor(m / 60) + " sa " + (m % 60) + " dk";
    return m + " dk" + (s && m < 10 ? " " + s + " sn" : "");
  }
  // Video açıldı (oynatma başladı): ilk kez ise "izlendi" kaydı açılır
  function watchStart(id) {
    st.watched = st.watched || {}; var r = watchRec(id), first = !r;
    if (first) r = st.watched[id] = { t: Date.now(), sec: 0, n: 0 };
    r.n = (r.n || 0) + 1; r.last = Date.now(); save();
    var wl = document.querySelector('[data-wid="' + id + '"]'); if (wl) wl.innerHTML = watchLine(id);
    return r;
  }
  function watchLine(id) {
    var r = watchInfo(id);
    if (!r) return '<span class="wstat">▶ Oynatınca "izlendi" olarak kaydedilir</span>';
    return '<span class="wstat on">✅ İzlendi' + (r.sec >= 1 ? " · ⏱️ " + fmtDur(r.sec) + " izledin" : "") + (r.sec >= 1 && r.dur ? " (video " + fmtDur(r.dur).replace(/ \d+ sn$/, "") + ")" : "") +
      (r.n > 1 ? " · " + r.n + ". kez" : "") + '</span><small class="muted">🔁 İstediğin kadar tekrar izleyebilirsin</small>';
  }
  // YouTube oynatıcısı (enablejsapi=1) oynatma durumunu ve konumu postMessage ile bildirir; buradan süre hesaplanır
  var VW = null;
  // Oynatılan süre gerçek zamanla ölçülür (oynatıcı "oynuyor" dediği sürece); arabellek, duraklatma ve arka plan sayılmaz
  function vwTick() {
    if (!VW || !VW.playing || !VW.since) return;
    var now = Date.now(), d = (now - VW.since) / 1000; VW.since = now;
    if (d > 0 && d < 20) VW.acc += d;
    // Gerçekten oynadığı (konum ilerlediği) anlaşılınca "izlendi" kaydı açılır
    if (!VW.started && VW.acc >= 1 && VW.pos != null && VW.pos0 != null && VW.pos - VW.pos0 >= 0.5) { VW.started = true; watchStart(VW.id); }
  }
  function vwFlush() {
    if (!VW) return;
    vwTick();
    if (!VW.started) return;
    var r = watchRec(VW.id); if (!r) return;
    var a = VW.acc; VW.acc = 0; r.sec = (r.sec || 0) + a;
    if (VW.dur) r.dur = Math.round(VW.dur);
    r.last = Date.now();
    if (a > 0) logAct(null, 0, 0, 0, a / 60);
    save();
    var el = document.querySelector('[data-wid="' + VW.id + '"]'); if (el) el.innerHTML = watchLine(VW.id);
  }
  function vwAttach() {
    vwFlush();
    var f = document.querySelector(".player iframe[data-vid]");
    if (!f) { if (VW) clearInterval(VW.iv); VW = null; return; }
    if (VW && VW.f === f) return;
    if (VW) clearInterval(VW.iv);
    VW = { id: f.getAttribute("data-vid"), f: f, pos: null, pos0: null, playing: false, since: 0, acc: 0, started: false };
    var me = VW;
    me.iv = setInterval(function () { if (VW !== me) return clearInterval(me.iv); vwTick(); if (me.started && me.acc >= 10) vwFlush(); }, 2000);
    var hello = function () { try { f.contentWindow.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), "*"); } catch (e) { } };
    f.addEventListener("load", function () { hello(); setTimeout(hello, 700); setTimeout(hello, 2000); });
  }
  window.addEventListener("message", function (ev) {
    if (!VW || ev.source !== VW.f.contentWindow || !/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(ev.origin || "")) return;
    var m; try { m = typeof ev.data === "string" ? JSON.parse(ev.data) : ev.data; } catch (e) { return; }
    if (!m || m.info == null) return;
    var i = m.event === "onStateChange" ? { playerState: m.info } : m.info;
    if (typeof i !== "object") return;
    if (i.duration) VW.dur = i.duration;
    if (typeof i.currentTime === "number") { VW.pos = i.currentTime; if (VW.playing && VW.pos0 == null) VW.pos0 = VW.pos; }
    if (i.playerState != null) {
      var pl = i.playerState === 1 && !document.hidden;
      if (pl && !VW.playing) { VW.playing = true; VW.since = Date.now(); VW.pos0 = VW.pos; }
      else if (!pl && VW.playing) {
        vwTick(); VW.playing = false; VW.since = 0; vwFlush();
        var wr = VW.started && watchInfo(VW.id);
        if (wr && wr.sec >= 1 && (i.playerState === 2 || i.playerState === 0))
          toast((i.playerState === 0 ? "🎉 Videoyu bitirdin! " : "⏸️ ") + "Bu videoyu toplam " + fmtDur(wr.sec) + " izledin");
      }
    }
    vwTick();
  });
  document.addEventListener("visibilitychange", function () { if (!VW) return; if (document.hidden) { vwTick(); VW.playing = false; VW.since = 0; vwFlush(); } });
  function ytParams() { return "&enablejsapi=1&origin=" + encodeURIComponent(location.origin); }
  function topicStatus(s, t) {
    var k = s.key + "." + t.key, r = (st.study || {})[k] || {}, tr = st.topics[k], vids = (window.TOPIC_VIDEOS || {})[t.key] || [];
    return { read: !!r.r, readAt: r.r || 0, test: !!tr, best: tr ? tr.best : null, plays: tr ? tr.plays : 0, hasTest: !!(t.qs.length || t.gen),
      hasVid: vids.length > 0, vids: vids.length, watched: vids.filter(function (v) { return isWatched(vidId(v)); }).length,
      wsec: vids.reduce(function (a, v) { var w = watchInfo(vidId(v)); return a + (w && w.sec || 0); }, 0) };
  }
  // Başlanan konuda ilerleme çubuğu ve sıradaki adım; başlanmamış konu sade durur
  function konuDurum(ts, a) {
    if (!a.c) return "";
    return '<span class="kd' + (a.tab ? "" : " ok") + '"><span class="bar"><i style="width:' + Math.round(a.c / a.n * 100) + '%"></i></span><em>' + (a.tab ? a.ad : "✅ Tamamlandı") + "</em></span>";
  }

  function vSubject(c) {
    var s = subj(c.s), biten = 0;
    s.topics.forEach(function (t) { if (!adimlar(topicStatus(s, t)).tab) biten++; });
    return header(s.emoji + " " + s.name, s.color) + '<main class="wrap">' +
      '<div class="row2"><button class="wide-btn" style="--c:' + s.color + '" data-act="mixQuiz" data-s="' + s.key + '">🎲 Karışık Test<small>10 soru</small></button>' +
      '<button class="wide-btn ghost" style="--c:' + s.color + '" data-act="subjExam" data-s="' + s.key + '">⏱️ Ders Denemesi<small>15 soru · 20 dk</small></button></div>' +
      '<div class="legend kon"><h2 class="sec">Konular <small class="muted">' + biten + "/" + s.topics.length + ' tamamlandı</small></h2><button class="link" data-act="track" data-f="' + s.key + '">📋 Takibim ›</button></div><div class="list">' +
      s.topics.map(function (t, i) {
        var r = st.topics[s.key + "." + t.key], sc = starCount(r && r.best), ts = topicStatus(s, t), a = adimlar(ts);
        return '<button class="topic" style="--c:' + s.color + '" data-act="topic" data-s="' + s.key + '" data-t="' + t.key + '"><span class="num">' + (t.emoji || i + 1) + '</span><span class="tt"><b>' + t.name + "</b><small>" + (t.qs.length ? t.qs.length + " soru" : "") + (t.gen ? (t.qs.length ? " + " : "") + "sınırsız soru" : "") + (r ? " · en iyi %" + r.best : "") + "</small>" + konuDurum(ts, a) + "</span>" + (r ? '<span class="stars">' + starsHtml(sc) + "</span>" : '<span class="go">›</span>') + "</button>";
      }).join("") + "</div></main>";
  }

  // ----- Konu anlatımı ekranı: kapak, duraklar, dokunmalı örnekler -----
  function lSplit(hd) {
    var m = String(hd).match(/^([^0-9A-Za-zÇĞİÖŞÜçğıöşüÂâÎîÛû"“'(<&]+)\s*([\s\S]*)$/);
    return m && m[1].trim() ? { e: m[1].trim(), t: m[2] } : { e: "", t: String(hd) };
  }
  // "A) … <br> B) …" şıklı çözümlü örneği dokunmalı hâle getirir: çocuk önce kendisi seçer, sonra cevap açılır
  function exTry(html) {
    var MK = "✅ <b>Cevap:</b> ", OP = '<span class="ex-o">';
    var i = html.indexOf(MK), o = html.indexOf(OP);
    if (i < 0 || o < 0 || o > i) return html;
    var a = html.charAt(i + MK.length), e = html.lastIndexOf("</span>", i);
    if ("ABCD".indexOf(a) < 0 || e < o) return html;
    var items = html.slice(o + OP.length, e).split(/<br\s*\/?>/), ok = true;
    var btns = items.map(function (x) {
      var m = x.match(/^\s*([A-D])\)\s*([\s\S]*)$/); if (!m) { ok = false; return ""; }
      return '<button class="exo" data-act="exPick" data-k="' + m[1] + '"><b>' + m[1] + "</b><span>" + m[2] + "</span></button>";
    });
    if (!ok) return html;
    return html.slice(0, o) + '<span class="exq" data-a="' + a + '"><span class="exq-h">👆 Önce sen dene: bir şıkka dokun!</span>' + btns.join("") +
      '</span><span class="exq-r">' + MK + a + html.slice(i + MK.length + 1) + "</span>";
  }
  function teaserQ(t, c) {
    var bad = /aşağıda|metin|metn|tablo|grafik|çizelge|şekil|görsel|altı çizili|<u>|konuşma|yukarıda|cümlesinde|cümlenin|resim/i;
    var cand = (t.qs || []).filter(function (q) { return !q.p && q.q && q.o && q.q.length < 150 && !bad.test(q.q) && String(q.o[0]).length < 70; });
    if (!cand.length) return null;
    if (c.tz == null || c.tz >= cand.length) c.tz = Math.floor(Math.random() * cand.length);
    return cand[c.tz];
  }
  function lessonHero(s, t, tq) {
    var L = t.lesson, chars = 0;
    L.forEach(function (x) { chars += plain(fmt(x.x || "") + " " + fmt(x.ex || "")).length; });
    var min = Math.max(2, Math.round(chars / 650));
    return '<section class="lhero" style="--c:' + s.color + '"><i class="bb b1"></i><i class="bb b2"></i><i class="bb b3"></i>' +
      '<div class="lh-top"><div class="lh-emo">' + (t.emoji || s.emoji || "📖") + '</div><div class="lh-tt"><small>' + (s.emoji || "") + " " + h(s.name) + "</small><h2>" + t.name + "</h2></div></div>" +
      '<div class="lh-chips"><span>🧭 ' + L.length + " durak</span><span>⏱️ ~" + min + " dk</span><span>✏️ " + t.qs.length + " soru</span></div>" +
      '<div class="lh-path">' + L.map(function (x, i) { return '<i data-i="' + i + '">' + (lSplit(x.h).e || i + 1) + "</i>"; }).join("") + '<i class="fin">🏁</i></div>' +
      (tq ? '<div class="lh-q">' + owl(46, "bounce") + "<p><b>🤔 Merak ettin mi?</b>" + fmt(tq.q) + "<small>Cevabı bu yolculuğun sonunda seni bekliyor!</small></p></div>" : '<div class="lh-q">' + owl(46, "bounce") + "<p><b>🎯 Hedefin</b>Bu yolculuğu bitir, " + t.qs.length + " soruluk teste hazır ol!<small>Her durakta seni yeni bir şey bekliyor.</small></p></div>") +
      '<button class="lh-go" data-act="lgo">Yolculuğa başla <i>⬇</i></button></section>';
  }
  var dIO = null;
  function dersUI() {
    if (dIO) { dIO.disconnect(); dIO = null; }
    var ls = $app.querySelector(".journey"); if (!ls) return;
    var hd = $app.querySelector(".top"), pg = $app.querySelector(".lprog");
    if (pg && hd) pg.style.top = (hd.offsetHeight + (parseFloat(getComputedStyle(hd).top) || 0)) + "px";
    dersScroll();
    if (!("IntersectionObserver" in window)) return;
    var dots = [].slice.call($app.querySelectorAll(".lh-path i[data-i]"));
    if (window.scrollY < 40 && !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) ls.classList.add("jv-anim");
    dIO = new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        var d = dots[+e.target.getAttribute("data-i")]; if (d) d.classList.add("on");
      });
    }, { rootMargin: "0px 0px 160px 0px" });   // kart ekrana girmeden belirir, altta boşluk görünmez
    [].forEach.call(ls.querySelectorAll(".lcard"), function (x) { dIO.observe(x); });
  }
  function dersScroll() {
    var pg = $app.querySelector(".lprog"), ls = pg && $app.querySelector(".journey"); if (!ls) return;
    var r = ls.getBoundingClientRect(), vh = window.innerHeight;
    var p = Math.max(0, Math.min(1, (vh * 0.55 - r.top) / Math.max(1, r.height - vh * 0.45)));
    pg.style.setProperty("--p", p.toFixed(3));
    pg.classList.toggle("show", r.top < vh * 0.4);
    pg.classList.toggle("end", p > 0.97);
    if (p > 0.97) { var f = $app.querySelector(".lh-path .fin"); if (f) f.classList.add("on"); }
  }
  window.addEventListener("scroll", dersScroll, { passive: true });

  function vTopic(c) {
    var s = subj(c.s), t = topic(c.s, c.t), tab = c.tab || "ders";
    var vids = (window.TOPIC_VIDEOS || {})[t.key] || [], ts = topicStatus(s, t), ck = '<span class="tck">✓</span>';
    var body;
    if (tab === "video" && vids.length) {
      var vi = Math.min(c.vi || 0, vids.length - 1), V0 = vids[vi];
      var src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(V0.v) + "?rel=0&playsinline=1&modestbranding=1&iv_load_policy=3&hl=tr" + ytParams();
      body = (window.__IOS__
        ? '<div class="player ios rounded" style="--c:' + s.color + '"><button class="ios-play" data-act="tvPlay" data-i="' + vi + '"><span>▶</span><b>' + h(V0.t) + "</b></button></div>"
        : '<div class="player rounded"><iframe data-vid="' + h(vidId(V0)) + '" src="' + h(src) + '" title="' + h(V0.t) + '" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe></div>') +
        '<div class="card vnow"><b>▶ ' + h(V0.t) + '</b><small class="muted">' + h(V0.a) + "</small>" +
        '<div class="wline" data-wid="' + h(vidId(V0)) + '">' + watchLine(vidId(V0)) + "</div></div>" +
        '<div class="list">' + vids.map(function (v, i) {
          return '<button class="topic vid' + (i === vi ? " on" : "") + '" style="--c:' + s.color + '" data-act="tvSel" data-i="' + i + '"><span class="num">' + (i === vi ? "🔊" : "▶") + '</span><span class="tt"><b>' + h(v.t) + "</b><small>" + h(v.a) + (isWatched(vidId(v)) ? " · ✅ " + (watchInfo(vidId(v)).sec >= 1 ? fmtDur(watchInfo(vidId(v)).sec) : "izlendi") : "") + '</small></span></button>';
        }).join("") + "</div>" +
        '<button class="wide-btn" style="--c:' + s.color + '" data-act="tab" data-tab="test">Videodan sonra test çözelim! ✏️</button>' +
        '<p class="muted center">Videolar ilgili YouTube kanallarına aittir; uygulamanın içinde oynatılır.</p>';
    } else if (tab === "ders") {
      var tq = teaserQ(t, c);
      body = lessonHero(s, t, tq) + '<div class="lprog" style="--c:' + s.color + '"><div class="lp-bar"><i></i><b>🦉</b></div></div>' +
        '<div class="lesson journey"><button class="talk-cta" style="--c:' + s.color + '" data-act="talkTopic" data-s="' + s.key + '" data-t="' + t.key + '" data-i="0">' + owl(46) + '<span><b>🎬 Puhu anlatsın</b><small>Tahtada konuşarak anlatır, sonunda soru sorar</small></span><i>▶</i></button>' + (window.ZG ? ZG.top(s.key, t.key) : "") + t.lesson.map(function (L, i) {
        var sp = lSplit(L.h), exam = /Sınavda Böyle Sorulur/.test(L.h);
        return '<article class="card lcard' + (exam ? " exam" : "") + '" data-i="' + i + '" style="--c:' + s.color + '"><div class="lhead"><span class="licon">' + (sp.e || "📘") + '</span><div class="ltitle"><small>' + (i + 1) + ". durak" + (exam ? " · sınav provası" : "") + "</small><h3>" + sp.t + '</h3></div><button class="spk" data-act="talkTopic" data-s="' + s.key + '" data-t="' + t.key + '" data-i="' + i + '" aria-label="Puhu anlatsın">🎬</button><button class="spk" data-act="speakLesson" data-i="' + i + '" aria-label="Sesli dinle">🔊</button></div>' +
          '<div class="ltext">' + fmt(L.x) + "</div>" + (L.ex ? '<div class="ex"><b>' + (exam ? "Sınav sorusu:" : "Örnek:") + "</b> " + exTry(fmt(L.ex)) + "</div>" : "") +
          (L.tip ? '<div class="tip">' + owl(40) + "<span>" + fmt(L.tip) + "</span></div>" : "") + "</article>" + (window.ZG ? ZG.after(s.key, t.key, i, c) : "");
      }).join("") + (window.ZG ? ZG.end(s.key, t.key, c) : "") + (function () { var ks = kavList().filter(function (K) { return K.T === t; }); return ks.length ? '<h3 class="ct mt">📒 Bu konunun kavramları</h3>' + ks.map(function (K) { return kavCard(K, false); }).join("") : ""; })() +
        (tq ? '<div class="card lh-ans" style="--c:' + s.color + '"><b>🤔 Baştaki merak sorusu</b><p>' + fmt(tq.q) + '</p><button class="lh-reveal" data-act="lhAns">👀 Cevabı göster</button><div class="lh-a">✅ ' + fmt(tq.o[0]) + (tq.e ? "<small>" + fmt(tq.e) + "</small>" : "") + "</div></div>" : "") +
        (ts.read ? '<button class="done-tg on" data-act="markRead">✅ Konu anlatımı okundu<small>Geri almak için dokun</small></button>'
          : '<button class="done-tg" data-act="markRead">☑️ Okudum, işaretle</button>') +
        '<button class="wide-btn" style="--c:' + s.color + '" data-act="tab" data-tab="test" data-read="1">Hadi test çözelim! ✏️</button></div>';
    } else {
      var key = s.key + "." + t.key, r = st.topics[key], lv = topicLevel(c, key), lb = (st.lvlBest || {})[key] || {};
      var lvChips = [0, 1, 2, 3].map(function (L) {
        var n = levelCount(t, L), off = n === "0";
        return '<button class="lvchip l' + L + (lv === L ? " on" : "") + '" data-act="lvlPick" data-l="' + L + '"' + (off ? " disabled" : "") + ">" +
          (L ? ZORLUK.ICONS[L] + " " + ZORLUK.LABELS[L] : "🎯 Karışık") + "<small>" + (off ? "soru yok" : n + " soru") + (L && lb[L] != null ? " · en iyi %" + lb[L] : "") + "</small></button>";
      }).join("");
      body = '<div class="card test-card" style="--c:' + s.color + '">' + owl(84, "bounce") +
        "<h3>" + t.name + "</h3>" +
        "<p>Zorluk seviyesini seç. Her sorudan sonra doğru cevabı ve açıklamasını göreceksin.</p>" +
        '<div class="lvchips">' + lvChips + "</div>" +
        (r ? '<div class="best">En iyi sonucun: <b>%' + r.best + "</b> " + starsHtml(starCount(r.best)) + "<br><small>" + r.plays + " kez çözdün</small></div>" : "") +
        '<button class="wide-btn" style="--c:' + s.color + '" data-act="startTopic">' + (r ? "Tekrar Çöz 🔄" : "Teste Başla ▶") + "</button></div>";
    }
    return header(t.name, s.color) + '<main class="wrap">' +
      '<div class="tabs" style="--c:' + s.color + '"><button class="' + (tab === "ders" ? "on" : "") + '" data-act="tab" data-tab="ders">📖 Konu Anlatımı' + (ts.read ? ck : "") + '</button><button class="' + (tab === "test" ? "on" : "") + '" data-act="tab" data-tab="test">✏️ Test Çöz' + (ts.test ? ck : "") + "</button>" +
      (vids.length ? '<button class="' + (tab === "video" ? "on" : "") + '" data-act="tab" data-tab="video">🎬 Video <small>(' + vids.length + ")</small>" + (ts.watched ? ck : "") + "</button>" : "") + "</div>" +
      body + "</main>";
  }

  // ----- Test motoru -----
  function prep(q) {
    var opts = q.o.map(function (x, i) { return { x: x, c: i === 0 }; });
    shuffle(opts);
    return { raw: q, opts: opts };
  }
  function startQuiz(cfg) {
    endTimer();
    var qs = cfg.build();
    if (!qs.length) { toast("Burada henüz soru yok"); return; }
    quiz = { cfg: cfg, mode: cfg.mode, title: cfg.title, color: cfg.color, s: cfg.s, t: cfg.t, lvl: cfg.lvl || 0, qs: qs.map(prep), i: 0, ans: qs.map(function () { return null; }), flag: qs.map(function () { return false; }), msg: [], finished: false, start: Date.now(), remaining: cfg.min ? cfg.min * 60 : 0 };
    go({ name: "quiz" }, !!cfg.replace);
    if (cfg.min) startTimer();
  }
  function startTimer() {
    endTimer();
    var last = Date.now();
    timer = setInterval(function () {
      if (!quiz || quiz.finished) { endTimer(); return; }
      var now = Date.now(); quiz.remaining -= (now - last) / 1000; last = now;
      var el = document.getElementById("timer");
      if (el) { el.textContent = "⏱️ " + mmss(quiz.remaining); el.classList.toggle("warn", quiz.remaining <= 120); }
      if (quiz.remaining <= 0) { toast("⏰ Süre doldu!"); finishQuiz(); }
    }, 1000);
  }
  function endTimer() { if (timer) { clearInterval(timer); timer = null; } }

  // ----- Zorluk seviyeleri (1 Kolay, 2 Orta, 3 Zor; 0 = Karışık) -----
  function levelGens(t, lvl) { return (t.gen || []).filter(function (k) { return !lvl || ZORLUK.genLevel(k) === lvl; }); }
  function levelCount(t, lvl) {
    var n = t.qs.filter(function (q) { return !lvl || q.d === lvl; }).length;
    return levelGens(t, lvl).length ? n + "+" : String(n);
  }
  function topicLevel(c, key) {
    if (c && c.lvl != null) return c.lvl;
    var L = (st.lvl || {})[key]; return L == null ? 0 : L;
  }
  function levelTag(d) { return d ? '<span class="lvtag l' + d + '">' + ZORLUK.ICONS[d] + " " + ZORLUK.LABELS[d] + "</span>" : ""; }
  // Listeden k soru seç; konulara dengeli dağıt (her konudan sırayla bir soru)
  function pickBalanced(list, k) {
    var by = {}, keys = [];
    shuffle(list.slice()).forEach(function (q) { var t = q.t || "?"; if (!by[t]) { by[t] = []; keys.push(t); } by[t].push(q); });
    keys = shuffle(keys);
    var out = [], i = 0;
    while (out.length < k && keys.some(function (t) { return by[t].length; })) { var L = by[keys[i++ % keys.length]]; if (L.length) out.push(L.pop()); }
    return out;
  }

  function topicBuild(sk, tk, lvl) {
    return function () {
      var t = topic(sk, tk), pool = t.qs.filter(function (q) { return !lvl || q.d === lvl; }), hand = shuffle(pool.slice());
      var gens = levelGens(t, lvl), n = 10, out;
      if (gens.length && pool.length) out = hand.slice(0, 8);
      else out = hand.slice(0, n);
      while (gens.length && out.length < n) out.push(GEN.make(rnd(gens), sk, tk));
      // Karışık seçimde kolaydan zora doğru sırala
      out = shuffle(out);
      if (!lvl) out.sort(function (a, b) { return (a.d || 2) - (b.d || 2); });
      return out;
    };
  }
  function subjPool(sk) { var p = []; subj(sk).topics.forEach(function (t) { p = p.concat(t.qs); }); return p; }
  // only: yalnızca bu konulardan seç (ör. 1. dönem konuları)
  function pickFromSubject(sk, n, only) {
    // Gerçek sınavlara benzer zorluk dağılımı: %30 Kolay, %50 Orta, %20 Zor; her seviyede konulara dengeli dağıt
    var pool = subjPool(sk).filter(function (q) { return !only || only.indexOf(q.t) >= 0; }), want = { 1: Math.round(n * 0.3), 3: Math.round(n * 0.2) }; want[2] = n - want[1] - want[3];
    var out = [], used = {};
    [1, 2, 3].forEach(function (L) {
      pickBalanced(pool.filter(function (q) { return q.d === L; }), want[L]).forEach(function (q) { out.push(q); used[q.id] = 1; });
    });
    // Bir seviyede yeterli soru yoksa diğerlerinden tamamla
    if (out.length < n) pickBalanced(pool.filter(function (q) { return !used[q.id]; }), n - out.length).forEach(function (q) { out.push(q); });
    while (sk === "mat" && !only && out.length < n) out.push(GEN.make(rnd(GEN.kinds), "mat", "m10"));
    // Denemede de kolaydan zora doğru ilerlesin
    return out.sort(function (a, b) { return (a.d || 2) - (b.d || 2); });
  }

  function vQuiz() {
    var Q = quiz; if (!Q) return vHome();
    if (Q.mode === "exam") return vExam();
    var c = Q.qs[Q.i], raw = c.raw, n = Q.qs.length, a = Q.ans[Q.i], answered = a !== null;
    var pct = Math.round((Q.i + (answered ? 1 : 0)) / n * 100), S = subj(raw.s);
    var opts = c.opts.map(function (o, j) {
      var cls = "";
      if (answered) cls = o.c ? "ok" : (a === j ? "bad" : "dim");
      return '<button class="opt ' + cls + '" style="--i:' + j + '" data-act="pick" data-j="' + j + '"' + (answered ? " disabled" : "") + '><span class="L">' + "ABCD"[j] + "</span><span class=\"ot\">" + fmt(o.x) + "</span>" + (answered && o.c ? '<span class="mk">✔</span>' : answered && a === j ? '<span class="mk">✘</span>' : "") + "</button>";
    }).join("");
    // Soru başına bir nokta: doğru yeşil, yanlış kırmızı, sıradaki soru renkli
    var dots = Q.qs.map(function (q, k) {
      var x = Q.ans[k];
      return '<i class="' + (x === null ? (k === Q.i ? "cur" : "") : (q.opts[x].c ? "ok" : "bad")) + '"></i>';
    }).join("");
    // Üst üste doğru sayısı (seri)
    var run = 0;
    for (var k = (answered ? Q.i : Q.i - 1); k >= 0 && Q.ans[k] !== null && Q.qs[k].opts[Q.ans[k]].c; k--) run++;
    var fb = "";
    if (answered) {
      var ok = c.opts[a].c;
      fb = '<div class="fbsheet ' + (ok ? "ok" : "bad") + '" id="fb"><div class="fbin">' + owl(54, ok ? "bounce" : "", ok ? "happy" : "encourage") +
        "<div><b>" + Q.msg[Q.i] + "</b>" + (raw.e ? "<p>" + fmt(raw.e) + "</p>" : "") + "</div></div>" +
        '<button class="wide-btn next" data-act="next">' + (Q.i < n - 1 ? "Devam et ➜" : "Sonucu Gör 🎉") + "</button></div>";
    }
    return header(Q.title, Q.color, '<span class="pill">⭐ ' + st.stars + "</span>") +
      '<div class="qdots" style="--c:' + Q.color + '" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100">' + dots + "</div>" +
      '<main class="wrap quiz q2' + (answered ? " has-fb" : "") + '" style="--c:' + Q.color + '">' +
      '<div class="qhead"><span class="qnum">Soru ' + (Q.i + 1) + "<small> / " + n + "</small></span>" +
      (Q.mode !== "practice" && S ? '<span class="chip" style="--c:' + S.color + '">' + S.emoji + " " + S.name + "</span>" : "") +
      (run >= 2 ? '<span class="qrun">🔥 ' + run + " seri</span>" : "") + levelTag(raw.d) + "</div>" +
      (raw.p ? '<div class="passage">' + fmt(raw.p) + "</div>" : "") +
      '<div class="qcard"><div class="qtext">' + fmt(raw.q) + '</div><button class="spk" data-act="speakQ" aria-label="Soruyu oku">🔊</button></div>' + (window.KG ? KG.btn(Q) : "") +
      '<div class="opts">' + opts + "</div></main>" + fb;
  }

  function vExam() {
    var Q = quiz, c = Q.qs[Q.i], raw = c.raw, n = Q.qs.length, S = subj(raw.s), a = Q.ans[Q.i];
    var done = Q.ans.filter(function (x) { return x !== null; }).length;
    var opts = c.opts.map(function (o, j) {
      return '<button class="opt ' + (a === j ? "sel" : "") + '" data-act="epick" data-j="' + j + '"><span class="L">' + "ABCD"[j] + '</span><span class="ot">' + fmt(o.x) + "</span></button>";
    }).join("");
    var pal = Q.qs.map(function (q, k) {
      var sc = subj(q.raw.s);
      return '<button class="' + (Q.ans[k] !== null ? "done " : "") + (Q.flag[k] ? "flag " : "") + (k === Q.i ? "cur" : "") + '" style="--c:' + (sc ? sc.color : "#888") + '" data-act="jump" data-k="' + k + '">' + (k + 1) + "</button>";
    }).join("");
    return header(Q.title, Q.color, '<span class="pill timer" id="timer">⏱️ ' + mmss(Q.remaining) + "</span>") +
      '<div class="pbar" style="--c:' + Q.color + '"><i style="width:' + Math.round(done / n * 100) + '%"></i></div>' +
      '<main class="wrap quiz">' +
      '<div class="exam-meta"><span class="chip" style="--c:' + S.color + '">' + S.emoji + " " + S.name + "</span><span>Soru <b>" + (Q.i + 1) + "</b> / " + n + "</span></div>" +
      (raw.p ? '<div class="passage">' + fmt(raw.p) + "</div>" : "") +
      '<div class="qcard"><div class="qtext">' + fmt(raw.q) + '</div><button class="spk" data-act="speakQ" aria-label="Soruyu oku">🔊</button></div>' + (window.KG ? KG.btn(Q) : "") +
      '<div class="opts">' + opts + "</div>" +
      '<div class="exam-tools"><button class="tool" data-act="eclear">○ Boş Bırak</button>' +
      '<button class="tool ' + (Q.flag[Q.i] ? "on" : "") + '" data-act="eflag">🚩 ' + (Q.flag[Q.i] ? "İşaretli" : "Sonra Bakacağım") + "</button></div>" +
      '<p class="hint">Sınavı bitirene kadar doğru-yanlış gösterilmez. İstediğin soruya geri dönüp cevabını değiştirebilir ya da boş bırakabilirsin.</p>' +
      '<div class="exam-nav"><button class="nav-btn" data-act="prev"' + (Q.i === 0 ? " disabled" : "") + '>‹ Önceki</button><button class="nav-btn primary" style="--c:' + Q.color + '" data-act="enext">' + (Q.i < n - 1 ? "Sonraki ›" : "Bitir ✓") + "</button></div>" +
      '<div class="palette"><div class="pal-h">📋 Sorular · ' + done + "/" + n + ' cevaplandı</div><div class="pal">' + pal + "</div></div>" +
      '<button class="wide-btn finish" style="--c:#2B2D42" data-act="finishAsk">Sınavı Bitir</button></main>';
  }

  function dstr(t) { var d = new Date(t); return d.getDate() + "." + (d.getMonth() + 1) + "." + d.getFullYear(); }
  // src: yanlışın geldiği sınav/test { k: anahtar, t: başlık }
  function addWrong(q, src) {
    if (st.wrong.some(function (w) { return w.id === q.id; })) return;
    st.wrong.unshift({ id: q.id, q: q.q, p: q.p, o: q.o, e: q.e, s: q.s, t: q.t, d: q.d, src: src || null });
    if (st.wrong.length > 200) st.wrong.length = 200;
  }
  function quizSrc(Q) {
    if (Q.mode === "exam") return { k: "x" + Q.start, t: Q.title + " · " + dstr(Q.start) };
    return { k: "p:" + Q.title, t: Q.title };
  }
  function removeWrong(q) { st.wrong = st.wrong.filter(function (w) { return w.id !== q.id; }); }

  function finishQuiz() {
    var Q = quiz; if (!Q || Q.finished) return;
    Q.finished = true; endTimer(); stopSpeak();
    var c = 0, w = 0, e = 0, by = {}, byL = {};
    Q.qs.forEach(function (q, k) {
      var a = Q.ans[k], key = q.raw.s || "mat", L = q.raw.d || 2;
      var bl = byL[L] = byL[L] || { c: 0, n: 0 }; bl.n++; if (a !== null && q.opts[a].c) bl.c++;
      var b = by[key] = by[key] || { c: 0, w: 0, e: 0 };
      if (a === null) { e++; b.e++; if (Q.mode === "exam") addWrong(q.raw, quizSrc(Q)); }
      else if (q.opts[a].c) { c++; b.c++; }
      else { w++; b.w++; if (Q.mode === "exam") addWrong(q.raw, quizSrc(Q)); }
    });
    // neg: kaç yanlış bir doğruyu götürür (0 ise götürmez); puan netten hesaplanır
    var n = Q.qs.length, neg = Q.cfg.neg || 0, net = neg ? Math.max(0, Math.round((c - w / neg) * 100) / 100) : c, pct = Math.round(net / n * 100);
    Q.result = { c: c, w: w, e: e, n: n, pct: pct, net: net, neg: neg, by: by, byL: byL, time: Math.round((Date.now() - Q.start) / 1000) };
    if (Q.mode === "practice" && Q.s && Q.t) {
      var k = Q.s + "." + Q.t, r = st.topics[k] || { best: 0, plays: 0 };
      r.best = Math.max(r.best, pct); r.plays++; r.d = Date.now(); st.topics[k] = r;
      if (Q.lvl) { st.lvlBest = st.lvlBest || {}; var lb = st.lvlBest[k] = st.lvlBest[k] || {}; lb[Q.lvl] = Math.max(lb[Q.lvl] || 0, pct); }
    }
    if (Q.mode === "exam") {
      st.stars += c; st.answered += n - e; st.correct += c; touchStreak();
      var ex = { d: Date.now(), title: Q.title, c: c, w: w, e: e, n: n, pct: pct }; if (neg) ex.net = net;
      st.exams.unshift(ex);
      if (Q.cfg.done) Q.cfg.done(Q.result);
      st.exams = st.exams.slice(0, 30);
      ORDER.forEach(function (k) { var b = by[k]; if (b) logAct(k, b.c + b.w, b.c, b.c, 0.0001); });
      logAct(null, 0, 0, 0, Q.result.time / 60);
    }
    if (Q.mode === "practice") checkAch();
    save();
    go({ name: "result" }, true);
    if (pct >= 70) { confetti(); sfx.win(); }
  }

  function vResult() {
    var Q = quiz, R = Q.result, exam = Q.mode === "exam";
    var msg = R.pct >= 90 ? "Muhteşemsin! 🏆" : R.pct >= 70 ? "Çok iyi gidiyorsun! 🌟" : R.pct >= 40 ? "Güzel! Biraz daha pratik 💪" : "Pes etmek yok! Tekrar deneyelim 🌱";
    var table = "";
    if (exam) {
      table = '<div class="card"><h3 class="ct">Ders Ders Sonuçların</h3><table class="rt"><tr><th>Ders</th><th>✔</th><th>✘</th><th>○</th></tr>' +
        ORDER.filter(function (k) { return R.by[k]; }).map(function (k) {
          var S = subj(k), b = R.by[k];
          return "<tr><td><span class=\"dot\" style=\"background:" + S.color + '"></span>' + S.name + '</td><td class="ok">' + b.c + '</td><td class="bad">' + b.w + "</td><td>" + b.e + "</td></tr>";
        }).join("") + '</table><p class="muted">' + (R.neg ? "Bu denemede " + R.neg + " yanlış 1 doğruyu götürür: " + R.c + " − " + R.w + " ÷ " + R.neg + " = <b>" + String(R.net).replace(".", ",") + " net</b>. Puan = net ÷ soru sayısı × 100" : "Bu denemede yanlışlar doğruları götürmez. Puan = doğru sayısı ÷ soru sayısı × 100") + "</p></div>";
    }
    // Zorluk seviyelerine göre başarı ve bir üst seviyeye geçme önerisi
    var lvRow = [1, 2, 3].filter(function (L) { return R.byL && R.byL[L]; }).map(function (L) {
      var b = R.byL[L]; return '<span class="lvtag l' + L + '">' + ZORLUK.ICONS[L] + " " + ZORLUK.LABELS[L] + " <b>" + b.c + "/" + b.n + "</b></span>";
    }).join("");
    var nextL = Q.mode === "practice" && Q.lvl && Q.lvl < 3 && R.pct >= 80 && Q.s ? Q.lvl + 1 : 0;
    if (nextL && levelCount(topic(Q.s, Q.t), nextL) === "0") nextL = 0;
    var lvCard = lvRow ? '<div class="card center"><h3 class="ct">Zorluk seviyelerine göre</h3><div class="lvrow">' + lvRow + "</div>" +
      (nextL ? '<p><b>' + ZORLUK.LABELS[Q.lvl] + " seviyeyi geçtin! 🎉</b> " + ZORLUK.LABELS[nextL] + " seviyeye hazırsın.</p>" +
        '<button class="wide-btn" style="--c:' + Q.color + '" data-act="lvlUp" data-l="' + nextL + '">🚀 ' + ZORLUK.LABELS[nextL] + " Seviyeye Geç</button>" :
        Q.mode === "practice" && Q.lvl === 3 && R.pct >= 80 ? "<p><b>Zor seviyeyi de geçtin! 🏆</b> Bu konuda harikasın.</p>" : "") + "</div>" : "";
    return header("Sonuç", Q.color) + '<main class="wrap result">' +
      '<div class="res-card" style="--c:' + Q.color + '">' + owl(98, "bounce", R.pct >= 70 ? "celebrate" : R.pct >= 40 ? "happy" : "encourage") + "<h2>" + msg + "</h2>" +
      (!exam ? '<div class="bigstars">' + starsHtml(starCount(R.pct), true) + "</div>" : "") +
      '<div class="ring" style="--p:' + R.pct + '"><span>' + (exam ? "<small>PUAN</small>" : "<small>BAŞARI</small>") + "<b>" + (exam ? R.pct : "%" + R.pct) + "</b></span></div>" +
      '<div class="counts"><span class="ok">✔ ' + R.c + ' doğru</span><span class="bad">✘ ' + R.w + " yanlış</span>" + (R.e ? '<span class="emp">○ ' + R.e + " boş</span>" : "") + "</div>" +
      '<div class="muted">⏱️ Süre: ' + mmss(R.time) + (R.c ? " · ⭐ +" + R.c + " yıldız" : "") + "</div></div>" + lvCard + table +
      '<button class="wide-btn" style="--c:' + Q.color + '" data-act="review">🔍 Cevapları İncele</button>' +
      '<button class="wide-btn ghost" style="--c:' + Q.color + '" data-act="retry">🔄 ' + (exam && !Q.cfg.fixed ? "Yeni Deneme Çöz" : "Tekrar Çöz") + "</button>" +
      '<button class="wide-btn ghost" style="--c:#5B3FD9" data-act="home">🏠 Ana Sayfa</button></main>';
  }

  function vReview() {
    var Q = quiz;
    return header("Cevaplar", Q.color) + '<main class="wrap">' + Q.qs.map(function (q, k) {
      var a = Q.ans[k], S = subj(q.raw.s), status = a === null ? "emp" : q.opts[a].c ? "ok" : "bad";
      return '<article class="card rv ' + status + '"><div class="rv-h"><b>' + (k + 1) + ".</b>" + (S ? '<span class="chip" style="--c:' + S.color + '">' + S.emoji + " " + S.name + "</span>" : "") + levelTag(q.raw.d) + '<span class="rv-s">' + (status === "ok" ? "✔ Doğru" : status === "bad" ? "✘ Yanlış" : "○ Boş") + "</span></div>" +
        (q.raw.p ? '<div class="passage sm">' + fmt(q.raw.p) + "</div>" : "") +
        '<div class="qtext">' + fmt(q.raw.q) + "</div><ul class=\"rv-o\">" +
        q.opts.map(function (o, j) { return '<li class="' + (o.c ? "ok" : a === j ? "bad" : "") + '"><b>' + "ABCD"[j] + ")</b> " + fmt(o.x) + (o.c ? " ✔" : a === j ? " ✘" : "") + "</li>"; }).join("") +
        "</ul>" + (q.raw.e ? '<div class="ex">💡 ' + fmt(q.raw.e) + "</div>" : "") + "</article>";
    }).join("") + "</main>";
  }

  function vWrong(c) {
    var W = st.wrong, view = (c && c.view) || "ders";
    // Okulların geçmiş sınavlarındaki yanlış/boşlar (soru metni yok, kitapçıktan bakılır)
    var schoolRows = pastList().map(function (P) {
      var S = (st.past || {})[P.id]; if (!S || !S.last || !S.key) return "";
      var R = S.last; if (!R.w && !R.e) return "";
      return '<button class="topic" style="--c:#2B2D42" data-act="pastOpenResult" data-id="' + P.id + '"><span class="num">🏫</span><span class="tt"><b>' + h(P.sc.school.split(" (")[0]) + " · " + h(P.y.y) + "</b><small>✘ " + R.w + " yanlış · ○ " + R.e + " boş · " + R.pct + " puan · " + dstr(R.d) + '</small></span><span class="go">›</span></button>';
    }).join("");
    if (!W.length && !schoolRows) return header("Yanlışlarım", "#118AB2") + '<main class="wrap"><div class="empty">' + owl(130, "bounce") + "<h2>Hiç yanlışın yok! 🎉</h2><p>Test ve denemelerde yanlış yaptığın ya da boş bıraktığın sorular burada toplanır. Onları tekrar çözüp doğru cevaplayınca listeden silinirler.</p></div></main>";
    var body;
    if (view === "sinav") {
      var groups = {}, order = [];
      W.forEach(function (w) { var s = w.src || { k: "eski", t: "Önceki çalışmalar" }; if (!groups[s.k]) { groups[s.k] = { t: s.t, n: 0 }; order.push(s.k); } groups[s.k].n++; });
      body = (order.length ? '<h2 class="sec">📝 Sınav ve testlerden</h2><div class="list">' + order.map(function (k) {
        var g = groups[k], isExam = k.charAt(0) === "x";
        return '<button class="topic" style="--c:' + (isExam ? "#EF476F" : "#118AB2") + '" data-act="wrongQuiz" data-src="' + h(k) + '"><span class="num">' + (isExam ? "🏆" : k === "oyun" ? "🎮" : "✏️") + '</span><span class="tt"><b>' + h(g.t) + "</b><small>" + g.n + ' soru tekrar bekliyor</small></span><span class="go">›</span></button>';
      }).join("") + "</div>" : "") +
        (schoolRows ? '<h2 class="sec">🏫 Okulların geçmiş sınavlarından</h2><p class="muted">Bu sınavların soruları kitapçıkta; sonuca girip yanlış ve boş soru numaralarını görebilir, kitapçığı açıp bakabilirsin.</p><div class="list">' + schoolRows + "</div>" : "");
    } else {
      var counts = {}; W.forEach(function (w) { counts[w.s] = (counts[w.s] || 0) + 1; });
      body = '<div class="list">' + ORDER.filter(function (k) { return counts[k]; }).map(function (k) {
        var S = subj(k); return '<button class="topic" style="--c:' + S.color + '" data-act="wrongQuiz" data-s="' + k + '"><span class="num">' + S.emoji + '</span><span class="tt"><b>' + S.name + "</b><small>" + counts[k] + ' soru</small></span><span class="go">›</span></button>';
      }).join("") + "</div>" +
        (schoolRows ? '<p class="muted center">🏫 Okul sınavlarındaki yanlışların için <b>Sınava göre</b> sekmesine bak.</p>' : "");
    }
    return header("Yanlışlarım", "#118AB2") + '<main class="wrap">' +
      (W.length ? '<div class="card center">' + owl(70) + "<p><b>" + W.length + " soru</b> seni bekliyor. Doğru cevapladığın sorular listeden silinir.</p>" +
        '<button class="wide-btn" style="--c:#118AB2" data-act="wrongQuiz">🔁 Karışık Çöz (' + Math.min(10, W.length) + " soru)</button></div>" : "") +
      '<div class="tabs" style="--c:#118AB2"><button class="' + (view === "ders" ? "on" : "") + '" data-act="wrongView" data-v="ders">📚 Derse göre</button><button class="' + (view === "sinav" ? "on" : "") + '" data-act="wrongView" data-v="sinav">📝 Sınava göre</button></div>' +
      body + (W.length ? '<button class="link danger" data-act="clearWrong">Listeyi temizle</button>' : "") + "</main>";
  }

  function etiket(koyu, acik) {
    return '<span class="etk">' + koyu.map(function (x) { return "<i>" + x + "</i>"; }).join("") + acik.map(function (x) { return '<i class="a">' + x + "</i>"; }).join("") + "</span>";
  }
  function vExams() {
    var hist = st.exams.slice(0, 6);
    return header("Deneme Sınavları", "#EF476F") + '<main class="wrap">' +
      '<div class="info">⏱️ Süre işler, cevaplar sınav bitince gösterilir. Buradaki denemelerde yanlış doğruyu götürmez: <b>boş bırakma!</b><br><small>Gerçek sınavda kural okula göre değişir, önceden öğren.</small></div>' +
      (window.BURS ? '<button class="exam-card" style="border-left-color:#D9480F" data-act="burs"><span class="e">' + ico("kamp", 42, "🎯") + '</span><span class="tt"><b>Bursluluk Kampı</b><em>Özel okul sınavlarına ocak hazırlığı</em>' + etiket([(window.BURS_DENEME || []).length + " özgün deneme"], ["Günlük program", "Püf noktaları"]) + '</span><span class="go">›</span></button>' : "") +
      EXAMS.map(function (x) {
        return '<button class="exam-card" data-act="startExam" data-k="' + x.key + '"><span class="e">' + x.emoji + '</span><span class="tt"><b>' + x.name + "</b><em>" + x.kisa + "</em>" + etiket(x.desc.replace("dakika", "dk").split(" · "), Object.keys(x.dist).map(function (k) { return kisa(k) + " " + x.dist[k]; })) + '</span><span class="go">›</span></button>';
      }).join("") +
      '<h2 class="sec">Ders Denemeleri</h2><div class="chips">' + SUBJ.map(function (s) { return '<button class="chip big" style="--c:' + s.color + '" data-act="subjExam" data-s="' + s.key + '">' + s.emoji + " " + s.name + "</button>"; }).join("") + "</div>" +
      (hist.length ? '<h2 class="sec">Son Denemelerin</h2><div class="card"><table class="rt"><tr><th>Deneme</th><th>Puan</th><th>✔/✘/○</th></tr>' +
        hist.map(function (x) { var d = new Date(x.d); return "<tr><td>" + x.title + "<br><small>" + d.getDate() + "." + (d.getMonth() + 1) + "." + d.getFullYear() + "</small></td><td><b>" + x.pct + "</b></td><td>" + x.c + "/" + x.w + "/" + x.e + "</td></tr>"; }).join("") + "</table></div>" : "") +
      "</main>";
  }

  // ----- Geçmiş sınavı deneme olarak çözme -----
  function slug(s) { return String(s).replace(/[^A-Za-z0-9]/g, ""); }
  // MEB çalışma kitaplarının ünite testleri: okul sınavlarıyla aynı motorla çözülür (kitabın kendi anahtarıyla)
  var BOOK_EXAMS = (window.MEB_WORKBOOKS || []).map(function (b) {
    var years = [];
    b.units.forEach(function (u, i) {
      (u.parts || []).forEach(function (p, j) {
        var pid = b.id + "_u" + (i + 1) + "p" + (j + 1), n = p.key.length;
        window.PAST_KEYS = window.PAST_KEYS || {};
        PAST_KEYS[pid] = { _note: "Kitabın " + p.q[0] + "–" + p.q[1] + ". çoktan seçmeli soruları (" + n + " soru), kendi cevap anahtarıyla puanlanır.", A: [[b.t.split(" (")[0], p.key]] };
        years.push({
          y: u.name + " · " + (j + 1) + ". bölüm (soru " + p.q[0] + "–" + p.q[1] + ")", id: "u" + (i + 1) + "p" + (j + 1),
          q: b.url, pdfId: b.id, pages: p.pages, min: Math.max(10, Math.min(60, Math.round(n * 1.5 / 5) * 5))
        });
      });
    });
    return { id: b.id, school: "MEB Çalışma Kitabı · " + b.t, city: "Kitabın soruları · kendi cevap anahtarıyla puanlanır", base: "", years: years };
  });
  function pastList() {
    var out = [];
    (window.PAST_EXAMS || []).concat(BOOK_EXAMS).forEach(function (sc) { sc.years.forEach(function (y) { out.push({ id: sc.id + "_" + (y.id || slug(y.y)), pdfId: y.pdfId || null, pages: y.pages || null, sc: sc, y: y, q: y.q ? sc.base + y.q : "", a: y.a ? sc.base + y.a : "" }); }); });
    return out;
  }
  function pastById(id) { return pastList().filter(function (p) { return p.id === id; })[0]; }
  function pastState(id) {
    st.past = st.past || {};
    return st.past[id] = st.past[id] || { n: 0, k: 4, min: 120, ans: [], rem: null, key: null, hist: [] };
  }
  var pdfStatus = {};
  window.onPdfProgress = function (id, phase, pct) {
    pdfStatus[id] = { state: "loading", phase: phase, pct: pct };
    var el = document.getElementById("pdfmsg-" + id);
    if (el) el.textContent = (phase === "indir" ? "Kitapçık indiriliyor" : "Sayfalar hazırlanıyor") + (pct >= 0 ? " %" + pct : "") + "…";
    // İndirme bitti ama "hazır" haberi gelmediyse birkaç saniye sonra telefondan yeniden iste (inen dosya hemen bulunur)
    if (pct >= 100) setTimeout(function () {
      var s2 = pdfStatus[id];
      if (s2 && s2.state === "loading" && s2.pct >= 100) { delete pdfStatus[id]; if (pdfShown(id)) render(); }
    }, 6000);
  };
  // Bu kitapçığı bekleyen ekran açıksa hemen yenilenir (kimlik farklı olsa bile: kitap denemeleri vb.)
  function pdfShown(id) { var c = cur(); return !!(document.getElementById("pdfmsg-" + id) || (c && (c.pid === id || c.vid === id))); }
  window.onPdfReady = function (id, n, ratio) { pdfStatus[id] = { state: "ready", n: n, ratio: ratio || 1414 }; if (pdfShown(id)) render(); };
  window.onPdfError = function (id) { pdfStatus[id] = { state: "error" }; if (pdfShown(id)) render(); };
  function ensurePdf(id, url) {
    var s = pdfStatus[id];
    if (s && (s.state === "loading" || s.state === "ready")) return;
    if (window.Android && Android.preparePdf) { pdfStatus[id] = { state: "loading", phase: "indir", pct: 0 }; Android.preparePdf(id, url); }
    else pdfStatus[id] = { state: "nobridge" };
  }
  // range: [ilkSayfa, sonSayfa] (1'den başlar) — kitabın yalnızca bir bölümünü göstermek için
  function pagesHtml(id, url, range) {
    ensurePdf(id, url);
    var s = pdfStatus[id] || {};
    if (s.state === "ready") {
      var a = range ? Math.max(1, range[0]) : 1, b = range ? Math.min(s.n, range[1]) : s.n, o = "";
      for (var i = a; i <= b; i++) o += '<img class="pg" id="pg-' + id + "-" + i + '" loading="lazy" style="aspect-ratio:1000/' + (s.ratio || 1414) + '" src="/pdfcache/' + id + "/" + i + '.jpg" alt="Sayfa ' + i + '">';
      return '<p class="pz-tip">🔍 Sayfaya dokun: tam ekran açılır, büyütür ve üstüne yazarsın.</p><div class="pages">' + o + "</div>";
    }
    if (s.state === "error") return '<div class="card center">' + owl(70) + '<p>Kitapçık indirilemedi. İnternet bağlantını kontrol edip tekrar dene.</p><div class="row"><button class="mini" data-act="pdfRetry" data-id="' + id + '">🔄 Tekrar dene</button><button class="mini ghost" data-act="open" data-u="' + h(url) + '">Tarayıcıda aç</button></div></div>';
    if (s.state === "nobridge") return '<div class="card center"><p>Kitapçığın sayfaları Android uygulamasında tam burada görünür. Bu ekranda PDF\'i ayrı açabilirsin.</p><button class="mini" data-act="open" data-u="' + h(url) + '">📄 Kitapçığı aç</button></div>';
    return '<div class="card center">' + owl(70, "bounce") + '<p id="pdfmsg-' + id + '">' + (s.phase === "sayfa" ? "Sayfalar hazırlanıyor" : "Kitapçık indiriliyor") + " %" + (s.pct > 0 ? s.pct : 0) + '…</p><small class="muted">İlk açılışta internetten bir kez indirilir, sonra telefonda kalır.</small></div>';
  }
  // Okulun resmî cevap anahtarı (data-anahtarlar.js): ders bölümleri + doğru şıklar
  function officialKey(id, kit) {
    var K = (window.PAST_KEYS || {})[id]; if (!K) return null;
    var kits = Object.keys(K).filter(function (k) { return k.charAt(0) !== "_"; }); kit = K[kit] && kit.charAt(0) !== "_" ? kit : kits[0];
    var key = [], sections = [], iptal = [];
    K[kit].forEach(function (s) {
      sections.push({ name: s[0], n: s[1].length });
      s[1].split("").forEach(function (ch, i) { if (ch === "X") iptal.push(s[0] + " " + (i + 1)); key.push(ch === "X" ? null : "ABCDE".indexOf(ch)); });
    });
    return { kit: kit, kits: kits, key: key, sections: sections, n: key.length, k: K._k || 4, by: K._by || "okul", iptal: iptal, note: K._note || "", neg: K._neg || 0 };
  }
  function applyOfficial(id) {
    var S = pastState(id), O = officialKey(id, S.kit);
    if (!O) { S.official = false; return null; }
    S.kit = O.kit; S.key = O.key; S.sections = O.sections; S.n = O.n; S.k = O.k; S.official = true; S.keyBy = O.by; S.neg = O.neg;
    return O;
  }
  function qLabel(S, i) {
    if (!S.sections) return (i + 1) + ".";
    for (var j = 0, c = 0; j < S.sections.length; c += S.sections[j].n, j++) if (i < c + S.sections[j].n) return S.sections[j].name + " " + (i - c + 1) + ".";
    return (i + 1) + ".";
  }
  function bubbleGrid(arr, n, k, act, sections) {
    var L = "ABCDE", o = "", starts = {}, c = 0;
    (sections || []).forEach(function (s) { starts[c] = s; c += s.n; });
    var base = 0;
    for (var i = 0; i < n; i++) {
      if (starts[i]) { base = i; o += '<div class="bsec">📘 ' + h(starts[i].name) + " <small>(" + starts[i].n + " soru)</small></div>"; }
      o += '<div class="brow" id="' + act + "-r" + i + '"><span class="bn">' + (i - base + 1) + "</span>";
      for (var j = 0; j < k; j++) o += '<button class="bub' + (arr[i] === j ? " on" : "") + '" data-act="' + act + '" data-i="' + i + '" data-j="' + j + '">' + L[j] + "</button>";
      o += "</div>";
    }
    return '<div class="bgrid">' + o + "</div>";
  }
  function answeredCount(a, n) { var c = 0; for (var i = 0; i < n; i++) if (a[i] != null) c++; return c; }

  var pastTimer = null;
  function stopPastTimer() { if (pastTimer) { clearInterval(pastTimer); pastTimer = null; } save(); }
  // Sayfalar inmeden süre başlamaz: kitapçık hazır olana kadar saat bekler
  function pagesReady(id) {
    var P = pastById(id); if (!P || !P.q) return true;
    var s = pdfStatus[P.pdfId || id] || {};
    return s.state !== "loading" && s.state !== undefined;
  }
  function startPastTimer(id) {
    stopPastTimer();
    var S = pastState(id), last = Date.now(), tick = 0;
    pastTimer = setInterval(function () {
      var c = cur(); if (!c || c.name !== "pastExam" || c.pid !== id) { stopPastTimer(); return; }
      var el = document.getElementById("timer");
      if (!pagesReady(id)) {
        last = Date.now();
        if (el) { el.textContent = "⏳ Süre beklemede"; el.classList.remove("warn"); }
        return;
      }
      var now = Date.now(); S.rem -= (now - last) / 1000; last = now;
      if (el) { el.textContent = "⏱️ " + mmss(S.rem); el.classList.toggle("warn", S.rem <= 300); }
      if (++tick % 5 === 0) save();
      if (S.rem <= 0) { toast("⏰ Süre doldu!"); pastFinish(id); }
    }, 1000);
  }

  function vPastSetup(c) {
    var P = pastById(c.pid), S = pastState(c.pid), going = S.rem != null && S.rem > 0 && S.ans.length;
    var O = applyOfficial(c.pid);
    if (P.y.min && !S.minInit) { S.min = P.y.min; S.minInit = true; }
    var officialBox = O ? '<div class="info ok-info">' + (O.by === "puhu"
          ? "🦉 <b>Okul bu sınavın cevap anahtarını yayımlamamış.</b> Anahtarı <b>Puhu soruları çözerek hazırladı</b> (resmî değil). Puanın otomatik hesaplanır."
          : "✅ <b>Okulun resmî cevap anahtarı hazır.</b> Sınavı bitirince puanın <b>otomatik</b> hesaplanır.") +
        "<br><small>" + O.n + " soru · " + O.sections.map(function (s) { return h(s.name) + " " + s.n; }).join(" · ") + " · şıklar A–" + "ABCDE".charAt(O.k - 1) +
        (O.iptal.length ? "<br>Puana katılmayan (iptal) sorular: " + O.iptal.map(h).join(", ") : "") +
        (O.note ? "<br>⚠️ " + h(O.note) : "") + "</small></div>" +
        (O.kits.length > 1 ? '<label class="lbl">Kitapçık türü <small class="muted">(kitapçığın kapağında yazar)</small></label><div class="stepper">' +
          O.kits.map(function (k) { return '<button class="mini ' + (S.kit === k ? "" : "ghost") + '" data-act="pastKit" data-kit="' + k + '">' + k + " Kitapçığı</button>"; }).join("") + "</div>" : "") : "";
    return header("📝 " + h(P.y.y), "#2B2D42") + '<main class="wrap">' +
      '<div class="card"><h3 class="ct">🏫 ' + h(P.sc.school) + '</h3><p class="muted">' + h(P.sc.city) + " · " + h(P.y.y) + "</p>" +
      (S.pending && !going ? '<div class="info">Bu sınavı bitirdin, puanlanmayı bekliyor.</div><button class="wide-btn" style="--c:#2B2D42" data-act="pastEditKey">🔒 Cevap Anahtarını Gir ve Puanla</button>' : "") +
      (S.last && !S.pending ? '<button class="wide-btn" style="--c:#06A77D" data-act="pastShowResult">📊 Son Sonucunu Gör (' + S.last.pct + " puan)</button>" : "") +
      (going ? '<div class="info">Bu sınavı yarım bıraktın: <b>' + answeredCount(S.ans, S.n) + "/" + S.n + "</b> cevap, kalan süre <b>" + mmss(S.rem) + '</b>.</div><button class="wide-btn" style="--c:#06A77D" data-act="pastResume">▶ Kaldığın Yerden Devam Et</button><p class="muted center">ya da baştan başla:</p>' : "") +
      (O ? officialBox + '<div class="setup">' :
        '<p>Kitapçığın ilk sayfasında <b>soru sayısı</b> ve <b>süre</b> yazar. Aşağıdaki sayfalara bakıp gerekirse değiştir.</p>' +
        '<div class="setup"><label>Soru sayısı<div class="stepper"><button class="mini ghost" data-act="pastStep" data-f="n" data-d="-5">−5</button><b id="ps-n">' + (S.n || 60) + '</b><button class="mini ghost" data-act="pastStep" data-f="n" data-d="5">+5</button><button class="mini ghost" data-act="pastStep" data-f="n" data-d="-1">−1</button><button class="mini ghost" data-act="pastStep" data-f="n" data-d="1">+1</button></div></label>') +
      '<label>Süre (dakika)<div class="stepper"><button class="mini ghost" data-act="pastStep" data-f="min" data-d="-10">−10</button><b id="ps-min">' + (S.min || 120) + '</b><button class="mini ghost" data-act="pastStep" data-f="min" data-d="10">+10</button></div></label>' +
      (O ? "" : '<label>Şık sayısı<div class="stepper"><button class="mini ' + (S.k === 4 ? "" : "ghost") + '" data-act="pastK" data-k="4">A–D</button><button class="mini ' + (S.k === 5 ? "" : "ghost") + '" data-act="pastK" data-k="5">A–E</button></div></label>') + "</div>" +
      '<button class="wide-btn" style="--c:#EF476F" data-act="pastStart">' + (going ? "🔄 Baştan Başla" : "🚀 Sınava Başla") + "</button>" +
      (O ? "" : '<button class="link" data-act="pastEditKey">🔒 Cevap anahtarını önceden gir (yönetici)' + (S.key && answeredCount(S.key, S.n || 60) ? " ✔ girildi" : "") + "</button>") +
      (S.hist.length ? '<p class="muted center">Önceki denemelerin: ' + S.hist.slice(0, 5).map(function (x) { return "<b>" + x.pct + "</b>"; }).join(" · ") + " puan</p>" : "") +
      '</div><h2 class="sec">📄 ' + (P.pages ? "Ünitenin sayfaları (s." + P.pages[0] + "–" + P.pages[1] + ")" : "Kitapçık") + "</h2>" + pagesHtml(P.pdfId || c.pid, P.q, P.pages) + "</main>";
  }

  function vPastExam(c) {
    var P = pastById(c.pid), S = pastState(c.pid), done = answeredCount(S.ans, S.n);
    return header(h(P.y.y), "#2B2D42", '<span class="pill timer" id="timer">⏱️ ' + mmss(S.rem) + "</span>") +
      '<main class="wrap pastx">' + (pagesReady(c.pid) && (pdfStatus[P.pdfId || c.pid] || {}).state === "ready" ? '<button class="wide-btn" style="--c:#5B3FD9" data-act="pastCoz">✏️ Tam ekranda çöz<small>Sayfaya yaz, boş kâğıt aç, cevabını işaretle</small></button>' : "") + pagesHtml(P.pdfId || c.pid, P.q, P.pages) + '<div style="height:90px"></div></main>' +
      '<div class="sheet ' + (c.sheet ? "open" : "") + '" id="sheet"><div class="sheet-h"><b>📋 Cevap Kâğıdı</b><span id="sh-c">' + done + "/" + S.n + '</span><button class="mini ghost" data-act="sheetToggle">Kapat ✕</button></div>' +
      '<p class="hint">Şıkka dokun = işaretle · tekrar dokun = boş bırak. Sınav bitene kadar istediğin gibi değiştirebilirsin.</p>' +
      bubbleGrid(S.ans, S.n, S.k, "pbub", S.official ? S.sections : null) + "</div>" +
      '<div class="pbar-bottom"><button class="nav-btn" data-act="sheetToggle">📋 Cevap Kâğıdı <span id="bb-c">' + done + "/" + S.n + '</span></button><button class="nav-btn primary" style="--c:#EF476F" data-act="pastFinishAsk">Bitir ✓</button></div>';
  }

  // Tam ekran kitapçığın altındaki cevap kâğıdı (zoom.js); sınav sürmüyorsa null
  function pastPanel() {
    var c = cur(); if (!c || c.name !== "pastExam") return null;
    var S = pastState(c.pid);
    return { html: bubbleGrid(S.ans, S.n, S.k, "pbub", S.official ? S.sections : null).replace(/ id="[^"]*"/g, "") + '<button class="wide-btn" style="--c:#EF476F" data-act="pastFinishAsk">Sınavı bitir ✓</button>', done: answeredCount(S.ans, S.n), total: S.n };
  }

  function pastFinish(id) {
    stopPastTimer();
    var S = pastState(id);
    S.rem = 0; S.pending = true; save();
    var keyed = S.key && answeredCount(S.key, S.n) > 0;
    if (keyed) { pastGrade(id); go({ name: "pastResult", pid: id }, true); if (S.last.pct >= 70) { confetti(); sfx.win(); } }
    else go({ name: "pastWait", pid: id }, true);
  }
  function pastGrade(id) {
    var S = pastState(id), regrade = !S.pending && S.last, ans = regrade ? S.last.ans : S.ans;
    var c = 0, w = 0, e = 0, m = 0;
    for (var i = 0; i < S.n; i++) {
      if (S.key[i] == null) { m++; continue; }
      if (ans[i] == null) e++; else if (ans[i] === S.key[i]) c++; else w++;
    }
    // Bazı okullarda yanlışlar doğruyu götürür (ör. 3 yanlış 1 doğru): puan netten hesaplanır
    var tot = c + w + e, net = S.neg ? Math.max(0, Math.round((c - w / S.neg) * 100) / 100) : c, pct = tot ? Math.round(net / tot * 100) : 0;
    S.last = { c: c, w: w, e: e, m: m, pct: pct, net: S.neg ? net : null, neg: S.neg || 0, d: Date.now(), ans: ans.slice() };
    if (regrade) { if (S.hist[0]) S.hist[0].pct = pct; save(); return; }
    S.pending = false;
    S.hist.unshift({ pct: pct, d: Date.now() }); S.hist = S.hist.slice(0, 20);
    var P = pastById(id);
    st.exams.unshift({ d: Date.now(), title: P.sc.school.split(" (")[0] + " " + P.y.y, c: c, w: w, e: e, n: tot, pct: pct });
    st.exams = st.exams.slice(0, 30);
    st.stars += c; touchStreak(); logAct(null, 0, 0, c); save();
  }
  function vPastWait(c) {
    var P = pastById(c.pid), S = pastState(c.pid);
    return header("Sınav Bitti", "#2B2D42") + '<main class="wrap"><div class="empty">' + owl(130, "bounce") +
      "<h2>Tebrikler, sınavı bitirdin! 🎉</h2><p><b>" + answeredCount(S.ans, S.n) + "/" + S.n + "</b> soruyu işaretledin. Cevapların kaydedildi.</p>" +
      "<p>Puanını görmek için annenin, babanın ya da öğretmeninin <b>yönetici şifresiyle</b> cevap anahtarını girmesi gerekiyor.</p></div>" +
      '<button class="wide-btn" style="--c:#2B2D42" data-act="pastEditKey">🔒 Yönetici: Cevap Anahtarını Gir</button>' +
      '<button class="wide-btn ghost" style="--c:#5B3FD9" data-act="home">🏠 Ana Sayfa</button>' +
      '<p class="muted center">' + h(P.sc.school) + " · " + h(P.y.y) + "</p></main>";
  }

  // ----- Yönetici (veli) şifresi -----
  var adminUntil = 0, pinCb = null, pinStage = null, pinFirst = "", pinHintTmp = "", pinQSel = 0;
  function pinHash(p) { var x = 5381, s = "ab4:" + p; for (var i = 0; i < s.length; i++) x = ((x << 5) + x + s.charCodeAt(i)) >>> 0; return x.toString(36); }
  // Şifre hatırlatma soruları: veliye uygun, kolay hatırlanan sorular
  var PIN_Q = [
    { e: "🍎", t: "İlk öğretmeninizin adı neydi?" },
    { e: "🏘️", t: "Çocukluğunuzda oturduğunuz sokağın adı neydi?" },
    { e: "🐾", t: "İlk evcil hayvanınızın adı neydi?" },
    { e: "🗺️", t: "Doğduğunuz şehir neresi?" },
    { e: "🍲", t: "En sevdiğiniz yemek ne?" },
    { e: "🎵", t: "En sevdiğiniz şarkıcı kim?" }
  ];
  // Cevapta büyük/küçük harf, boşluk ve noktalama farkı önemsenmez
  function normAns(s) { return String(s).toLocaleLowerCase("tr").replace(/[^0-9a-zçğıiöşü]/g, ""); }
  function ansHash(s) { return pinHash("q:" + normAns(s)); }
  // Yanlış deneme sınırı: hak bitince bekleme (dakika), yanlışlar sürerse uzar. Kayıtlıdır; uygulamayı kapatmak sıfırlamaz.
  var LIM = { p: { max: 5, wait: [1, 5, 15] }, q: { max: 3, wait: [5, 15] } };
  function limOf(k) { st.pinLim = st.pinLim || {}; return st.pinLim[k] = st.pinLim[k] || { n: 0, lv: 0, until: 0 }; }
  function limLeft(k) {   // kalan bekleme (ms)
    var L = limOf(k), W = LIM[k].wait, top = W[Math.max(0, Math.min(L.lv, W.length) - 1)] * 60000, left = L.until - Date.now();
    if (left > top) { L.until = Date.now() + top; save(); left = top; }   // telefonun saati geri alınmışsa bekleme uzamasın
    return Math.max(0, left);
  }
  function limWrong(k) {  // yanlış deneme; kalan hakkı döndürür
    var L = limOf(k), C = LIM[k];
    L.n++;
    if (L.n >= C.max) { L.until = Date.now() + C.wait[Math.min(L.lv, C.wait.length - 1)] * 60000; L.lv++; L.n = 0; save(); return 0; }
    save(); return C.max - L.n;
  }
  function limClear() { st.pinLim = {}; save(); }
  // Hatırlatma kelimesi: çocuk hemen görmesin diye ancak 2 yanlış denemeden sonra çıkar
  function showHint() {
    var e = document.getElementById("pin-hint"), L = limOf("p");
    if (e && st.pinH && pinStage === "check" && (L.n >= 2 || L.lv > 0)) e.innerHTML = "💡 Hatırlatma: <b>" + h(st.pinH) + "</b>";
  }
  function hintField(v) {
    return '<label class="hint-l" for="pinhint">💡 Hatırlatma kelimesi <small class="muted">(isteğe bağlı)</small></label>' +
      '<input id="pinhint" class="inp" maxlength="30" autocomplete="off" placeholder="Örnek: ilk arabamız" value="' + h(v || "") + '">' +
      '<p class="muted hint-n">Şifre 2 kez yanlış girilince ekranda görünür. Şifreyi yazma, yalnızca sana hatırlatacak bir kelime yaz.</p>';
  }
  function hintVal() { var e = document.getElementById("pinhint"); return (e && e.value || "").trim(); }
  // Kelimenin içinde şifrenin kendisi geçiyor mu?
  function hintHasPin(t, pin) {
    var d = String(t).replace(/\D/g, "");
    for (var n = 4; n <= 8; n++) for (var i = 0; i + n <= d.length; i++) if (pinHash(d.substr(i, n)) === pin) return true;
    return false;
  }
  // Bekleme varsa kutuyu kapatıp geri sayar, süre dolunca açar
  function limWatch(k) {
    var id = k === "p" ? "pin" : "pinr", inp = document.getElementById(id), err = document.getElementById("pin-err");
    if (!inp || !err || (k === "p" && pinStage !== "check")) return;
    var left = limLeft(k);
    if (!left) { if (inp.disabled) { inp.disabled = false; err.textContent = "Şimdi tekrar deneyebilirsin"; } return; }
    var sn = Math.ceil(left / 1000);
    inp.disabled = true; inp.value = "";
    err.textContent = "Çok fazla yanlış deneme. " + (sn >= 60 ? Math.ceil(sn / 60) + " dakika" : sn + " saniye") + " sonra tekrar dene." +
      (hasOwner() ? (k === "p" ? " Beklemek istemezsen “Şifremi unuttum”a dokun." : " Beklemek istemezsen aşağıdan şifreyi sıfırla.") : "");
    setTimeout(function () { if (document.getElementById(id) === inp) limWatch(k); }, 1000);
  }
  function owlKey() { return '<div class="rec-top">' + owl(72, "bounce") + '<span class="rec-key">🔑</span></div>'; }
  function pinModal(title, sub) {
    modalOpen = true; modalCb = null;
    var forgot = pinStage === "check" ? '<button class="link forgot" data-act="pinForgot">🔑 Şifremi unuttum</button>' : "";
    document.getElementById("modal-root").innerHTML = '<div class="modal-bg" data-act="modalBg"><div class="modal">' +
      '<div class="lock">🔒</div><p><b>' + title + "</b>" + (sub ? '<br><small class="muted">' + sub + "</small>" : "") + "</p>" +
      '<input id="pin" class="inp pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="8" autocomplete="off" placeholder="••••">' + (pinStage === "repeat" ? hintField(pinHintTmp) : "") +
      '<p class="pin-err" id="pin-err"></p><p class="pin-hint" id="pin-hint"></p>' + forgot +
      '<div class="mbtns"><button class="nav-btn" data-act="modalNo">Vazgeç</button><button class="nav-btn primary" style="--c:#2B2D42" data-act="pinOk">Tamam</button></div></div></div>';
    setTimeout(function () { var i = document.getElementById("pin"); if (i) i.focus(); }, 60);
    limWatch("p"); showHint();
  }
  // Şifre oluşturulduktan sonra: hatırlatma sorusu seç ve cevabını yaz
  function pinQModal(first) {
    modalOpen = true; modalCb = null;
    pinQSel = st.pinQ != null ? st.pinQ : 0;
    document.getElementById("modal-root").innerHTML = '<div class="modal-bg" data-act="modalBg"><div class="modal recover">' + owlKey() +
      "<p><b>" + (first ? "Şifreni unutursan…" : "Hatırlatma sorusu ve kelimesi") + '</b><br><small class="muted">Bir soru seç ve cevabını yaz. Şifreyi unutursan Puhu bu soruyu sorar, doğru cevapta yeni şifre belirlersin.</small></p>' +
      '<div class="qpick">' + PIN_Q.map(function (q, j) { return '<button class="qp' + (j === pinQSel ? " on" : "") + '" data-act="pinQPick" data-j="' + j + '"><span>' + q.e + "</span>" + h(q.t) + "</button>"; }).join("") + "</div>" +
      '<input id="pinq" class="inp" maxlength="40" autocomplete="off" placeholder="' + (st.pinA ? "Yeni cevap (boşsa eskisi kalır)" : "Cevabınız") + '">' +
      (first ? "" : hintField(st.pinH)) +
      '<p class="pin-err" id="pin-err"></p><div class="mbtns"><button class="nav-btn" data-act="pinQSkip">' + (first ? "Şimdilik geç" : "Vazgeç") +
      '</button><button class="nav-btn primary" style="--c:#06A77D" data-act="pinQSave">✓ Kaydet</button></div></div></div>';
    setTimeout(function () { var i = document.getElementById("pinq"); if (i) i.focus(); }, 60);
  }
  // Telefonun ekran kilidiyle doğrulama (yalnızca Android; kilit yoksa sunulmaz)
  var ownerWait = false;
  function hasOwner() { try { return !!(window.Android && Android.canCheckOwner && Android.checkOwner); } catch (e) { return false; } }
  function canOwner() { try { return !!(window.Android && Android.canCheckOwner && Android.canCheckOwner()); } catch (e) { return false; } }
  function ownerBtn() { return '<button class="wide-btn ghost" style="--c:#5B3FD9" data-act="pinOwner">🔓 Şifreyi sıfırla<small>Telefonun ekran kilidi sorulur, ilerleme silinmez</small></button>'; }
  // Hatırlatma sorusu kaydedilmemişse
  function pinNoQModal() {
    modalOpen = true; modalCb = null;
    document.getElementById("modal-root").innerHTML = '<div class="modal-bg" data-act="modalBg"><div class="modal recover">' + owlKey() +
      "<p><b>Şifremi unuttum</b><br><small class=\"muted\">" + (hasOwner() ? "Telefonun PIN’i, deseni ya da parmak iziyle doğrula, sonra yeni şifre belirle. Yıldızlar ve sonuçlar silinmez." : "Hatırlatma sorusu kaydedilmemiş. Sık kullandığın 4–8 rakamlı şifreleri tekrar deneyebilirsin.") + "</small></p>" +
      '<p class="pin-err" id="pin-err"></p>' + (hasOwner() ? ownerBtn() : "") +
      '<div class="mbtns"><button class="nav-btn" data-act="modalNo">Vazgeç</button></div></div></div>';
  }
  function pinRenew(msg) {
    if (pinCb && pinCb.renew) pinCb = function () { render(); };
    pinStage = "new"; pinModal("Yeni yönetici şifresi", msg + " ✅ Şimdi yeni şifreni belirle. En az 4 rakam.");
  }
  window.onOwnerCheck = function (ok) {
    if (!ownerWait) return;
    ownerWait = false;
    if (ok) { pinRenew("Ekran kilidi doğrulandı"); return; }
    var err = document.getElementById("pin-err"); if (err) err.textContent = "Ekran kilidi doğrulanmadı";
  };
  function pinRecoverModal() {
    modalOpen = true; modalCb = null;
    var q = PIN_Q[st.pinQ] || PIN_Q[0];
    document.getElementById("modal-root").innerHTML = '<div class="modal-bg" data-act="modalBg"><div class="modal recover">' + owlKey() +
      '<p><b>Hatırlatma sorusu</b><br><small class="muted">Doğru cevapta yeni bir şifre belirleyebilirsin.</small></p>' +
      '<div class="recq"><span>' + q.e + "</span>" + h(q.t) + "</div>" +
      '<input id="pinr" class="inp" maxlength="40" autocomplete="off" placeholder="Cevabınız">' +
      '<p class="pin-err" id="pin-err"></p><div class="mbtns"><button class="nav-btn" data-act="modalNo">Vazgeç</button><button class="nav-btn primary" style="--c:#2B2D42" data-act="pinRecoverOk">Doğrula</button></div>' +
      '<div id="owner-slot"></div></div></div>';
    setTimeout(function () { var i = document.getElementById("pinr"); if (i) i.focus(); }, 60);
    limWatch("q"); showOwner();
  }
  // Telefon kilidiyle sıfırlama son çaredir: sorunun son hakkında ve hak bittikten sonra görünür
  function showOwner() {
    var e = document.getElementById("owner-slot"), L = limOf("q");
    if (e && !e.innerHTML && hasOwner() && (L.n >= LIM.q.max - 1 || L.lv > 0)) e.innerHTML = '<p class="muted rec-or">Cevabı da mı unuttun?</p>' + ownerBtn();
  }
  // why: şifrenin neden sorulduğu (pencerede yazar)
  function requireAdmin(cb, why) {
    if (Date.now() < adminUntil) { cb(); return; }
    pinCb = cb;
    if (!st.pin) { pinStage = "new"; pinModal("Yönetici şifresi oluştur", "Cevapları sadece bu şifreyi bilen veli/öğretmen görebilir. En az 4 rakam."); }
    else { pinStage = "check"; pinModal("Yönetici şifresi", why || "Bu bölüm veli/öğretmen içindir."); }
  }

  function keyViewBtn(P) {
    if (!P.a) return '<p class="muted">Bu sınavın cevap anahtarı okulun sayfasında yok. Öğretmeninden ya da okulun sitesinden bakabilirsin.</p>';
    var low = P.a.toLowerCase();
    if (/drive.google.com|cloud-api.yandex.net/.test(low) && !/.pdf$/.test(low)) return '<button class="wide-btn ghost" style="--c:#2B2D42" data-act="open" data-u="' + h(P.a) + '">🔑 Okulun cevap anahtarını aç</button>';
    if (/\.pdf$/.test(low)) return '<button class="wide-btn ghost" style="--c:#2B2D42" data-act="viewKey">🔑 Okulun cevap anahtarını aç (uygulama içinde)</button>';
    if (/\.(png|jpe?g)$/.test(low)) return '<details class="keyimg"><summary>🔑 Okulun cevap anahtarını göster</summary><img src="' + h(P.a) + '" alt="Cevap anahtarı"></details>';
    return '<button class="wide-btn ghost" style="--c:#2B2D42" data-act="open" data-u="' + h(P.a) + '">🔑 Okulun cevap anahtarını aç (Excel dosyası)</button>';
  }
  function vPastKey(c) {
    var P = pastById(c.pid), S = pastState(c.pid);
    S.key = S.key || [];
    return header("🔑 Cevap Anahtarı", "#2B2D42") + '<main class="wrap">' +
      '<div class="info">' + (c.after ? "Sınavın bitti! 🎉 " : "") + "Puanlamak için bu sınavın cevap anahtarını <b>bir kez</b> gir. Bir dahaki denemede otomatik kullanılır. Bu işi anne-baban ya da öğretmenin yapabilir.</div>" +
      keyViewBtn(P) +
      '<div class="card"><div class="sheet-h"><b>Doğru cevaplar</b><span id="key-c">' + answeredCount(S.key, S.n) + "/" + S.n + "</span></div>" + bubbleGrid(S.key, S.n, S.k, "kbub") + "</div>" +
      '<button class="wide-btn" style="--c:#06A77D" data-act="keySave">✓ Kaydet ve Puanla</button>' +
      '<p class="muted center">İptal edilen ya da anahtarı olmayan soruları boş bırak; puana katılmaz.</p></main>';
  }
  function vPastResult(c) {
    var P = pastById(c.pid), S = pastState(c.pid), R = S.last;
    if (!R) return vPastSetup(c);
    var L = "ABCDE", rows = "", show = !!c.reveal;
    for (var i = 0; i < S.n; i++) {
      var k = S.key[i], a = R.ans[i], cls = k == null ? "" : a == null ? "emp" : a === k ? "ok" : "bad";
      if (S.official && S.sections) { for (var sj = 0, sc = 0; sj < S.sections.length; sc += S.sections[sj].n, sj++) if (sc === i) rows += '<div class="bsec">📘 ' + h(S.sections[sj].name) + "</div>"; }
      rows += '<div class="rrow ' + cls + '"><b>' + (S.official ? qLabel(S, i).replace(/^.* /, "") : (i + 1) + ".") + "</b><span>Senin: " + (a == null ? "—" : L[a]) + "</span><span>" + (show ? "Doğru: " + (k == null ? "iptal" : L[k]) : (k == null ? "iptal" : "")) + "</span><span>" + (cls === "ok" ? "✔" : cls === "bad" ? "✘" : cls === "emp" ? "○" : "") + "</span></div>";
    }
    rows += show ? "" : '<button class="wide-btn ghost" style="--c:#2B2D42" data-act="revealKey">🔒 Doğru cevapları göster (yönetici)</button>';
    var msg = R.pct >= 85 ? "Harikasın, sınava hazırsın! 🏆" : R.pct >= 65 ? "Çok iyi! Biraz daha pratik 🌟" : R.pct >= 40 ? "Güzel başlangıç 💪" : "Pes etmek yok, tekrar deneyelim 🌱";
    return header("Sonuç", "#2B2D42") + '<main class="wrap result">' +
      '<div class="res-card" style="--c:#EF476F">' + owl(90, "bounce") + "<h2>" + msg + '</h2><p class="muted">' + h(P.sc.school) + " · " + h(P.y.y) + "</p>" +
      '<div class="ring" style="--p:' + R.pct + '"><span><small>PUAN</small><b>' + R.pct + "</b></span></div>" +
      '<div class="counts"><span class="ok">✔ ' + R.c + ' doğru</span><span class="bad">✘ ' + R.w + " yanlış</span>" + (R.e ? '<span class="emp">○ ' + R.e + " boş</span>" : "") + "</div>" +
      (R.neg ? '<div class="muted">Bu okulda ' + R.neg + " yanlış 1 doğruyu götürür. Netin: <b>" + String(R.net).replace(".", ",") + "</b> → puan = net ÷ soru sayısı × 100</div>" : "") +
      (R.m ? '<div class="muted">' + R.m + " soru iptal edildiği (ya da anahtarı olmadığı) için puana katılmadı</div>" : "") + "</div>" +
      (function () {
        // ders ders gruplanmış liste: { "Türkçe": [3,7], ... }
        var wl = {}, el = {}, wn = 0, en = 0, order = [];
        for (var j = 0; j < S.n; j++) {
          if (S.key[j] == null) continue;
          var lb = S.official ? qLabel(S, j).replace(/\.$/, "") : "Soru " + (j + 1), sp = lb.lastIndexOf(" "), sec = lb.slice(0, sp), num = lb.slice(sp + 1);
          if (order.indexOf(sec) < 0) order.push(sec);
          if (R.ans[j] == null) { (el[sec] = el[sec] || []).push(num); en++; } else if (R.ans[j] !== S.key[j]) { (wl[sec] = wl[sec] || []).push(num); wn++; }
        }
        var fmtG = function (g) { return order.filter(function (s) { return g[s]; }).map(function (s) { return "<b>" + h(s) + ":</b> " + g[s].join(", "); }).join("<br>"); };
        return '<div class="card"><h3 class="ct">🔁 Tekrar bakman gereken sorular</h3><p>' + (wn ? '<span class="tagbad">✘ Yanlış (' + wn + ")</span><br>" + fmtG(wl) + "<br>" : "") + (en ? '<span class="tagemp">○ Boş (' + en + ")</span><br>" + fmtG(el) : "") + (wn || en ? "" : "Hepsi doğru! 🎉") + '</p><button class="wide-btn ghost" style="--c:#2B2D42" data-act="pastBooklet">📄 Kitapçığı Aç, Soruları İncele</button></div>'; })() +
      '<div class="card"><h3 class="ct">Soru soru cevapların</h3><div class="rlist">' + rows + "</div></div>" +
      '<button class="wide-btn" style="--c:#EF476F" data-act="pastAgain">🔄 Tekrar Çöz</button>' +
      (S.official ? "" : '<button class="wide-btn ghost" style="--c:#2B2D42" data-act="pastEditKey">🔑 Cevap anahtarını düzenle</button>') +
      '<button class="wide-btn ghost" style="--c:#5B3FD9" data-act="past">📂 Geçmiş Sınavlar</button></main>';
  }
  function vMebBooks() {
    var B = window.MEB_WORKBOOKS || [];
    return header("📚 MEB Çalışma Kitapları", "#06A77D") + '<main class="wrap">' +
      '<div class="info">MEB\'in 4. sınıf <b>çalışma kitapları</b> (ODSGM): konu etkinlikleri ve çoktan seçmeli sorular. Bir ders seç, sonra üniteye gir: <b>📖 Oku</b> ünitenin bütün sayfalarını açar, her ünitenin <b>18–20 soruluk bölümlerinden</b> birini seçince yalnızca o soruların sayfaları gelir ve puanın kitabın kendi cevap anahtarıyla <b>otomatik</b> hesaplanır.<br><small>Kitap ilk açılışta bir kez indirilir (13–117 MB, Wi-Fi önerilir), sonra telefonda kalır.</small></div>' +
      '<div class="list">' + B.map(function (b) {
        var S = subj(b.s) || { color: "#06A77D", emoji: "📘" }, q = 0, np = 0;
        b.units.forEach(function (u) { (u.parts || []).forEach(function (p) { q += p.key.length; np++; }); });
        return '<button class="topic" style="--c:' + S.color + '" data-act="mebBook" data-id="' + b.id + '"><span class="num">' + S.emoji + '</span><span class="tt"><b>' + h(b.t) + "</b><small>" + b.units.length + " " + (b.s === "tr" ? "bölüm" : "ünite") + " · " + np + " test · " + q + ' soru otomatik puanlanır</small></span><span class="go">›</span></button>';
      }).join("") + "</div>" +
      '<p class="muted center">Kitaplar MEB\'e aittir; MEB\'in kendi sunucusundan açılır.</p></main>';
  }
  function vMebBook(c) {
    var b = (window.MEB_WORKBOOKS || []).filter(function (x) { return x.id === c.id; })[0];
    if (!b) return vMebBooks();
    var S = subj(b.s) || { color: "#06A77D", emoji: "📘" };
    return header(S.emoji + " " + h(b.t), S.color) + '<main class="wrap">' +
      '<div class="info">Her ünite <b>18–20 soruluk bölümlere</b> ayrıldı: bir bölümü seç, yalnızca o soruların sayfaları açılır ve puanın kitabın kendi anahtarıyla hesaplanır. <b>📖 Oku</b> ünitenin bütün sayfalarını (etkinlikler dahil) gösterir.</div>' +
      b.units.map(function (u, i) {
        var parts = u.parts || [], nq = 0;
        parts.forEach(function (p) { nq += p.key.length; });
        return '<div class="card unit" style="--c:' + S.color + '"><div class="unit-h"><b>' + h(u.name) + '</b><small class="muted">s.' + u.start + "–" + u.end + "</small></div>" +
          '<div class="pb"><button class="mini" style="--c:' + S.color + ';background:var(--c)" data-act="mebRead" data-id="' + b.id + '" data-i="' + i + '">📖 Oku (bütün ünite)</button>' +
          (u.keyPage ? '<button class="mini ghost" data-act="mebKey" data-id="' + b.id + '" data-i="' + i + '">🔒 Cevap sayfası</button>' : "") + "</div>" +
          (parts.length ? '<div class="parts">' + parts.map(function (p, j) {
            var pid = b.id + "_u" + (i + 1) + "p" + (j + 1), Pst = (st.past || {})[pid], last = Pst && Pst.hist && Pst.hist[0];
            return '<button class="part" style="--c:' + S.color + '" data-act="pastSetup" data-id="' + pid + '"><span class="pn">' + (j + 1) + "</span>" +
              '<span class="tt"><b>' + p.key.length + " soru</b><small>Kitapta " + p.q[0] + "–" + p.q[1] + ". sorular · s." + p.pages[0] + "–" + p.pages[1] + "</small></span>" +
              (last ? '<span class="score">' + last.pct + "</span>" : '<span class="go">📝</span>') + "</button>";
          }).join("") + "</div>" : "") + "</div>";
      }).join("") + '<p class="muted center">Toplam otomatik puanlanan soru: ' + (function () { var t = 0; b.units.forEach(function (u) { (u.parts || []).forEach(function (p) { t += p.key.length; }); }); return t; })() + "</p></main>";
  }
  function vPdfView(c) {
    return header(h(c.title || "Belge"), "#2B2D42") + '<main class="wrap">' +
      (c.range ? '<p class="muted center">Sayfa ' + c.range[0] + "–" + c.range[1] + "</p>" : "") + pagesHtml(c.vid, c.url, c.range) + "</main>";
  }

  // Açılır-kapanır kart başlığı (akordeon)
  var ACC_OPEN = {};
  function accHead(key, icon, title, sub, badges, open) {
    return '<button class="acc-h" data-act="accToggle" data-k="' + h(key) + '" aria-expanded="' + (open ? "true" : "false") + '"><span class="e">' + icon + '</span><span class="tt"><b>' + h(title) + "</b>" + (sub ? "<small>" + h(sub) + "</small>" : "") + (badges || "") + '</span><span class="chev">' + (open ? "▴" : "▾") + "</span></button>";
  }

  // ----- Konu anlatımları kütüphanesi -----
  function kavList() {
    return (window.KAVRAMLAR || []).map(function (k) { var S = subj(k[0]), T = S && topic(k[0], k[1]); return S && T ? { S: S, T: T, n: k[2], a: k[3] || "", d: k[4], ex: k[5] } : null; }).filter(Boolean);
  }
  function trLow(x) { return String(x).toLocaleLowerCase("tr").replace(/â/g, "a").replace(/î/g, "i").replace(/û/g, "u"); }
  function kavCard(K, showSubj) {
    return '<details class="kv" style="--c:' + K.S.color + '"><summary><b>' + h(K.n) + "</b>" + (showSubj ? "<small>" + K.S.emoji + " " + h(K.S.name) + "</small>" : "") + "</summary>" +
      "<p>" + fmt(K.d) + "</p>" + (K.ex ? '<p class="ex"><b>Örnek:</b> ' + fmt(K.ex) + "</p>" : "") +
      '<div class="pb"><button class="mini ghost" data-act="speakText" data-t="' + h(K.n + ". " + K.d + (K.ex ? " Örnek: " + K.ex : "")) + '">🔊 Dinle</button>' +
      (showSubj ? '<button class="mini" style="--c:' + K.S.color + ';background:var(--c)" data-act="topic" data-s="' + K.S.key + '" data-t="' + K.T.key + '">📖 ' + h(K.T.name) + "</button>" : "") + "</div></details>";
  }
  function lessonsBody(c) {
    var q = trLow((c.q || "").trim()), out = "";
    if (q.length >= 2) {
      var ks = kavList().filter(function (K) { return trLow(K.n + " " + K.a).indexOf(q) >= 0; });
      var ls = [];
      SUBJ.forEach(function (S) { S.topics.forEach(function (T) { (T.lesson || []).forEach(function (L, i) { var txt = trLow(plain(L.h + " " + L.x + " " + (L.ex || ""))); if (txt.indexOf(q) >= 0 || trLow(T.name).indexOf(q) >= 0) ls.push({ S: S, T: T, L: L, i: i }); }); }); });
      if (!ks.length && !ls.length) return '<div class="info center">🔎 “' + h(c.q) + '” ile ilgili bir şey bulamadım. Başka bir kelime dene ya da <button class="link" data-act="chat">💬 Puhu\'ya sor</button>.</div>';
      if (ks.length) out += '<h3 class="ct mt">📒 Kavramlar</h3>' + ks.slice(0, 20).map(function (K) { return kavCard(K, true); }).join("");
      if (ls.length) out += '<h3 class="ct mt">📖 Konu anlatımları</h3><div class="list">' + ls.slice(0, 30).map(function (x) {
        return '<button class="topic" style="--c:' + x.S.color + '" data-act="topic" data-s="' + x.S.key + '" data-t="' + x.T.key + '"><span class="num">' + x.S.emoji + '</span><span class="tt"><b>' + x.L.h + "</b><small>" + h(x.T.name) + '</small></span><span class="go">›</span></button>';
      }).join("") + "</div>";
      return out;
    }
    // Dersler kapalı gelir, dokununca konuları açılır; aynı anda yalnızca bir ders açıktır
    return SUBJ.map(function (S) {
      var ts = S.topics.filter(function (T) { return (T.lesson || []).length; }), open = c.open === S.key;
      var rd = ts.filter(function (T) { return topicStatus(S, T).read; }).length;
      return '<div class="card acc ls' + (open ? " open" : "") + '" style="--c:' + S.color + '"><button class="acc-h" data-act="lsOpen" data-k="' + S.key + '" aria-expanded="' + open + '"><span class="e">' + S.emoji + '</span><span class="tt"><b>' + h(S.name) + "</b><small>" + ts.length + " konu" + (rd ? " · 📖 " + rd + " okundu" : "") + '</small></span><span class="chev">' + (open ? "▴" : "▾") + "</span></button>" + (open ? '<div class="acc-body"><div class="list">' + ts.map(function (T) {
        var heads = T.lesson.map(function (L) { return plain(L.h); }).join(" · "), r = st.topics[S.key + "." + T.key];
        return '<button class="topic" style="--c:' + S.color + '" data-act="topic" data-s="' + S.key + '" data-t="' + T.key + '"><span class="num">' + (T.emoji || "📘") + '</span><span class="tt"><b>' + h(T.name) + "</b><small>" + T.lesson.length + " bölüm · " + h(heads.length > 70 ? heads.slice(0, 70) + "…" : heads) + "</small></span>" + (r ? '<span class="nstars">' + starsHtml(starCount(r.best)) + "</span>" : '<span class="go">›</span>') + "</button>";
      }).join("") + "</div></div>" : "") + "</div>";
    }).join("");
  }
  function subjChips(act, sk) {
    return '<div class="chips filt"><button class="chip big ' + (sk === "all" ? "on" : "") + '" style="--c:#5B3FD9" data-act="' + act + '" data-s="all">🌈 Tümü</button>' + SUBJ.map(function (s) { return '<button class="chip big ' + (s.key === sk ? "on" : "") + '" style="--c:' + s.color + '" data-act="' + act + '" data-s="' + s.key + '">' + s.emoji + " " + h(s.name) + "</button>"; }).join("") + "</div>";
  }
  function vLessons(c) {
    var nL = 0; SUBJ.forEach(function (s) { s.topics.forEach(function (t) { nL += (t.lesson || []).length; }); });
    return header("📖 Konu Anlatımları", "#118AB2") + '<main class="wrap">' +
      '<div class="searchbox"><span>🔎</span><input id="lsq" class="inp" placeholder="Konu ya da kavram ara… (ör. kesir, deprem)" value="' + h(c.q || "") + '" autocomplete="off"></div>' +
      '<button class="wide-btn" style="--c:#9B5DE5" data-act="kavram">📒 Kavram Sözlüğü<small>' + kavList().length + " kavram · tanım ve örnekleriyle</small></button>" +
      (window.KAR ? '<button class="wide-btn" style="--c:#C2255C" data-act="karistir">🔀 Bu mu, O mu?<small>' + KAR.n + " ikili · farkı gör, hemen dene</small></button>" : "") +
      '<p class="muted center" style="margin:6px 0 0">' + nL + " bölüm konu anlatımı · her konunun sonunda test ve video</p>" +
      '<div id="lsres">' + lessonsBody(c) + "</div></main>";
  }
  function kavBody(c) {
    var q = trLow((c.q || "").trim()), sk = c.s || "all";
    var ks = kavList().filter(function (K) { return (sk === "all" || K.S.key === sk) && (!q || trLow(K.n + " " + K.a + " " + K.d).indexOf(q) >= 0); })
      .sort(function (a, b) { return a.n.localeCompare(b.n, "tr"); });
    if (!ks.length) return '<div class="info center">🔎 Bulunamadı. Başka bir kelime dene.</div>';
    var last = "", out = "";
    ks.forEach(function (K) { var L = K.n.charAt(0).toLocaleUpperCase("tr"); if (L !== last) { out += '<div class="kv-letter">' + h(L) + "</div>"; last = L; } out += kavCard(K, true); });
    return out;
  }
  function vKavram(c) {
    return header("📒 Kavram Sözlüğü", "#9B5DE5") + '<main class="wrap">' +
      '<div class="searchbox"><span>🔎</span><input id="kvq" class="inp" placeholder="Kavram ara… (ör. medeni hâl, kafiye)" value="' + h(c.q || "") + '" autocomplete="off"></div>' +
      subjChips("kvSubj", c.s || "all") + '<div id="kvres">' + kavBody(c) + "</div></main>";
  }

  function vPast() {
    var P = window.PAST_EXAMS || [];
    return header("Geçmiş Sınavlar", "#2B2D42") + '<main class="wrap">' +
      '<div class="info">📂 Okulların <b>kendi resmî sitelerinde</b> yayımladığı gerçek 5. sınıf giriş sınavı kitapçıkları. <b>📝 Deneme Olarak Çöz</b> ile kitapçık uygulamanın içinde açılır; süre tutulur, cevapları optik kâğıda işaretlersin ve sonunda puanın hesaplanır. (İlk açılışta internet gerekir.)</div>' +
      '<button class="wide-btn" style="--c:#06A77D" data-act="mebBooks">📚 MEB Çalışma Kitapları<small>39 ünite · 2.000+ soru otomatik puanlanır</small></button>' +
      '<h2 class="sec">🏫 Okul Sınavları <small class="muted">(okula dokun, sınavlar açılsın)</small></h2>' +
      P.map(function (sc) {
        var open = !!ACC_OPEN[sc.id], nSolve = 0, nKey = 0, best = null;
        sc.years.forEach(function (y) {
          var id = sc.id + "_" + (y.id || slug(y.y)), S = (st.past || {})[id], last = S && S.hist && S.hist[0];
          if (y.q) nSolve++; if ((window.PAST_KEYS || {})[id]) nKey++; if (last && (best === null || last.pct > best)) best = last.pct;
        });
        var badges = '<span class="acc-b">' + (nSolve ? '<em>📝 ' + nSolve + " deneme</em>" : "") + (nKey ? '<em class="g">✅ ' + nKey + " otomatik puan</em>" : "") + (best !== null ? '<em class="s">🏆 en iyi ' + best + "</em>" : "") + "</span>";
        return '<div class="card past acc' + (open ? " open" : "") + '">' + accHead(sc.id, "🏫", sc.school, sc.city, badges, open) + (open ?
          '<div class="acc-body">' + sc.years.map(function (y) {
            var id = sc.id + "_" + (y.id || slug(y.y)), S = (st.past || {})[id], last = S && S.hist && S.hist[0];
            return '<div class="py"><span>' + h(y.y) + (last ? ' <small class="score">' + last.pct + " puan</small>" : "") + ((window.PAST_KEYS || {})[id] ? ' <small class="autokey">✅ otomatik puan</small>' : "") + (y.q ? "" : ' <small class="muted">(okul soru kitapçığını yayımlamamış)</small>') + '</span><span class="pb">' +
              (y.q ? '<button class="mini solve" data-act="pastSetup" data-id="' + id + '">📝 Deneme Olarak Çöz</button>' : "") +
              (y.q ? '<button class="mini ghost" data-act="open" data-u="' + h(sc.base + y.q) + '">📄 PDF</button>' : "") +
              (y.a ? '<button class="mini ghost" data-act="adminOpen" data-u="' + h(sc.base + y.a) + '">🔒 Cevaplar</button>' : "") + "</span></div>";
          }).join("") +
          '<button class="link" data-act="open" data-u="' + h(sc.page) + '">🌐 Okulun sayfasını aç</button></div>' : "") + "</div>";
      }).join("") +
      '<div class="card past acc' + (ACC_OPEN.res ? " open" : "") + '">' + accHead("res", "🌐", "Ücretsiz Çalışma Kaynakları", "Tarayıcıda açılır, internet gerekir" + (st.pin ? " · veli şifresi istenir" : ""), "", ACC_OPEN.res) + (ACC_OPEN.res ? '<div class="acc-body">' +
      '<div class="py"><span>Özlem Öğretmen · 4. Sınıf materyalleri</span><span class="pb"><button class="mini" data-act="open" data-u="https://www.ozlemcankurt.com.tr/4-sinif">🔗 Siteyi Aç</button></span></div>' +
      (window.MEB_LINKS || []).map(function (L) { return '<div class="py"><span>' + h(L[0]) + '</span><span class="pb"><button class="mini" data-act="open" data-u="' + h(L[1]) + '">🔗 Aç</button></span></div>'; }).join("") + "</div>" : "") + "</div>" +
      '<p class="muted center">Sınav belgeleri ilgili okullara aittir. Başka okulların kitapçıklarını da kendi sitelerinin "Duyurular" bölümünde bulabilirsin.</p></main>';
  }

  // ----- Video dersler -----
  function videoItems() {
    var out = [];
    (window.VIDEOS || []).forEach(function (ch, ci) { ch.items.forEach(function (it, ii) { out.push({ ch: ch, it: it, id: ci + "-" + ii }); }); });
    return out;
  }
  function embedUrl(it) {
    var p = "rel=0&playsinline=1&modestbranding=1&iv_load_policy=3&hl=tr";
    return it.list ? "https://www.youtube-nocookie.com/embed/videoseries?list=" + encodeURIComponent(it.list) + "&" + p
      : "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(it.v) + "?" + p;
  }
  var GENS = { color: "#E63946", emoji: "🎯", name: "Sınav Hazırlık" };
  function vs(k) { return subj(k) || GENS; }
  function vVideos(c) {
    var f = c.f || "all", all = videoItems();
    var subjects = ["gen"].concat(ORDER).filter(function (k) { return all.some(function (x) { return x.it.s === k; }); });
    var list = all.filter(function (x) { return f === "all" || x.it.s === f; });
    var groups = {};
    list.forEach(function (x) { (groups[x.ch.name] = groups[x.ch.name] || { ch: x.ch, xs: [] }).xs.push(x); });
    return header("🎬 Video Dersler", "#E63946") + '<main class="wrap">' +
      '<div class="info">📺 Videolar uygulamanın içinde oynatılır, YouTube uygulamasına geçilmez. İzlemek için internet bağlantısı gerekir. Oynatma listelerinde sonraki videoya geçmek için oynatıcının sağ üstündeki listeye dokun.</div>' +
      '<div class="chips filt"><button class="chip big ' + (f === "all" ? "on" : "") + '" style="--c:#E63946" data-act="vfilter" data-f="all">Tümü</button>' +
      subjects.map(function (k) { var S = vs(k); return '<button class="chip big ' + (f === k ? "on" : "") + '" style="--c:' + S.color + '" data-act="vfilter" data-f="' + k + '">' + S.emoji + " " + S.name + "</button>"; }).join("") + "</div>" +
      (f !== "all" && f !== "gen" && subj(f) ? (function () {
        var S = subj(f), TV = window.TOPIC_VIDEOS || {};
        var rows = S.topics.filter(function (t) { return (TV[t.key] || []).length; }).map(function (t) {
          return '<button class="topic" style="--c:' + S.color + '" data-act="topicVideo" data-s="' + S.key + '" data-t="' + t.key + '"><span class="num">' + (t.emoji || "🎬") + '</span><span class="tt"><b>' + h(t.name) + "</b><small>🎬 " + TV[t.key].length + ' video</small></span><span class="go">›</span></button>';
        }).join("");
        return rows ? '<h2 class="sec">📚 Konu Konu Videolar</h2><div class="list">' + rows + "</div>" : "";
      })() : '<div class="info">💡 Bir ders seçersen <b>konu konu videoları</b> da görürsün. Ayrıca her konunun içinde <b>🎬 Video</b> sekmesi var.</div>') +
      Object.keys(groups).map(function (g) {
        var G = groups[g];
        return '<h2 class="sec">' + h(G.ch.name) + (G.ch.note ? ' <small class="muted">· ' + h(G.ch.note) + "</small>" : "") + '</h2><div class="list">' +
          G.xs.map(function (x) {
            var S = vs(x.it.s);
            return '<button class="topic vid" style="--c:' + S.color + '" data-act="play" data-id="' + x.id + '"><span class="num">▶</span><span class="tt"><b>' + h(x.it.t) + "</b><small>" + S.emoji + " " + S.name + (x.it.list ? " · oynatma listesi" : "") + (isWatched(vidId(x.it)) ? " · ✅ " + (watchInfo(vidId(x.it)).sec >= 1 ? fmtDur(watchInfo(vidId(x.it)).sec) : "izlendi") : "") + '</small></span><span class="go">›</span></button>';
          }).join("") + "</div>";
      }).join("") +
      (list.length ? "" : '<div class="empty">' + owl(100) + "<p>Bu derste henüz video yok.</p></div>") +
      '<p class="muted center">Videolar ilgili YouTube kanallarına aittir ve kanalın kendi oynatıcısıyla gösterilir.</p></main>';
  }
  function vPlayer(c) {
    var x = videoItems().filter(function (y) { return y.id === c.id; })[0];
    if (!x) return vVideos({});
    var S = vs(x.it.s);
    var more = videoItems().filter(function (y) { return y.it.s === x.it.s && y.id !== x.id; }).slice(0, 8);
    var playerHtml = window.__IOS__
      ? '<div class="player ios" style="--c:' + S.color + '"><button class="ios-play" data-act="iosPlay" data-id="' + x.id + '"><span>▶</span><b>Videoyu Oynat</b></button></div>'
      : '<div class="player"><iframe data-vid="' + h(vidId(x.it)) + '" src="' + h(embedUrl(x.it) + ytParams()) + '" title="' + h(x.it.t) + '" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe></div>';
    return header(h(x.it.t), S.color) + playerHtml +
      '<main class="wrap"><div class="card"><h3 class="ct">' + h(x.it.t) + '</h3><p class="muted">' + h(x.ch.name) + " · " + S.emoji + " " + S.name + "</p>" +
      '<div class="wline" data-wid="' + h(vidId(x.it)) + '">' + watchLine(vidId(x.it)) + "</div>" +
      (x.it.s && subj(x.it.s) ? '<button class="wide-btn" style="--c:' + S.color + '" data-act="subject" data-s="' + x.it.s + '">✏️ ' + S.name + " konularına git, test çöz</button>" : "") + "</div>" +
      (more.length ? '<h2 class="sec">Diğer ' + S.name + ' videoları</h2><div class="list">' + more.map(function (y) {
        return '<button class="topic vid" style="--c:' + S.color + '" data-act="play" data-id="' + y.id + '" data-r="1"><span class="num">▶</span><span class="tt"><b>' + h(y.it.t) + "</b><small>" + h(y.ch.name) + '</small></span><span class="go">›</span></button>';
      }).join("") + "</div>" : "") + "</main>";
  }

  // Sesli okuma ayarları: hız ve ses seçimi
  function ttsVoices() {
    try { if (window.Android && Android.voices) return JSON.parse(Android.voices()) || []; } catch (e) { }
    if ("speechSynthesis" in window) return speechSynthesis.getVoices().filter(function (x) { return /^tr/i.test(x.lang); }).map(function (x) { return { n: x.name, l: x.name, on: x.name === st.voice }; });
    return [];
  }
  function voiceCard() {
    var rate = st.rate || 0.95, all = ttsVoices(), seen = {}, vs = [];
    // Google motorunda her konuşmacının internetsiz ve internetli iki kopyası var: tek seçenek göster (internetsiz olanı)
    all.slice().sort(function (a, b) { return (a.net ? 1 : 0) - (b.net ? 1 : 0); }).forEach(function (v) {
      var m = /-x-([a-z]+)-(local|network)$/.exec(v.n || ""), key = m ? m[1] : v.n;
      if (/language$/.test(v.n || "") || seen[key]) { if (seen[key] && v.on) seen[key].on = true; return; }
      seen[key] = { n: v.n, l: m ? "" : v.l, q: v.q, net: v.net, on: v.on || (st.voice && m && st.voice.indexOf("-x-" + m[1] + "-") >= 0) };
      vs.push(seen[key]);
    });
    if (vs.length) vs.unshift({ n: "", l: "Otomatik (en iyi ses)", q: 0, on: !st.voice });
    var rates = [[0.8, "🐢 Yavaş"], [0.95, "🙂 Normal"], [1.1, "🐇 Hızlı"]].map(function (r) { return '<button class="chip big ' + (Math.abs(rate - r[0]) < 0.01 ? "on" : "") + '" style="--c:#5B3FD9" data-act="ttsRate" data-r="' + r[0] + '">' + r[1] + "</button>"; }).join("");
    var list = vs.map(function (v, i) {
      if (!v.n) return '<button class="setrow" data-act="ttsVoice" data-n=""><span>' + (v.on ? "🔘" : "⚪") + " " + h(v.l) + "</span></button>";
      var q = v.q >= 400 ? "çok kaliteli" : v.q >= 300 ? "kaliteli" : "standart";
      return '<button class="setrow" data-act="ttsVoice" data-n="' + h(v.n) + '"><span>' + (v.on ? "🔘" : "⚪") + " Ses " + i + (v.l && v.l !== v.n ? " · " + h(v.l) : "") + ' <small class="muted">(' + q + (v.net ? ", internetle" : "") + ")</small></span></button>";
    }).join("");
    return '<div class="card"><h3 class="ct">🔊 Sesli Okuma</h3><p class="muted" style="margin:0 0 8px">Okuma hızı</p><div class="chips">' + rates + "</div>" +
      (vs.length > 1 ? '<p class="muted" style="margin:12px 0 4px">Ses seçimi (en doğal geleni seç)</p><div class="set">' + list + "</div>" : "") +
      '<button class="wide-btn" style="--c:#5B3FD9;margin-top:12px" data-act="testVoice">▶ Sesi Dene</button>' +
      (window.Android && !window.__IOS__ ? '<p class="muted" style="font-size:.8rem">💡 Daha doğal ses için telefonda <b>Ayarlar › Erişilebilirlik › Metin okuma</b> bölümünden “Google Konuşma Hizmetleri”ni seçip Türkçe ses paketini indirebilirsin.</p>' : "") + "</div>";
  }

  function vSettings() {
    return header("Ayarlar", "#5B3FD9") + '<main class="wrap">' +
      '<div class="card"><label class="lbl" for="nm">Adın</label><div class="row"><input id="nm" class="inp" maxlength="20" value="' + h(st.name) + '"><button class="mini" data-act="saveName2">Kaydet</button></div></div>' +
      '<div class="card set"><button class="setrow" data-act="toggleSound"><span>🔔 Ses efektleri</span><span class="sw ' + (st.sound ? "on" : "") + '"><i></i></span></button>' +
      '<button class="setrow" data-act="toggleBig"><span>🔠 Büyük yazı</span><span class="sw ' + (st.big ? "on" : "") + '"><i></i></span></button>' +
      '<div class="set-theme"><span class="st-l">🎨 Ekran görünümü</span><div class="th-seg">' +
      '<button class="' + (!st.theme ? "on" : "") + '" data-act="setTheme" data-v="">☀️ Aydınlık</button>' +
      '<button class="' + (st.theme === "paper" ? "on" : "") + '" data-act="setTheme" data-v="paper">📜 Kâğıt</button>' +
      '<button class="' + (st.theme === "dark" ? "on" : "") + '" data-act="setTheme" data-v="dark">🌙 Akşam</button>' +
      "</div></div></div>" + (window.HATIR ? HATIR.kart() : "") + voiceCard() +
      '<button class="wide-btn" style="--c:#5B3FD9" data-act="progress">📈 Gelişimim ve Rozetlerim</button>' +
      '<div class="card"><h3 class="ct">📈 İstatistikler</h3><p>Toplam yıldız: <b>' + st.stars + "</b><br>Çözülen soru: <b>" + st.answered + "</b><br>Doğru cevap: <b>" + st.correct + "</b>" + (st.answered ? " (%" + Math.round(st.correct / st.answered * 100) + ")" : "") + "<br>Çözülen deneme: <b>" + st.exams.length + "</b></p></div>" +
      '<div class="card set"><button class="setrow" data-act="changePin"><span>🔒 Yönetici (veli) şifresi</span><span class="muted">' + (st.pin ? "Değiştir ›" : "Oluştur ›") + "</span></button>" +
      (st.pin ? '<button class="setrow" data-act="changePinQ"><span>🔑 Hatırlatma sorusu ve kelimesi</span><span class="muted">' + (st.pinA ? "Değiştir ›" : "Ekle ›") + "</span></button>" : "") +
      (Date.now() < adminUntil ? '<button class="setrow" data-act="adminLock"><span>🔓 Yönetici modu açık</span><span class="muted">Kilitle ›</span></button>' : "") + "</div>" +
      '<p class="muted center">Yönetici şifresi; geçmiş sınavların cevap anahtarlarını, doğru cevapları ve sıfırlama işlemlerini çocuktan korur. Şifreyi unutursan <b>hatırlatma sorusuyla</b>' + (hasOwner() ? " ya da <b>telefonun ekran kilidiyle</b>" : "") + ' yeni şifre belirleyebilirsin; ilerleme silinmez.</p>' +
      bkCard() +
      '<div class="card set"><button class="setrow" data-act="gorus"><span>✉️ Görüş bildir</span><span class="muted">Hata ya da öneri ›</span></button>' +
      (window.Android && Android.openStorePage ? '<button class="setrow" data-act="rate"><span>⭐ Puhu\'yu değerlendir</span><span class="muted">Google Play ›</span></button>' : "") + "</div>" +
      '<button class="link danger" data-act="reset">🗑️ Tüm ilerlemeyi sıfırla (yönetici)</button></main>';
  }

  // ---------- İlerleme yedeği: tek dosyaya kaydet, dosyadan geri yükle ----------
  // Dosyanın yerini kullanıcı telefonun kendi penceresinde seçer; Puhu dosyayı hiçbir yere göndermez.
  var BK_APP = "puhu-yedek", BK_V = 1, bkWait = "", bkAfter = null;
  // Yedeğe girmeyenler: veli şifresiyle ilgili her şey ve yalnızca bu telefona ait ayarlar
  var BK_LOCAL = ["pin", "pinQ", "pinA", "pinH", "pinLim", "rate", "voice", "theme", "lastAct", "bkAt", "rvAt", "rvSince", "rvN", "remOn", "remAt", "gunA"];
  function hasBackup() { return !!(window.Android && Android.saveFile && Android.pickFile); }
  function bkSum(s) { var x = 5381; for (var i = 0; i < s.length; i++) x = ((x << 5) + x + s.charCodeAt(i)) >>> 0; return x.toString(36); }
  function bkCard() {
    if (!hasBackup()) return "";
    return '<div class="card set"><h3 class="ct">💾 İlerleme yedeği</h3>' +
      '<button class="setrow" data-act="bkSave"><span>💾 Yedekle</span><span class="muted">' + (st.bkAt ? "Son: " + dstr(st.bkAt) : "Dosyaya kaydet") + " ›</span></button>" +
      '<button class="setrow" data-act="bkLoad"><span>📂 Yedekten geri yükle</span><span class="muted">Dosya seç ›</span></button>' +
      '<p class="muted bk-n">Telefon değişirse yıldızlar ve sonuçlar kaybolmasın. Dosyada çocuğun yazdığı ad ve sonuçları bulunur, başkasıyla paylaşma. Veli şifresi dosyaya yazılmaz.</p></div>';
  }
  function bkMake() {
    var d = JSON.parse(JSON.stringify(st));
    BK_LOCAL.forEach(function (k) { delete d[k]; });
    return JSON.stringify({ app: BK_APP, v: BK_V, t: Date.now(), sum: bkSum(JSON.stringify(d)), d: d });
  }
  // Soru metinlerinde yalnızca biçim ve çizim etiketleri olabilir; bağlantı, resim adresi ve düğme olamaz
  var BK_TAGS = /^(html|head|body|b|strong|br|i|em|u|s|small|span|sub|sup|p|div|ul|ol|li|table|caption|thead|tbody|tfoot|tr|td|th|svg|g|path|line|rect|circle|ellipse|polygon|polyline|text|tspan|title|desc|defs)$/i;
  function bkHtmlOk(s) {
    if (s.indexOf("<") < 0) return true;
    var all = new DOMParser().parseFromString(s, "text/html").querySelectorAll("*");
    for (var i = 0; i < all.length; i++) {
      if (!BK_TAGS.test(all[i].tagName)) return false;
      for (var j = 0, at = all[i].attributes; j < at.length; j++)
        if (/^(on|data-|id$|src|href|xlink|action|formaction)/i.test(at[j].name) || /url\s*\(|javascript:/i.test(at[j].value)) return false;
    }
    return true;
  }
  function isObj(x) { return !!x && typeof x === "object" && !Array.isArray(x); }
  // Bütün metinlerden etiket ve tırnak işaretlerini ayıklar (soru metinleri ayrıca denetlenir)
  function bkClean(v, dep) {
    if (typeof v === "string") return v.replace(/[<>"]/g, "").slice(0, 500);
    if (typeof v === "number" || typeof v === "boolean" || v === null) return v;
    if (dep > 8 || !v || typeof v !== "object") return null;
    if (Array.isArray(v)) return v.slice(0, 5000).map(function (x) { return bkClean(x, dep + 1); });
    var o = {};
    Object.keys(v).forEach(function (k) { if (k.length <= 200 && !/[<>"]|^__proto__$/.test(k)) o[k] = bkClean(v[k], dep + 1); });
    return o;
  }
  function bkWrong(w) {
    function tx(x) { return x == null || typeof x === "number" || (typeof x === "string" && x.length < 60000 && bkHtmlOk(x)); }
    if (!isObj(w) || w.id == null || w.q == null || !topic(w.s, w.t) || !Array.isArray(w.o) || w.o.length < 2 || w.o.length > 6) return null;
    if (![w.q, w.p, w.e].concat(w.o).every(tx)) return null;
    var r = isObj(w.src) ? bkClean(w.src, 0) : null;
    return { id: bkClean(w.id, 0), q: w.q, p: w.p, o: w.o, e: w.e, s: w.s, t: w.t, d: +w.d || undefined, src: r && typeof r.k === "string" && typeof r.t === "string" ? r : null };
  }
  // Dosyayı okur: { d: kayıt, t: tarih } ya da { err: neden }
  function bkRead(text) {
    var b, bad = "Bu dosya bir Puhu yedeği değil.";
    try { b = JSON.parse(String(text).replace(/^\uFEFF/, "")); } catch (e) { return { err: /puhu-yedek/.test(text) ? "Yedek dosyası bozulmuş ya da yarım kalmış." : bad }; }
    if (!isObj(b) || b.app !== BK_APP || !isObj(b.d)) return { err: bad };
    if (!(b.v <= BK_V)) return { err: "Bu yedek Puhu'nun daha yeni bir sürümüyle alınmış. Önce Puhu'yu güncelle." };
    if (bkSum(JSON.stringify(b.d)) !== b.sum) return { err: "Yedek dosyası bozulmuş ya da değiştirilmiş." };
    var o = defaults(), raw = b.d, k;
    function each(x, ok) { var r = {}; for (var i in x) if (ok(x[i])) r[i] = x[i]; return r; }
    function num(x) { return typeof x === "number" && isFinite(x); }
    var c = bkClean(raw, 0);
    // Bilinen alanlar beklenen türde değilse alınmaz; uygulama eksik alanı kendisi tamamlar
    var OBJ = ["topics", "past", "streak", "days", "study", "watched", "ach", "subj", "tuyR", "lvlBest", "game", "own", "av"], NUM = ["stars", "answered", "correct", "fixed", "tuyB", "tuyS"];
    for (k in c) {
      if (k === "wrong" || BK_LOCAL.indexOf(k) >= 0) continue;
      if (OBJ.indexOf(k) >= 0 ? !isObj(c[k]) : NUM.indexOf(k) >= 0 ? !(num(c[k]) && c[k] >= 0) : false) continue;
      o[k] = c[k];
    }
    o.name = typeof c.name === "string" ? c.name.slice(0, 20) : "";
    if (typeof o.lvl !== "string" && !isObj(o.lvl)) delete o.lvl;
    if (typeof o.streak.count !== "number") o.streak = defaults().streak;
    o.topics = each(o.topics, function (x) { return isObj(x) && num(x.best) && num(x.plays); });
    o.past = each(o.past, function (x) { return isObj(x) && Array.isArray(x.ans) && Array.isArray(x.hist); });
    if (o.days) o.days = each(o.days, function (x) { return isObj(x) && num(x.q) && num(x.c); });
    ["watched", "study", "subj", "lvlBest"].forEach(function (n) { if (o[n]) o[n] = each(o[n], isObj); });
    o.exams = (Array.isArray(c.exams) ? c.exams : []).filter(function (x) { return isObj(x) && num(x.d) && num(x.pct); }).slice(0, 30);
    var W = Array.isArray(raw.wrong) ? raw.wrong : [];
    o.wrong = W.map(bkWrong).filter(Boolean).slice(0, 200);
    o.onboarded = true;
    return { d: migrate(o), t: num(b.t) ? b.t : 0, lost: Math.min(W.length, 200) - o.wrong.length };
  }
  function bkLine(s) { return (s.name ? "<b>" + h(s.name) + "</b> · " : "") + "⭐ " + s.stars + " yıldız · " + s.answered + " soru"; }
  function bkApply(d) {
    var old = st, n = d;
    BK_LOCAL.forEach(function (k) { if (old[k] !== undefined) n[k] = old[k]; else delete n[k]; });
    try {
      st = n; localStorage.setItem(KEY, JSON.stringify(st));
      stack = [{ name: "settings" }]; render(true); stack = [{ name: "home" }]; render(true);
      toast("Yedek geri yüklendi ✅");
    } catch (e) {   // bir şey ters giderse eski kayıt aynen geri gelir
      st = old; save(); stack = [{ name: "home" }]; render(true); toast("Yedek yüklenemedi; ilerlemen olduğu gibi duruyor");
    }
  }
  window.onBackupSaved = function (r) {
    if (bkWait !== "save") return; bkWait = "";
    var after = bkAfter; bkAfter = null;
    if (after) setTimeout(after, 0);
    if (r === "tamam") { st.bkAt = Date.now(); save(); if (cur().name === "settings") render(); toast("Yedek kaydedildi 💾"); }
    else if (r === "hata") toast("Yedek kaydedilemedi. Başka bir klasör seçip tekrar dene");
  };
  window.onBackupPicked = function (r, text) {
    if (bkWait !== "load") return; bkWait = "";
    if (r === "iptal") return;
    var R = r === "tamam" ? bkRead(text) : { err: "Dosya okunamadı." };
    if (R.err) { confirmModal("📂 " + R.err + "<br><small>İlerlemen olduğu gibi duruyor.</small>", "Başka dosya seç", function () { ACT.bkLoad(); }); return; }
    confirmModal("<b>Bu yedek yüklensin mi?</b><br><br>📂 Yedekte" + (R.t ? " (" + dstr(R.t) + ")" : "") + ":<br>" + bkLine(R.d) +
      "<br><br>📱 Şu an bu telefonda:<br>" + bkLine(st) + "<br><br><small>Telefondaki ilerlemenin yerine yedekteki gelir. Veli şifresi değişmez." +
      (R.lost > 0 ? " Yanlışlar listesinden " + R.lost + " soru okunamadı, atlanacak." : "") + "</small>", "Geri yükle", function () { bkApply(R.d); });
  };

  // ---------- Gelişim kaydı, başarı rozetleri ----------
  // Her gün kaç soru çözüldü, kaçı doğru, kaç yıldız kazanıldı, kaç dakika çalışıldı (son 90 gün)
  function dayKey(d) { return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function dayRec() { var t = today(); st.days = st.days || {}; return st.days[t] = st.days[t] || { q: 0, c: 0, s: 0, m: 0 }; }
  // Bir oyun bitti (bugünün planı için)
  function gameDone() { dayRec().g = 1; save(); if (window.GUN) GUN.bak(true); }
  function logAct(s, q, c, stars, min) {
    var d = dayRec();
    d.q += q || 0; d.c += c || 0; d.s += stars || 0;
    var now = Date.now(), gap = now - (st.lastAct || 0);
    if (min) d.m += min; else if (gap > 0 && gap < 180000) d.m += gap / 60000;
    st.lastAct = now;
    if (s && q) { st.subj = st.subj || {}; var b = st.subj[s] = st.subj[s] || { q: 0, c: 0 }; b.q += q; b.c += c || 0; }
    var keys = Object.keys(st.days); if (keys.length > 90) { var lim = new Date(); lim.setDate(lim.getDate() - 90); keys.forEach(function (k) { var p = k.split("-"); if (new Date(+p[0], +p[1] - 1, +p[2]) < lim) delete st.days[k]; }); }
    checkAch(); if (window.GUN) GUN.bak(true);
  }
  function bestDay(f) { var m = 0; for (var k in (st.days || {})) m = Math.max(m, f(st.days[k])); return m; }
  function totalMin() { var m = 0; for (var k in (st.days || {})) m += st.days[k].m || 0; return Math.round(m); }
  function achList() {
    var played = Object.keys(st.topics).length, allT = SUBJ.reduce(function (a, s) { return a + s.topics.length; }, 0);
    var perfect = Object.keys(st.topics).filter(function (k) { return st.topics[k].best >= 100; }).length;
    var best = Math.max(st.streak.best || 0, st.streak.count || 0);
    var pastN = Object.keys(st.past || {}).filter(function (k) { return st.past[k] && st.past[k].hist && st.past[k].hist.length; }).length;
    var A = [
      { id: "ilk", e: "👣", name: "İlk Adım", desc: "İlk sorunu çöz", ok: st.answered >= 1 },
      { id: "q100", e: "💯", name: "Yüz Soru", desc: "100 soru çöz", ok: st.answered >= 100 },
      { id: "q500", e: "🦖", name: "Soru Canavarı", desc: "500 soru çöz", ok: st.answered >= 500 },
      { id: "q1000", e: "🏔️", name: "Bin Soru Zirvesi", desc: "1000 soru çöz", ok: st.answered >= 1000 },
      { id: "gun30", e: "🦸", name: "Günün Kahramanı", desc: "Bir günde 30 soru çöz", ok: bestDay(function (d) { return d.q; }) >= 30 },
      { id: "s3", e: "🔥", name: "Ateş Başladı", desc: "3 gün üst üste çalış", ok: best >= 3 },
      { id: "s7", e: "📅", name: "Haftalık Seri", desc: "7 gün üst üste çalış", ok: best >= 7 },
      { id: "s14", e: "💪", name: "İki Hafta Azim", desc: "14 gün üst üste çalış", ok: best >= 14 },
      { id: "s30", e: "🌙", name: "Ay Boyu Çalışkan", desc: "30 gün üst üste çalış", ok: best >= 30 },
      { id: "dk300", e: "⏱️", name: "5 Saatlik Emek", desc: "Toplam 5 saat çalış", ok: totalMin() >= 300 },
      { id: "kusur", e: "🌟", name: "Kusursuz", desc: "Bir konu testinde hepsini doğru yap", ok: perfect >= 1 },
      { id: "kusur5", e: "💎", name: "Elmas Zihin", desc: "5 konu testinde tam puan al", ok: perfect >= 5 },
      { id: "kasif", e: "🧭", name: "Konu Kâşifi", desc: "10 farklı konunun testini çöz", ok: played >= 10 },
      { id: "harita", e: "🗺️", name: "Hepsini Gezdim", desc: "Bütün konuların testini çöz", ok: played >= allT },
      { id: "den1", e: "📝", name: "İlk Deneme", desc: "Bir deneme sınavını bitir", ok: st.exams.length >= 1 },
      { id: "den5", e: "🏆", name: "Deneme Ustası", desc: "5 deneme sınavını bitir", ok: st.exams.length >= 5 },
      { id: "den80", e: "🥇", name: "Sınav Yıldızı", desc: "Bir denemede %80 ve üstü yap", ok: st.exams.some(function (x) { return x.pct >= 80; }) },
      { id: "gecmis", e: "📂", name: "Gerçek Sınav", desc: "Geçmiş yıllardan bir sınav çöz", ok: pastN >= 1 },
      { id: "hata10", e: "🎯", name: "Hata Avcısı", desc: "Yanlışlarından 10 tanesini düzelt", ok: (st.fixed || 0) >= 10 },
      { id: "kacis", e: "🔐", name: "Kaçış Ustası", desc: "Kaçış Odası'ndan 3 yıldızla kaç", ok: ((st.game || {}).best || {}).kc >= 3 },
      { id: "bilimci", e: "🔬", name: "Genç Bilim İnsanı", desc: "Mini Laboratuvar'da 3 yıldız al", ok: ((st.game || {}).best || {}).ml >= 3 },
      { id: "asci", e: "👩‍🍳", name: "Sağlıklı Aşçı", desc: "Sağlıklı Tabak'ta 3 yıldız al", ok: ((st.game || {}).best || {}).tb >= 3 },
      { id: "makinist", e: "🚂", name: "Cümle Makinisti", desc: "Cümle Treni'nde 3 yıldız al", ok: ((st.game || {}).best || {}).ct >= 3 },
      { id: "terzi", e: "🎨", name: "Baykuş Terzisi", desc: "Tüyle baykuşuna ilk parçayı al", ok: Object.keys(st.own || {}).length >= 1 },
      { id: "koleksiyon", e: "🎒", name: "Koleksiyoncu", desc: "Baykuşun için 10 parça topla", ok: !!(window.AV && AV.ownCount() >= 10) }
    ];
    SUBJ.forEach(function (s) { A.push({ id: "usta_" + s.key, e: s.emoji, name: s.name + " Ustası", desc: s.name + " konularında %70 ilerleme", ok: subjProgress(s) >= 70 }); });
    return A;
  }
  function checkAch() {
    initAch();
    var fresh = achList().filter(function (a) { if (a.ok && !st.ach[a.id]) { st.ach[a.id] = today(); return true; } return false; });
    var b = badge(); if (st.rank && st.rank !== b.name) { var gf = window.AV ? AV.gifts(BADGES.indexOf(b)) : []; fresh.push({ e: b.e, name: b.name + " seviyesi" + (gf.length ? " · 🎁 Baykuşuna yeni parça: " + gf.map(function (g) { return g.e + " " + g.n; }).join(", ") : "") }); } st.rank = b.name;
    if (fresh.length) setTimeout(function () { toast("🏅 Yeni rozet: " + fresh.map(function (a) { return a.e + " " + a.name; }).join(", ")); confetti(); }, 400);
  }

  var progSel = null;
  // İlk açılışta, daha önce hak edilmiş rozetler kutlama yapılmadan işaretlenir
  function initAch() { if (st.ach) return; st.ach = {}; achList().forEach(function (a) { if (a.ok) st.ach[a.id] = today(); }); st.rank = badge().name; save(); }
  function vProgress() {
    initAch();
    var days = [], max = 1, now = new Date();
    for (var i = 13; i >= 0; i--) { var d = new Date(now); d.setDate(now.getDate() - i); var r = (st.days || {})[dayKey(d)] || { q: 0, c: 0, s: 0, m: 0 }; days.push({ d: d, r: r }); max = Math.max(max, r.q); }
    var week = days.slice(7), wq = 0, wc = 0, wm = 0; week.forEach(function (x) { wq += x.r.q; wc += x.r.c; wm += x.r.m || 0; });
    var acc = st.answered ? Math.round(st.correct / st.answered * 100) : 0, best = Math.max(st.streak.best || 0, st.streak.count || 0);
    var GN = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"];
    // Son 14 gün: çözülen soru sayısı (tek seri; dokununca günün ayrıntısı)
    var W = 340, H = 150, pad = 22, bw = (W - 8) / 14, top = max <= 5 ? 5 : Math.ceil(max / 5) * 5;
    var bars = days.map(function (x, i) {
      var hh = x.r.q ? Math.max(4, (H - pad - 18) * x.r.q / top) : 0, xx = 4 + i * bw + 3, yy = H - pad - hh, sel = progSel === i, isT = i === 13;
      return '<g class="pbar" data-act="progDay" data-i="' + i + '">' +
        '<rect x="' + (4 + i * bw) + '" y="0" width="' + bw + '" height="' + H + '" fill="transparent"/>' +
        (hh ? '<path d="M' + xx + "," + (H - pad) + "V" + (yy + 4) + "Q" + xx + "," + yy + " " + (xx + 4) + "," + yy + "H" + (xx + bw - 10) + "Q" + (xx + bw - 6) + "," + yy + " " + (xx + bw - 6) + "," + (yy + 4) + "V" + (H - pad) + 'Z" fill="' + (sel ? "#3B24A8" : "#7B61F0") + '"/>' : "") +
        '<text x="' + (4 + i * bw + bw / 2) + '" y="' + (H - 6) + '" text-anchor="middle" class="ax' + (isT ? " b" : "") + '">' + (i % 2 ? (isT ? "Bugün" : x.d.getDate() + " " + GN[x.d.getDay()]) : "") + "</text></g>";
    }).join("");
    var grid = [0.5, 1].map(function (f) { var y = H - pad - (H - pad - 18) * f; return '<line x1="4" x2="' + (W - 4) + '" y1="' + y + '" y2="' + y + '" class="gl"/><text x="' + (W - 4) + '" y="' + (y - 3) + '" text-anchor="end" class="ax">' + Math.round(top * f) + "</text>"; }).join("");
    var sel = progSel != null ? days[progSel] : days[13], sr = sel.r;
    var selTxt = "<b>" + (progSel == null || progSel === 13 ? "Bugün" : sel.d.getDate() + " " + ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"][sel.d.getMonth()]) + ":</b> " +
      (sr.q ? sr.q + " soru · " + sr.c + " doğru (%" + Math.round(sr.c / sr.q * 100) + ") · ⭐ " + sr.s + " · ⏱️ " + Math.round(sr.m || 0) + " dk" : (sr.s ? "⭐ " + sr.s + " yıldız" : "Bu gün çalışma yok"));
    // Seviye yolu
    var b = badge(), nb = nextBadge(), li = BADGES.indexOf(b);
    var path = BADGES.map(function (x, i) { return '<div class="lv ' + (i < li ? "done" : i === li ? "cur" : "") + '"><span>' + x.e + "</span><small>" + h(x.name) + "</small><em>" + x.min + "⭐</em></div>"; }).join("");
    var prog = nb ? Math.round((st.stars - b.min) / (nb.min - b.min) * 100) : 100;
    // Dersler: konu ilerlemesi ve doğruluk
    var subjRows = SUBJ.map(function (s) {
      var p = subjProgress(s), x = (st.subj || {})[s.key], a = x && x.q ? Math.round(x.c / x.q * 100) : null;
      return '<div class="srow"><span class="sn">' + s.emoji + " " + h(s.name) + '</span><div class="spb"><i style="width:' + p + "%;background:" + s.color + '"></i></div><span class="sv">%' + p + "</span>" +
        '<small class="sa">' + (a == null ? "henüz soru yok" : x.q + " soru · %" + a + " doğru") + "</small></div>";
    }).join("");
    var ach = achList(), got = ach.filter(function (a) { return (st.ach || {})[a.id]; }).length;
    var grid2 = ach.map(function (a) { var on = (st.ach || {})[a.id]; return '<div class="ach ' + (on ? "on" : "") + '"><span>' + a.e + "</span><b>" + h(a.name) + "</b><small>" + (on ? "✔ Kazanıldı" : h(a.desc)) + "</small></div>"; }).join("");
    return header("📈 Gelişimim", "#5B3FD9") + '<main class="wrap prog">' +
      '<button class="wide-btn" style="--c:#2B9348" data-act="track">📋 Çalışma Takibim<small>Okunan konular · çözülen testler · izlenen videolar · denemeler</small></button>' +
      '<div class="tiles"><div class="tile"><b>' + st.answered + "</b><small>çözülen soru</small></div>" +
      '<div class="tile"><b>%' + acc + "</b><small>doğruluk</small></div>" +
      '<div class="tile"><b>🔥 ' + st.streak.count + "</b><small>günlük seri (en iyi " + best + ")</small></div>" +
      '<div class="tile"><b>' + Math.round(wm) + " dk</b><small>bu hafta çalışma</small></div></div>" +
      '<div class="card"><h3 class="ct">📊 Son 14 gün: çözülen soru</h3>' +
      '<svg class="pchart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Son 14 günde çözülen soru sayısı">' + grid + '<line x1="4" x2="' + (W - 4) + '" y1="' + (H - pad) + '" y2="' + (H - pad) + '" class="bl"/>' + bars + "</svg>" +
      '<p class="psel">' + selTxt + "</p>" +
      '<p class="muted">Bu hafta: <b>' + wq + "</b> soru, <b>" + wc + "</b> doğru" + (wq ? " (%" + Math.round(wc / wq * 100) + ")" : "") + ". Bir güne dokunarak ayrıntısını görebilirsin.</p></div>" +
      '<div class="card"><h3 class="ct">🏁 Seviye yolum</h3><div class="lvpath">' + path + "</div>" +
      (nb ? '<div class="lvl"><div class="lvl-bar"><i style="width:' + prog + '%"></i></div><small>' + nb.e + " " + h(nb.name) + " seviyesine " + (nb.min - st.stars) + " yıldız kaldı</small></div>" : "<p>En yüksek seviyedesin! 🎉</p>") + "</div>" +
      '<div class="card"><h3 class="ct">📚 Derslerim</h3><p class="muted">Çubuk: konu testlerindeki ilerleme · Alt satır: çözdüğün sorulardaki doğruluk</p>' + subjRows + "</div>" +
      '<div class="card"><h3 class="ct">🏅 Rozetlerim (' + got + "/" + ach.length + ')</h3><div class="achs">' + grid2 + "</div></div></main>";
  }

  function vAbout() {
    var total = 0; SUBJ.forEach(function (s) { s.topics.forEach(function (t) { total += t.qs.length; }); });
    return header("Hakkında", "#5B3FD9") + '<main class="wrap"><div class="card center">' + owl(110, "bounce") +
      "<h2>Puhu</h2><p class=\"muted\">5. Sınıfa Hazırlık</p><p>Adını büyük bir baykuş türü olan <b>puhu kuşundan</b> alır. 4. sınıf öğrencileri için konu anlatımı, test ve deneme uygulaması. Proje ortaokulları (imam hatip proje okulları dahil) ve özel okul bursluluk sınavlarına hazırlık amacıyla hazırlanmıştır.</p></div>" +
      '<div class="card"><h3 class="ct">📦 İçerik</h3><p>• ' + SUBJ.length + " ders, " + SUBJ.reduce(function (a, s) { return a + s.topics.length; }, 0) + " konu<br>• " + total + " özgün soru + sınırsız matematik işlem sorusu<br>• 4 farklı deneme sınavı formatı ve ders denemeleri<br>• Geçmiş yılların resmî sınav kitapçıklarına bağlantılar</p></div>" +
      '<div class="card"><h3 class="ct">ℹ️ Önemli not</h3><p>Uygulamadaki sorular MEB 4. sınıf öğretim programına uygun olarak, proje okulu ve bursluluk sınavlarının tarzında <b>özgün olarak yazılmıştır</b>. Okulların gerçek sınav soruları kopyalanmamıştır. Gerçek sınavlar için "Geçmiş Sınavlar" bölümünden okulların kendi yayımladığı kitapçıklara ulaşabilirsin. Sınav tarihi, kapsamı ve soru dağılımı her yıl değişebilir; güncel bilgi için okulun duyurularını takip et.</p></div>' +
      '<div class="card"><h3 class="ct">👨‍👩‍👧 Aileler için ipuçları</h3><p>• Her gün 20–30 dakika düzenli çalışma, haftada bir uzun çalışmadan daha etkilidir.<br>• Önce konu anlatımını okuyun, sonra testi çözün.<br>• Haftada bir deneme çözüp "Yanlışlarım" bölümünü birlikte tekrar edin.<br>• Sınava 1 ay kala geçmiş yılların kitapçıklarını süre tutarak çözün.</p></div>' +
      '<div class="card"><h3 class="ct">🔒 Gizlilik</h3><p>Puhu hiçbir kişisel veri toplamaz; reklam, üyelik ve izleme yoktur. Bilgilerin yalnızca bu cihazda saklanır.</p></div>' +
      '<div class="card set"><button class="setrow" data-act="gorus"><span>✉️ Görüş bildir</span><span class="muted">Hata ya da öneri ›</span></button></div>' +
      '<div class="card"><h3 class="ct">🎙️ Sesler</h3><p>"Puhu Anlatıyor" bölümündeki Puhu (Aydın) ve Elif sesleri <b>yapay zekâ ile</b> üretilmiştir; internetsiz çalışır.</p></div>' +
      '<p class="muted center" style="font-size:.8rem">© 2026 Ramazan Demir · Tüm hakları saklıdır.<br>Uygulamanın içeriği ve kodu izinsiz kopyalanamaz, çoğaltılamaz ve dağıtılamaz.<br>Puhu, Millî Eğitim Bakanlığı veya adı geçen okullarla resmî bağlantısı olmayan bağımsız bir eğitim uygulamasıdır.</p></main>';
  }

  // ---------- Modal / Toast / Konfeti ----------
  var modalOpen = false, modalCb = null;
  function confirmModal(text, okLabel, cb, cancelLabel) {
    modalCb = cb; modalOpen = true;
    document.getElementById("modal-root").innerHTML = '<div class="modal-bg" data-act="modalBg"><div class="modal">' + owl(70) + "<p>" + text + '</p><div class="mbtns"><button class="nav-btn" data-act="modalNo">' + (cancelLabel || "Vazgeç") + '</button><button class="nav-btn primary" style="--c:#EF476F" data-act="modalOk">' + okLabel + "</button></div></div></div>";
  }
  // Silme uyarısı: silme düğmesi birkaç saniye kilitli kalır; önceki pencereden kalan ikinci dokunuş veriyi silemez
  function dangerModal(title, text, okLabel, cb, extra) {
    modalCb = cb; modalOpen = true;
    document.getElementById("modal-root").innerHTML = '<div class="modal-bg"><div class="modal danger-m"><div class="dm-i">⚠️</div><h2>' + title + "</h2><p>" + text + "</p>" + (extra || "") +
      '<div class="mbtns"><button class="nav-btn" data-act="modalNo">Vazgeç</button><button class="nav-btn primary" id="dm-ok" style="--c:#D62839" data-act="modalOk" disabled></button></div></div></div>';
    var b = document.getElementById("dm-ok"), n = 3;
    (function tick() {
      if (!document.contains(b)) return;
      b.disabled = n > 0; b.textContent = okLabel + (n > 0 ? " (" + n + ")" : "");
      if (n-- > 0) setTimeout(tick, 1000);
    })();
  }
  function resetModal() {
    var W = st.wrong.length, E = st.exams.length;
    dangerModal("Bütün ilerleme silinsin mi?",
      "Silinecekler:<br><b>⭐ " + st.stars + " yıldız · " + st.answered + " çözülmüş soru" + (E ? " · " + E + " deneme" : "") + (W ? " · yanlışlardaki " + W + " soru" : "") +
      "</b><br>Rozetler, baykuş parçaları ve geçmiş sınav cevapları da silinir.<br><br><b>Bu işlem geri alınamaz.</b><br><small>Ad, veli şifresi ve cevap anahtarları kalır.</small>",
      "Evet, sil", resetDo,
      hasBackup() ? '<button class="wide-btn" style="--c:#5B3FD9" data-act="bkFirst">💾 Önce yedek al</button>' : "");
  }
  function resetDo() {
    var nm = st.name, pin = st.pin, pq = st.pinQ, pa = st.pinA, ph = st.pinH, bk = st.bkAt, rv = { rvAt: st.rvAt, rvN: st.rvN }, rem = [st.remOn, st.remAt], keys = {};
    Object.keys(st.past || {}).forEach(function (k) { if (st.past[k].key) keys[k] = { n: st.past[k].n, k: st.past[k].k, min: st.past[k].min, key: st.past[k].key, ans: [], rem: null, hist: [] }; });
    st = defaults();
    st.name = nm; st.pin = pin; st.pinQ = pq; st.pinA = pa; st.pinH = ph; if (bk) st.bkAt = bk; if (rv.rvAt) { st.rvAt = rv.rvAt; st.rvN = rv.rvN; } st.past = keys; st.onboarded = true; if (rem[0]) { st.remOn = rem[0]; st.remAt = rem[1]; }
    save(); stack = [{ name: "home" }]; render(true); toast("İlerleme sıfırlandı");
  }
  function closeModal() { modalOpen = false; modalCb = null; document.getElementById("modal-root").innerHTML = ""; }
  var toastT = null;
  function toast(msg) {
    var el = document.getElementById("toast");
    if (!el) { el = document.createElement("div"); el.id = "toast"; document.body.appendChild(el); }
    el.textContent = msg; el.className = "show";
    clearTimeout(toastT); toastT = setTimeout(function () { el.className = ""; }, 2400);
  }
  function confetti() {
    var box = document.createElement("div"); box.className = "confetti";
    var cols = ["#EF476F", "#FFD166", "#06D6A0", "#118AB2", "#8338EC", "#FB5607"];
    for (var i = 0; i < 80; i++) {
      var p = document.createElement("i");
      p.style.left = Math.random() * 100 + "%"; p.style.background = cols[i % cols.length];
      p.style.animationDelay = Math.random() * 0.7 + "s"; p.style.animationDuration = 2 + Math.random() * 1.6 + "s";
      p.style.width = 6 + Math.random() * 8 + "px"; p.style.height = 10 + Math.random() * 10 + "px";
      box.appendChild(p);
    }
    document.body.appendChild(box); setTimeout(function () { box.remove(); }, 4500);
  }
  // Yandex Disk'in API adresi tarayıcıda anlamsız: okulun paylaşım klasörünü aç
  function webUrl(u) {
    var sc = (window.PAST_EXAMS || []).filter(function (x) { return x.web && String(u).indexOf(x.base) === 0; })[0];
    return sc ? sc.web : u;
  }
  function openUrl(u) {
    u = webUrl(u);
    try { if (window.Android && Android.openUrl) { Android.openUrl(u); return; } } catch (e) { }
    window.open(u, "_blank", "noopener");
  }

  // ---------- Eylemler ----------
  var ACT = {
    back: function () { back(); },
    home: function () { stack = [{ name: "home" }]; render(true); },
    subject: function (d) { go({ name: "subject", s: d.s }); },
    topic: function (d) { go({ name: "topic", s: d.s, t: d.t, tab: "ders" }); },
    oneri: function (d) { go({ name: "topic", s: d.s, t: d.t, tab: d.tab }); },
    tab: function (d) {
      var c = cur();
      if (d.read && markStudy(c.s, c.t, "r")) toast("📖 Konu anlatımı okundu olarak işaretlendi");
      c.tab = d.tab; stopSpeak(); render(true);
    },
    exPick: function (d, el) {
      var q = el.closest(".exq"); if (!q || q.classList.contains("done")) return;
      var a = q.getAttribute("data-a"), ok = d.k === a;
      q.classList.add("done"); el.classList.add(ok ? "ok" : "bad");
      var r = q.querySelector('.exo[data-k="' + a + '"]'); if (r) r.classList.add("ok");
      var hh = q.querySelector(".exq-h"); if (hh) hh.textContent = ok ? "🎉 Harika, doğru bildin!" : "😊 Olsun! Doğru şık yeşil olan; nedenini oku:";
      (ok ? sfx.ok : sfx.bad)();
    },
    lgo: function () {
      var x = $app.querySelector(".journey .lcard"), hd = $app.querySelector(".top");
      if (x) window.scrollTo({ top: x.getBoundingClientRect().top + window.scrollY - (hd ? hd.offsetHeight : 0) - 18, behavior: "smooth" });
    },
    lhAns: function (d, el) { var b = el.closest(".lh-ans"); if (b) b.classList.add("open"); sfx.ok(); },
    markRead: function () {
      var c = cur(), k = c.s + "." + c.t; st.study = st.study || {};
      var r = st.study[k] = st.study[k] || {};
      if (r.r) { delete r.r; toast("İşaret kaldırıldı"); } else { r.r = Date.now(); readBonus(k); toast("📖 Aferin! Konu anlatımı okundu"); sfx.ok && sfx.ok(); }
      save(); render();
    },

    exams: function () { go({ name: "exams" }); },
    wrong: function () { go({ name: "wrong" }); },
    past: function () { go({ name: "past" }); },
    pastSetup: function (d) { go({ name: "pastSetup", pid: d.id }); },
    pdfRetry: function (d) { delete pdfStatus[d.id]; render(); },
    pastStep: function (d) {
      var S = pastState(cur().pid), f = d.f, v = (S[f] || (f === "n" ? 60 : 120)) + (+d.d);
      v = f === "n" ? Math.max(5, Math.min(150, v)) : Math.max(10, Math.min(240, v));
      S[f] = v; save(); var el = document.getElementById("ps-" + f); if (el) el.textContent = v;
    },
    pastK: function (d) { pastState(cur().pid).k = +d.k; save(); render(); },
    pastKit: function (d) { var id = cur().pid, S = pastState(id); S.kit = d.kit; applyOfficial(id); save(); render(); toast(d.kit + " kitapçığı seçildi"); },
    pastStart: function () {
      var id = cur().pid, S = pastState(id);
      applyOfficial(id);
      S.n = S.n || 60; S.min = S.min || 120; S.k = S.k || 4; S.pending = false;
      S.ans = []; for (var i = 0; i < S.n; i++) S.ans.push(null);
      S.rem = S.min * 60; save(); if (window.PZ) PZ.temizle(id); // yeni deneme temiz kitapçıkla başlar
      go({ name: "pastExam", pid: id }, true); startPastTimer(id);
    },
    pastResume: function () { var id = cur().pid; go({ name: "pastExam", pid: id }, true); startPastTimer(id); },
    // Ekranda en çok görünen sayfayı tam ekran açar
    pastCoz: function () {
      var L = [].slice.call(document.querySelectorAll(".pages img.pg")), en = null, m = -1;
      L.forEach(function (g) { var r = g.getBoundingClientRect(), v = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0); if (v > m) { m = v; en = g; } });
      if (en && window.PZ) PZ.open(en);
    },
    sheetToggle: function () { var c = cur(); c.sheet = !c.sheet; var sh = document.getElementById("sheet"); if (sh) sh.classList.toggle("open", c.sheet); },
    pbub: function (d, el) {
      var S = pastState(cur().pid), i = +d.i, j = +d.j;
      S.ans[i] = S.ans[i] === j ? null : j; sfx.tap(); save();
      // Cevap kâğıdı hem sayfada hem tam ekranda bulunabilir
      document.querySelectorAll('[data-act="pbub"][data-i="' + i + '"]').forEach(function (b) { b.classList.toggle("on", S.ans[i] === +b.getAttribute("data-j")); });
      var n = answeredCount(S.ans, S.n) + "/" + S.n;
      document.querySelectorAll("#sh-c,#bb-c,.ps-c").forEach(function (e) { e.textContent = n; });
    },
    kbub: function (d) {
      var S = pastState(cur().pid), i = +d.i, j = +d.j;
      S.key[i] = S.key[i] === j ? null : j; save();
      var row = document.getElementById("kbub-r" + i);
      if (row) row.querySelectorAll(".bub").forEach(function (b, k) { b.classList.toggle("on", S.key[i] === k); });
      var e = document.getElementById("key-c"); if (e) e.textContent = answeredCount(S.key, S.n) + "/" + S.n;
    },
    pastFinishAsk: function () {
      var id = cur().pid, S = pastState(id), empty = S.n - answeredCount(S.ans, S.n);
      confirmModal((empty ? "<b>" + empty + " soru boş.</b> " + (S.neg ? "Bu sınavda " + S.neg + " yanlış 1 doğruyu götürür; hiç fikrin yoksa boş bırakabilirsin." : "Yanlışlar doğruyu götürmediği için boş bırakmamak daha iyi!") + "<br><br>" : "Tüm soruları işaretledin! 👏<br><br>") + "Bitirince cevapların değerlendirilecek. Sınavı bitirelim mi?", "Bitir ✓", function () { pastFinish(id); }, "Geri dön");
    },
    keySave: function () {
      var id = cur().pid, S = pastState(id);
      if (!answeredCount(S.key, S.n)) { toast("Önce cevap anahtarını işaretle"); return; }
      if (!S.pending && !S.last) { save(); toast("Anahtar kaydedildi ✔"); back(); return; }
      var fresh = S.pending;
      pastGrade(id); stack.pop(); if (cur() && cur().name === "pastResult") stack.pop();
      go({ name: "pastResult", pid: id, reveal: true });
      if (fresh && S.last.pct >= 70) { confetti(); sfx.win(); }
    },
    viewKey: function () { var P = pastById(cur().pid); requireAdmin(function () { go({ name: "pdfView", vid: P.id + "_key", url: P.a, title: "Cevap Anahtarı" }); }); },
    pastShowResult: function () { go({ name: "pastResult", pid: cur().pid }); },
    pastBooklet: function () { var P = pastById(cur().pid); go({ name: "pdfView", vid: P.pdfId || P.id, url: P.q, range: P.pages, title: P.y.y + (P.pages ? " · Sorular" : " Kitapçığı") }); },
    pastAgain: function () { go({ name: "pastSetup", pid: cur().pid }, true); },
    pastEditKey: function () {
      var id = cur().pid;
      requireAdmin(function () {
        var S = pastState(id); S.key = S.key || [];
        if (!S.n) S.n = 60;
        if (cur().name === "pastWait") go({ name: "pastKey", pid: id, after: 1 }, true); else go({ name: "pastKey", pid: id });
      });
    },
    revealKey: function () { requireAdmin(function () { cur().reveal = true; render(); }); },
    adminOpen: function (d) { requireAdmin(function () { openUrl(d.u); }); },
    pinOk: function () {
      var inp = document.getElementById("pin"), v = (inp && inp.value || "").trim(), err = document.getElementById("pin-err");
      if (pinStage === "check" && limLeft("p")) { limWatch("p"); return; }
      if (!/^\d{4,8}$/.test(v)) { err.textContent = "4–8 rakam gir"; return; }
      if (pinStage === "new") { pinFirst = v; pinHintTmp = ""; pinStage = "repeat"; pinModal("Şifreyi tekrar gir", "Unutmayacağın bir şifre seç."); return; }
      if (pinStage === "repeat") {
        var ht = hintVal();
        if (ht && hintHasPin(ht, pinHash(pinFirst))) { err.textContent = "Hatırlatma kelimesinde şifrenin kendisi olmasın"; return; }
        if (v !== pinFirst) { pinStage = "new"; pinModal("Şifreler aynı değil", "Yeni şifreyi tekrar oluştur."); return; }
        st.pin = pinHash(v); st.pinH = ht; limClear(); toast("Yönetici şifresi kaydedildi 🔒");
        adminUntil = Date.now() + 10 * 60 * 1000;
        pinQModal(true); return; // şifreden hemen sonra hatırlatma sorusu
      } else if (pinHash(v) !== st.pin) {
        var hak = limWrong("p"); inp.value = ""; sfx.bad();
        if (hak) err.textContent = "Şifre yanlış · " + hak + " hakkın kaldı"; else limWatch("p");
        showHint();
        return;
      }
      limClear();
      adminUntil = Date.now() + 10 * 60 * 1000;
      var cb = pinCb; pinCb = null; closeModal(); if (cb) cb();
    },
    pinQPick: function (d) {
      pinQSel = +d.j;
      var bs = document.querySelectorAll(".qpick .qp");
      for (var i = 0; i < bs.length; i++) bs[i].classList.toggle("on", i === pinQSel);
      var inp = document.getElementById("pinq"); if (inp) inp.focus();
    },
    pinQSave: function () {
      var inp = document.getElementById("pinq"), v = (inp && inp.value || "").trim(), err = document.getElementById("pin-err");
      var hasH = !!document.getElementById("pinhint"), ht = hintVal(), bad = "";
      var sameQ = st.pinA && pinQSel === st.pinQ;   // soru değişmediyse cevap boş bırakılabilir
      if (v ? normAns(v).length < 2 : !(sameQ || (ht && !st.pinA))) bad = "Cevabı yaz (en az 2 harf)";
      else if (ht && hintHasPin(ht, st.pin)) bad = "Hatırlatma kelimesinde şifrenin kendisi olmasın";
      if (bad) { if (err) err.textContent = bad; return; }
      if (v) { st.pinQ = pinQSel; st.pinA = ansHash(v); }
      if (hasH) st.pinH = ht;
      save();
      var cb = pinCb; pinCb = null; closeModal(); toast("Hatırlatma kaydedildi 🔑"); if (cb) cb(); else render();
    },
    pinQSkip: function () { var cb = pinCb; pinCb = null; closeModal(); if (cb) cb(); else render(); },
    pinForgot: function () { if (st.pinA) pinRecoverModal(); else pinNoQModal(); },
    pinOwner: function () {
      if (!canOwner()) {
        var e0 = document.getElementById("pin-err");
        if (e0) e0.textContent = "Bu telefonda ekran kilidi yok. Telefonun ayarlarından PIN, desen ya da parmak izi ekle, sonra buraya dönüp yeniden dokun.";
        return;
      }
      ownerWait = true; try { Android.checkOwner(); } catch (e) { window.onOwnerCheck(false); } },
    pinRecoverOk: function () {
      var inp = document.getElementById("pinr"), v = (inp && inp.value || "").trim(), err = document.getElementById("pin-err");
      if (limLeft("q")) { limWatch("q"); return; }
      if (normAns(v).length < 2) { if (err) err.textContent = "Cevabı yaz (en az 2 harf)"; return; }
      if (ansHash(v) !== st.pinA) {
        var hak = limWrong("q"); sfx.bad();
        if (hak) { if (err) err.textContent = "Cevap doğru değil · " + hak + " hakkın kaldı"; } else limWatch("q");
        showOwner();
        if (inp) inp.value = "";
        return;
      }
      limClear();
      adminUntil = 0; // yeni şifre kaydedilene kadar eskisi geçerli kalır
      pinRenew("Hatırlatma sorusunu doğru bildin");
    },
    changePin: function () {
      var go2 = function () { adminUntil = 0; pinCb = function () { render(); }; pinStage = "new"; pinModal("Yeni yönetici şifresi", "En az 4 rakam."); };
      go2.renew = true;   // şifre zaten sıfırlandıysa yenisi ikinci kez sorulmaz
      if (st.pin) requireAdmin(go2); else go2();
    },
    changePinQ: function () { requireAdmin(function () { pinCb = function () { render(); }; pinQModal(false); }); },
    adminLock: function () { adminUntil = 0; toast("Yönetici modu kapatıldı 🔒"); render(); },
    videos: function () { go({ name: "videos", f: "all" }); },
    vfilter: function (d) { cur().f = d.f; render(); },
    play: function (d) {
      go({ name: "player", id: d.id }, !!d.r);
      if (window.__IOS__) ACT.iosPlay(d);
    },
    topicVideo: function (d) { go({ name: "topic", s: d.s, t: d.t, tab: "video" }); },
    tvSel: function (d) {
      var c = cur(); c.vi = +d.i; render();
      var p = document.querySelector(".player"); if (p && p.scrollIntoView) p.scrollIntoView({ behavior: "smooth", block: "start" });
      if (window.__IOS__) ACT.tvPlay(d);
    },
    tvPlay: function (d) {
      var c = cur(), t = topic(c.s, c.t), v = ((window.TOPIC_VIDEOS || {})[t.key] || [])[+d.i];
      if (v) { watchStart(vidId(v)); var wl = document.querySelector('[data-wid="' + vidId(v) + '"]'); if (wl) wl.innerHTML = watchLine(vidId(v)); }
      if (v && window.Android && Android.playVideo) Android.playVideo("https://www.youtube-nocookie.com/embed/" + encodeURIComponent(v.v) + "?rel=0&playsinline=1&modestbranding=1&iv_load_policy=3&hl=tr", v.t);
    },
    iosPlay: function (d) {
      var x = videoItems().filter(function (y) { return y.id === d.id; })[0];
      if (x) { watchStart(vidId(x.it)); var wl = document.querySelector('[data-wid="' + vidId(x.it) + '"]'); if (wl) wl.innerHTML = watchLine(vidId(x.it)); }
      if (x && window.Android && Android.playVideo) Android.playVideo(embedUrl(x.it), x.it.t);
    },
    settings: function () { go({ name: "settings" }); },
    progress: function () { progSel = null; go({ name: "progress" }); },
    progDay: function (d) { progSel = +d.i; render(); },
    about: function () { go({ name: "about" }); },
    // Ebeveyn kapısı: uygulamadan çıkıp tarayıcı açan bağlantılar için önce bir büyüğün onayı
    open: function (d) {
      if (st.pin) { requireAdmin(function () { openUrl(d.u); }, "🌐 Bu bağlantı uygulamadan çıkıp internet tarayıcısını açar. Çocuğun internette tek başına kalmaması için veli şifresi istenir."); return; }
      confirmModal("🌐 Bu bağlantı uygulamadan çıkıp internet tarayıcısını açacak. Bir büyüğünle birlikte açmalısın. Devam edilsin mi?", "Aç", function () { openUrl(d.u); }, "Vazgeç");
    },
    speakLesson: function (d) {
      var c = cur(), L = topic(c.s, c.t).lesson[+d.i];
      readAloud(L.h + ". " + L.x + (L.ex ? ". Örnek: " + L.ex : "") + (L.tip ? ". " + L.tip : ""));
    },
    speakQ: function () {
      var c = quiz.qs[quiz.i];
      // Soru, kısa bir durak, sonra şıklar "A şıkkı, …" diye ayrı ayrı okunur
      readAloud((c.raw.p ? c.raw.p + ". " : "") + c.raw.q + ". Şıklar: " + c.opts.map(function (o, j) { return "ABCD"[j] + " şıkkı, " + plain(o.x).replace(/[.!?]+$/, ""); }).join(". ") + ".");
    },
    startTopic: function () {
      var c = cur(), S = subj(c.s), T = topic(c.s, c.t), L = topicLevel(c, c.s + "." + c.t);
      if (L && levelCount(T, L) === "0") L = 0;
      startQuiz({ mode: "practice", title: T.name + (L ? " · " + ZORLUK.LABELS[L] : ""), color: S.color, s: c.s, t: c.t, lvl: L, build: topicBuild(c.s, c.t, L) });
    },
    lvlPick: function (d) {
      var c = cur(), L = +d.l; c.lvl = L;
      st.lvl = st.lvl || {}; st.lvl[c.s + "." + c.t] = L; save(); render();
    },
    lvlUp: function (d) {
      var Q = quiz, L = +d.l, S = subj(Q.s), T = topic(Q.s, Q.t);
      st.lvl = st.lvl || {}; st.lvl[Q.s + "." + Q.t] = L; save();
      startQuiz({ mode: "practice", title: T.name + " · " + ZORLUK.LABELS[L], color: S.color, s: Q.s, t: Q.t, lvl: L, replace: true, build: topicBuild(Q.s, Q.t, L) });
    },
    mixQuiz: function (d) {
      var S = subj(d.s);
      startQuiz({ mode: "mix", title: S.name + " · Karışık", color: S.color, build: function () {
        var p = shuffle(subjPool(d.s)).slice(0, 10);
        if (d.s === "mat") { p = p.slice(0, 8); while (p.length < 10) p.push(GEN.make(rnd(GEN.kinds), "mat", "m10")); shuffle(p); }
        return p;
      } });
    },
    subjExam: function (d) {
      var S = subj(d.s);
      startQuiz({ mode: "exam", title: S.name + " Denemesi", color: S.color, min: 20, build: function () { return pickFromSubject(d.s, 15); } });
    },
    startExam: function (d) {
      var X = EXAMS.filter(function (x) { return x.key === d.k; })[0];
      confirmModal("<b>" + X.name + "</b><br>" + X.desc + "<br><small>" + X.note + "</small><br><br>Süre başlayınca durdurulamaz. Hazır mısın?", "Başla! 🚀", function () {
        closeModal();
        startQuiz({ mode: "exam", title: X.name, color: "#EF476F", min: X.min, build: function () {
          var out = []; ORDER.forEach(function (k) { if (X.dist[k]) out = out.concat(pickFromSubject(k, X.dist[k])); }); return out;
        } });
      }, "Daha sonra");
    },
    wrongQuiz: function (d) {
      startQuiz({ mode: "wrong", title: "Yanlışlarım", color: "#118AB2", build: function () {
        var list = st.wrong.filter(function (w) { return (!d.s || w.s === d.s) && (!d.src || (w.src ? w.src.k : "eski") === d.src); });
        return shuffle(list.slice()).slice(0, 10);
      } });
    },
    wrongView: function (d) { cur().view = d.v; render(); },
    mebBooks: function () { go({ name: "mebBooks" }); },
    mebBook: function (d) { go({ name: "mebBook", id: d.id }); },
    mebRead: function (d) {
      var b = (window.MEB_WORKBOOKS || []).filter(function (x) { return x.id === d.id; })[0], u = b && b.units[+d.i];
      if (u) go({ name: "pdfView", vid: b.id, url: b.url, range: [u.start, (u.keyPage || u.end + 1) - 1], title: b.t.split(" (")[0] + " · " + u.name });
    },
    mebKey: function (d) {
      var b = (window.MEB_WORKBOOKS || []).filter(function (x) { return x.id === d.id; })[0], u = b && b.units[+d.i];
      if (u) requireAdmin(function () { go({ name: "pdfView", vid: b.id, url: b.url, range: [u.keyPage, u.end], title: u.name + " · Cevap Anahtarı" }); });
    },
    pastOpenResult: function (d) { go({ name: "pastResult", pid: d.id }); },
    clearWrong: function () { requireAdmin(function () { dangerModal("Yanlışlar silinsin mi?", "Listedeki <b>" + st.wrong.length + " soru</b> silinecek. Bu işlem geri alınamaz.", "Evet, sil", function () { st.wrong = []; save(); render(); }); }); },
    pick: function (d) {
      var Q = quiz; if (Q.ans[Q.i] !== null) return;
      var j = +d.j, c = Q.qs[Q.i], ok = c.opts[j].c;
      Q.ans[Q.i] = j; Q.msg[Q.i] = ok ? rnd(PRAISE) : rnd(ENCOURAGE);
      st.answered++; touchStreak();
      if (ok) { st.correct++; st.stars++; sfx.ok(); if (Q.mode === "wrong") { removeWrong(c.raw); st.fixed = (st.fixed || 0) + 1; } }
      else { sfx.bad(); if (Q.mode !== "wrong") addWrong(c.raw, quizSrc(Q)); }
      logAct(c.raw.s, 1, ok ? 1 : 0, ok ? 1 : 0);
      save(); render();
      var sel = document.querySelector(".q2 .opt.bad, .q2 .opt.ok"); if (sel && sel.scrollIntoView) sel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    },
    next: function () { stopSpeak(); if (quiz.i < quiz.qs.length - 1) { quiz.i++; render(true); } else finishQuiz(); },
    epick: function (d) { var j = +d.j; quiz.ans[quiz.i] = quiz.ans[quiz.i] === j ? null : j; sfx.tap(); render(); },
    // Cevabı siler ve sonraki soruya geçer. Çift dokunma bir sonraki sorunun cevabını silmesin diye kısa bir bekleme var.
    eclear: function () {
      var t = Date.now(); if (t - (quiz.blankAt || 0) < 500) return; quiz.blankAt = t;
      var no = quiz.i + 1; quiz.ans[quiz.i] = null; stopSpeak(); sfx.tap();
      if (no < quiz.qs.length) { quiz.i++; render(true); } else render();
      toast(no + ". soru boş bırakıldı");
    },
    eflag: function () { quiz.flag[quiz.i] = !quiz.flag[quiz.i]; sfx.tap(); render(); },
    prev: function () { if (quiz.i > 0) { quiz.i--; stopSpeak(); render(true); } },
    enext: function () { stopSpeak(); if (quiz.i < quiz.qs.length - 1) { quiz.i++; render(true); } else ACT.finishAsk(); },
    jump: function (d) { quiz.i = +d.k; stopSpeak(); render(true); },
    finishAsk: function () {
      var empty = [], flagged = [];
      quiz.ans.forEach(function (x, k) { if (x === null) empty.push(k + 1); if (quiz.flag[k]) flagged.push(k + 1); });
      var list = function (a) { return a.length > 12 ? a.slice(0, 12).join(", ") + "…" : a.join(", "); };
      var msg = (empty.length ? "<b>" + empty.length + " soru boş:</b> " + list(empty) + "<br><small>" + (quiz.cfg.neg ? "Bu denemede " + quiz.cfg.neg + " yanlış 1 doğruyu götürür. Şık eleyebildiklerini işaretle, hiç fikrin yoksa boş bırak." : "Yanlışlar doğruyu götürmediği için boş bırakmamak daha iyi!") + "</small><br>" : "Tüm soruları cevapladın! 👏<br>") +
        (flagged.length ? "<b>🚩 İşaretli:</b> " + list(flagged) + "<br>" : "") +
        "<br>Bitirince cevapların değerlendirilecek ve artık değiştiremeyeceksin. Sınavı bitirelim mi?";
      confirmModal(msg, "Bitir ✓", function () { finishQuiz(); }, "Geri dön");
    },
    review: function () { go({ name: "review" }); },
    retry: function () { var cfg = quiz.cfg; stack.pop(); startQuiz(cfg); },
    obCol: function (d) { var c = cur(), el = document.getElementById("nm"); if (el) c.nm = el.value; c.col = d.v; sfx.tap(); render(); },
    saveName: function () {
      var v = (document.getElementById("nm").value || "").trim(), c = cur();
      st.name = v; st.onboarded = true;
      if (c && c.col && !st.av) st.av = { c: c.col, g: "normal", ap: "gok" };
      save(); stack = [{ name: "home" }]; render(true); if (v) toast("Hoş geldin " + v + "! 🎉");
    },
    skipName: function () {
      var c = cur(); st.onboarded = true;
      if (c && c.col && !st.av) st.av = { c: c.col, g: "normal", ap: "gok" };
      save(); stack = [{ name: "home" }]; render(true);
    },
    saveName2: function () { st.name = (document.getElementById("nm").value || "").trim(); save(); toast("Kaydedildi ✔"); },
    toggleSound: function () { st.sound = !st.sound; save(); render(); if (st.sound) sfx.ok(); },
    toggleBig: function () { st.big = !st.big; save(); render(); },
    setTheme: function (d) { st.theme = d.v || ""; save(); sfx.tap(); render(); },
    bnavTab: function (d) {
      var k = d.k;
      if (cur().name === k) { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
      stopSpeak();
      stack = k === "home" ? [{ name: "home" }] : [{ name: "home" }, k === "lessons" ? { name: "lessons", q: "" } : { name: k }];
      render(true);
    },
    accToggle: function (d) { ACC_OPEN[d.k] = !ACC_OPEN[d.k]; render(); },
    lessons: function () { go({ name: "lessons", q: "" }); },
    kavram: function () { go({ name: "kavram", s: "all", q: "" }); },
    lsOpen: function (d) {
      var c = cur(); c.open = c.open === d.k ? "" : d.k; render();
      var a = c.open && document.querySelector(".acc.ls.open"), hd = document.querySelector(".top");
      if (a) window.scrollTo(0, Math.max(0, a.getBoundingClientRect().top + window.scrollY - hd.getBoundingClientRect().bottom - 10));   // açılan dersin adı en üstte kalsın
    },
    kvSubj: function (d) { cur().s = d.s; render(); },
    speakText: function (d) { readAloud(d.t); },
    rdPause: function () { rdPause(); },
    rdResume: function () { rdResume(); },
    rdStop: function () { rdStop(); },
    testVoice: function () { speak("Merhaba" + (st.name ? " " + st.name : "") + "! Ben Puhu. Bir pizzanın 3/4'ünü yersek geriye 1/4'ü kalır. 125 × 4 = 500 eder."); },
    ttsRate: function (d) { st.rate = +d.r; save(); try { if (window.Android && Android.setRate) Android.setRate(String(st.rate)); } catch (e) { } render(); ACT.testVoice(); },
    ttsVoice: function (d) { st.voice = d.n; save(); (window.__IOS_VOICES__ || []).forEach(function (v) { v.on = v.n === d.n; }); try { if (window.Android && Android.setVoice) Android.setVoice(d.n); } catch (e) { } setTimeout(function () { render(); ACT.testVoice(); }, 150); },
    rate: function () { requireAdmin(function () { Android.openStorePage(); }, "Google Play'i açar; puan ve yorumu veli verir."); },
    bkFirst: function () { closeModal(); ACT.bkSave(); bkAfter = resetModal; },   // yedek penceresi kapanınca silme uyarısına dönülür
    bkSave: function () {
      bkAfter = null;
      requireAdmin(function () {
        var d = new Date(), p = function (n) { return (n < 10 ? "0" : "") + n; };
        bkWait = "save";
        Android.saveFile("puhu-yedek-" + d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) + ".json", bkMake());
      }, "Yedek dosyasını veli kaydeder.");
    },
    bkLoad: function () { requireAdmin(function () { bkWait = "load"; Android.pickFile(); }, "Geri yükleme bu telefondaki ilerlemeyi değiştirir."); },
    reset: function () { requireAdmin(resetModal, "Bütün ilerlemeyi silmek için veli şifresi gerekir."); },
    modalOk: function () { var cb = modalCb; closeModal(); if (cb) cb(); },
    modalNo: function () { closeModal(); },
    modalBg: function (d, el, ev) { if (ev.target === el) closeModal(); }
  };

  document.addEventListener("click", function (ev) {
    var el = ev.target.closest("[data-act]");
    if (!el || el.disabled) return;
    var fn = ACT[el.getAttribute("data-act")];
    if (fn) { ev.preventDefault(); fn(el.dataset, el, ev); }
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") back();
    if (ev.key === "Enter" && ev.target && ev.target.id === "pin") { ACT.pinOk(); return; }
    if (ev.key === "Enter" && ev.target && ev.target.id === "pinhint") { if (document.getElementById("pin")) ACT.pinOk(); else ACT.pinQSave(); return; }
    if (ev.key === "Enter" && ev.target && ev.target.id === "pinq") { ACT.pinQSave(); return; }
    if (ev.key === "Enter" && ev.target && ev.target.id === "pinr") { ACT.pinRecoverOk(); return; }
    if (ev.key === "Enter" && ev.target && (ev.target.id === "lsq" || ev.target.id === "kvq")) { ev.target.blur(); return; }
    if (ev.key === "Enter" && ev.target && ev.target.id === "nm") { if (cur().name === "onboard") ACT.saveName(); else ACT.saveName2(); }
  });
  if ("speechSynthesis" in window) { try { speechSynthesis.getVoices(); } catch (e) { } }
  // Konu/kavram aramasında yalnızca sonuç bölümünü yenile (klavye kapanmasın)
  document.addEventListener("input", function (ev) {
    var id = ev.target && ev.target.id, c = cur();
    if (id === "lsq" && c.name === "lessons") { c.q = ev.target.value; document.getElementById("lsres").innerHTML = lessonsBody(c); }
    if (id === "kvq" && c.name === "kavram") { c.q = ev.target.value; document.getElementById("kvres").innerHTML = kavBody(c); }
  });

  // ---------- İhtiyaç anında yüklenen büyük veri dosyaları ----------
  // MEB kitap dizini (~660 KB) açılışta okunmaz; Puhu'ya Sor ya da Puhu Anlatıyor açılınca yüklenir.
  var LAZY = { mebdizin: { src: "js/data-mebdizin.js", ok: function () { return !!window.MEB_INDEX; } } }, lazyCb = {};
  function need(name, cb) {
    var L = LAZY[name]; if (!L) return;
    if (L.ok()) { if (cb) cb(); return; }
    (lazyCb[name] = lazyCb[name] || []).push(cb);
    if (L.loading) return;
    L.loading = true;
    var sc = document.createElement("script"); sc.src = L.src; sc.async = true;
    sc.onload = function () { var a = lazyCb[name] || []; lazyCb[name] = []; a.forEach(function (f) { if (f) try { f(); } catch (e) { } }); };
    sc.onerror = function () { L.loading = false; };
    document.head.appendChild(sc);
  }

  // Oyunlar (games.js) için ortak arayüz
  window.AB = {
    need: need, BADGES: BADGES, badge: badge,
    st: function () { return st; }, save: save, go: go, back: back, cur: cur, render: render, renderSoft: renderSoft, header: header, owl: owl,
    h: h, fmt: fmt, shuffle: shuffle, rnd: rnd, mmss: mmss, sfx: sfx, confetti: confetti, toast: toast,
    startQuiz: startQuiz, quiz: function () { return quiz; }, pickFromSubject: pickFromSubject,
    pastPanel: pastPanel, dayRec: dayRec, gameDone: gameDone, oneriSec: oneriSec, requireAdmin: requireAdmin,
    subj: subj, topic: topic, SUBJ: SUBJ, ORDER: ORDER, prep: prep, starsHtml: starsHtml, confirmModal: confirmModal,
    closeModal: closeModal, touchStreak: touchStreak, checkAch: checkAch, markStudy: markStudy, topicStatus: topicStatus, isWatched: isWatched, fmtDur: fmtDur, vidId: vidId, addWrong: addWrong, logAct: logAct, speak: speak, stopSpeak: stopSpeak, okunus: speechText, numSay: numSay, enText: function (x) { return enMark(speechText(x, true)); },
    register: function (views, acts) { var k; for (k in views) EXTRA_VIEWS[k] = views[k]; for (k in acts) ACT[k] = acts[k]; },
    onLeave: {}
  };

  // ---------- Uygulama içi güncelleme (yalnızca Play'den kurulan Android uygulamasında) ----------
  // Yeni sürüm arka planda indiğinde Android haber verir; test/sınav bölünmesin diye öneri ana ekranda gösterilir.
  var updReady = false, updAsked = false;
  function offerUpdate() {
    if (!updReady || updAsked || modalOpen || cur().name !== "home") return;
    updAsked = true;
    confirmModal("🎁 Puhu'nun <b>yeni sürümü</b> indi! Şimdi yeniden başlatılsın mı?<br><small>Yıldızların ve sonuçların silinmez.</small>", "Yeniden başlat",
      function () { try { Android.completeUpdate(); } catch (e) { } }, "Sonra");
  }
  window.onUpdateReady = function () { updReady = true; offerUpdate(); };
  var render0 = render;
  render = function (scrollTop, soft) { render0(scrollTop, soft); if (/^(chat|talk)$/.test(cur().name)) setTimeout(function () { need("mebdizin"); }, 600); if (updReady) setTimeout(offerUpdate, 600); else if (cur().name === "home") setTimeout(offerReview, 1200); };

  // ---------- Play'de puan ve yorum isteği ----------
  // Yeterince kullanılınca (7 farklı gün ve 100 soru) Play'in kendi penceresi istenir; Google'ın kuralı gereği öncesinde soru sorulmaz.
  // Önce velinin başında olduğu an beklenir (veli şifresi yeni girilmiş); 14 günde denk gelmezse ana ekranda istenir.
  // En fazla 3 kez, aralarında en az 120 gün.
  var RV = { days: 7, q: 100, wait: 14, gap: 120, max: 3 }, DAY = 86400000, rvTried = false;
  function offerReview() {
    if (rvTried || updReady || modalOpen || cur().name !== "home" || !(window.Android && Android.askReview)) return;
    var now = Date.now(), used = Object.keys(st.days || {}).filter(function (k) { return st.days[k].q > 0; }).length;
    if (used < RV.days || st.answered < RV.q || (st.rvN || 0) >= RV.max || (st.rvAt && now - st.rvAt < RV.gap * DAY)) return;
    if (!st.rvSince) { st.rvSince = now; save(); }
    if (now >= adminUntil && now - st.rvSince < RV.wait * DAY) return;
    rvTried = true;   // bu açılışta bir kez denenir; internet yoksa sonraki açılışta yeniden
    Android.askReview();
  }
  window.onReviewDone = function (ok) {
    if (!rvTried || !ok) return;
    st.rvAt = Date.now(); st.rvN = (st.rvN || 0) + 1; delete st.rvSince; save();
  };
  window.onStoreFail = function () { toast("Google Play açılamadı"); };

  stack = [{ name: st.onboarded ? "home" : "onboard" }];
  // İlk çizim bütün modüller (oyunlar, takip, baykuşum…) yüklendikten sonra
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { render(true); });
  else setTimeout(function () { render(true); }, 0);
  setTimeout(function () { try { if (window.Android && Android.checkUpdate) Android.checkUpdate(); } catch (e) { } }, 1500);
})();
