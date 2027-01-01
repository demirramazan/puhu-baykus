// Oyunlar: Bilgi Macerası (bölümler), Kare Bulmaca, Eşleştirme, Hız Yarışı (+ games2.js'deki yeni oyunlar)
(function () {
  "use strict";
  var A = window.AB; if (!A) return;
  var h = A.h, fmt = A.fmt;
  function G() { var st = A.st(); st.game = st.game || {}; var g = st.game; g.adv = g.adv || {}; g.cw = g.cw || {}; g.match = g.match || {}; g.speed = g.speed || { best: 0 }; return g; }
  function addStars(n) { var st = A.st(); st.stars += n; A.touchStreak(); A.save(); A.gameDone(); }
  var COLOR = "#F3722C";

  // =============== OYUN MERKEZİ ===============
  function vGames() {
    var g = G(), advStars = 0;
    Object.keys(g.adv).forEach(function (k) { var s = g.adv[k].stars || {}; Object.keys(s).forEach(function (i) { advStars += s[i]; }); });
    var cwDone = 0; Object.keys(g.cw).forEach(function (k) { cwDone += g.cw[k]; });
    var card = function (act, e, t, d, info, col) { return '<button class="game-card" style="--c:' + col + '" data-act="' + act + '"><span class="e">' + e + '</span><span class="tt"><b>' + t + "</b><small>" + d + "</small>" + (info ? "<em>" + info + "</em>" : "") + '</span><span class="go">›</span></button>'; };
    var best = g.best || {}, bs = function (k) { return best[k] ? "★".repeat(best[k]) : ""; };
    var tile = function (act, e, t, d, info, col) { return '<button class="gtile" style="--c:' + col + '" data-act="' + act + '"><span class="e">' + e + "</span><b>" + t + "</b><small>" + d + "</small>" + (info ? "<em>" + info + "</em>" : "") + "</button>"; };
    return A.header("🎮 Oyunlarla Öğren", COLOR) + '<main class="wrap">' +
      '<div class="hero-mini">' + A.owl(70, "bounce") + "<p>Oyna, öğren, yıldız topla! Her oyunda kazandığın yıldızlar rozetlerine eklenir. ⭐</p></div>" +
      card("advHome", "🗺️", "Bilgi Macerası", "Bölüm bölüm ilerle, 3 canın var. Bölümü geç, yenisi açılsın!", advStars ? "⭐ " + advStars + " yıldız topladın" : "", "#7B2CBF") +
      card("kcHome", "🔐", "Kaçış Odası", "Puhu'nun kütüphanesinde kilitli kaldın! Bulmacaları çöz, 5 kilidi aç.", g.best && g.best.kc ? "En iyi: " + "★".repeat(g.best.kc) : "Yeni! 🆕", "#264653") +
      '<h2 class="sec">🔢 Matematik Atölyesi</h2><div class="gtiles">' +
      tile("pzStart", "🍕", "Kesir Pizzacısı", "Siparişe göre pizza hazırla, kesirleri öğren", bs("pz"), "#E63946") +
      tile("clStart", "⏰", "Saat Ustası", "Saati oku, kur, süre hesapla", bs("cl"), "#3A86FF") +
      tile("nlStart", "🎯", "Sayı Doğrusu", "Sayının yerini tahmin et, tam isabet!", bs("nl"), "#8338EC") +
      tile("mkStart", "🛒", "Market Kasası", "Tam parayla öde, para üstünü hesapla", bs("mk"), "#06A77D") +
      tile("speedStart", "⚡", "Hız Yarışı", "60 saniyede kaç işlem?", g.speed.best ? "🏆 " + g.speed.best : "", "#EF476F") +
      "</div>" +
      '<h2 class="sec">🔬 Fen Atölyesi</h2><div class="gtiles">' +
      tile("mlHome", "🧪", "Mini Laboratuvar", "Tahmin et, deneyi yap, sonucu gör", bs("ml") || "Yeni! 🆕", "#3A0CA3") +
      tile("tbHome", "🥗", "Sağlıklı Tabak", "Siparişe göre dengeli tabak hazırla", bs("tb") || "Yeni! 🆕", "#2B9348") +
      "</div>" +
      '<h2 class="sec">🔤 Kelime ve Hafıza</h2><div class="gtiles">' +
      tile("ctHome", "🚂", "Cümle Treni", "Kelime vagonlarını diz, cümleyi kur", bs("ct") || "Yeni! 🆕", "#D62828") +
      tile("cwHome", "🧩", "Kare Bulmaca", "İpuçlarından kelimeleri bul", cwDone ? "✔ " + cwDone : "", "#118AB2") +
      tile("wsHome", "🔎", "Kelime Avı", "Harflerin arasına saklanan kelimeleri avla", "", "#2A9D8F") +
      tile("anHome", "🔤", "Harf Karıştır", "Karışık harflerden kelimeyi oluştur", "", "#E76F51") +
      tile("memHome", "🧠", "Hafıza Kartları", "Kartları çevir, eşleri hatırla", "", "#9B5DE5") +
      tile("matchHome", "🃏", "Eşleştirme", "Eş anlamlı, deyim, birim, tarih…", "", "#F4A261") +
      "</div></main>";
  }

  // =============== BİLGİ MACERASI ===============
  function levelsFor(sk) {
    var s = A.subj(sk), out = [];
    s.topics.forEach(function (t) {
      if (!t.qs.length && t.gen) { for (var j = 0; j < 3; j++) out.push({ t: t, from: -1, first: j === 0 }); return; }
      var n = Math.ceil(t.qs.length / 5);
      for (var i = 0; i < n; i++) out.push({ t: t, from: i * 5, first: i === 0 });
    });
    return out;
  }
  function advState(sk) { var g = G(); g.adv[sk] = g.adv[sk] || { stars: {} }; return g.adv[sk]; }
  function unlockedUpTo(sk, n) { var s = advState(sk).stars, i = 0; while (i < n && s[i]) i++; return i; }

  function vAdvHome(c) {
    var sk = c.s || "mat", S = A.subj(sk), L = levelsFor(sk), u = unlockedUpTo(sk, L.length), st = advState(sk).stars;
    var chips = A.SUBJ.map(function (s) { return '<button class="chip big ' + (s.key === sk ? "on" : "") + '" style="--c:' + s.color + '" data-act="advSubj" data-s="' + s.key + '">' + s.emoji + " " + s.name + "</button>"; }).join("");
    var zig = [0, 1, 2, 1], nodes = "";
    L.forEach(function (lv, i) {
      if (lv.first) nodes += '<div class="map-topic" style="--c:' + S.color + '">' + (lv.t.emoji || "📘") + " " + h(lv.t.name) + "</div>";
      var state = st[i] ? "done" : i === u ? "now" : i < u ? "done" : "lock";
      nodes += '<div class="map-row z' + zig[i % 4] + '"><button class="node ' + state + '" style="--c:' + S.color + '" data-act="advPlay" data-i="' + i + '"' + (state === "lock" ? " disabled" : "") + ">" +
        (state === "lock" ? "🔒" : i + 1) + "</button>" +
        (st[i] ? '<span class="nstars">' + A.starsHtml(st[i]) + "</span>" : state === "now" ? '<span class="nhere">' + A.owl(44, "bounce") + "</span>" : "") + "</div>";
    });
    var total = 0; Object.keys(st).forEach(function (k) { total += st[k]; });
    return A.header("🗺️ Bilgi Macerası", "#7B2CBF") + '<main class="wrap">' +
      '<div class="chips filt">' + chips + "</div>" +
      '<div class="info">Her bölümde 5 soru ve ❤️❤️❤️ 3 canın var. Yanlış cevap 1 can götürür. Bölümü bitirince sonraki açılır! <b>' + S.name + ": " + Math.min(u, L.length) + "/" + L.length + " bölüm · ⭐ " + total + "</b></div>" +
      '<div class="map" style="--c:' + S.color + '">' + nodes + '<div class="map-end">🏆 ' + S.name + " Şampiyonu!</div></div></main>";
  }

  var LV = null;
  function startLevel(sk, i) {
    var L = levelsFor(sk), lv = L[i], t = lv.t, qs;
    if (lv.from < 0) { qs = []; for (var k = 0; k < 5; k++) qs.push(GEN.make(A.rnd(t.gen), sk, t.key)); }
    else {
      qs = t.qs.slice(lv.from, lv.from + 5);
      var extra = A.shuffle(t.qs.filter(function (q) { return qs.indexOf(q) < 0; }));
      while (qs.length < 5 && extra.length) qs.push(extra.pop());
      while (qs.length < 5 && t.gen) qs.push(GEN.make(A.rnd(t.gen), sk, t.key));
      qs = A.shuffle(qs.slice());
    }
    LV = { sk: sk, i: i, n: L.length, title: t.name, qs: qs.map(A.prep), k: 0, hearts: 3, ans: null, ok: 0, over: false };
    A.go({ name: "advLevel" });
  }
  function heartsHtml(n) { var o = ""; for (var i = 0; i < 3; i++) o += '<span class="heart ' + (i < n ? "" : "lost") + '">❤️</span>'; return o; }
  function vAdvLevel() {
    var L = LV; if (!L) return vGames();
    var S = A.subj(L.sk);
    if (L.over) {
      var pass = L.hearts > 0, stars = pass ? L.hearts : 0;
      return A.header("Bölüm " + (L.i + 1), S.color, '<span class="pill">' + heartsHtml(L.hearts) + "</span>") + '<main class="wrap result">' +
        '<div class="res-card" style="--c:' + S.color + '">' + A.owl(110, "bounce") +
        (pass ? "<h2>Bölüm tamamlandı! 🎉</h2>" + '<div class="bigstars">' + A.starsHtml(stars, true) + "</div>" : "<h2>Canların bitti 😢</h2><p>Hiç sorun değil, tekrar dene! Her deneme seni güçlendirir. 💪</p>") +
        '<div class="counts"><span class="ok">✔ ' + L.ok + " doğru</span></div></div>" +
        (pass && L.i + 1 < L.n ? '<button class="wide-btn" style="--c:' + S.color + '" data-act="advNext">Sonraki Bölüm ▶</button>' : "") +
        (pass && L.i + 1 >= L.n ? '<div class="info center">🏆 Tebrikler! ' + S.name + " macerasının tüm bölümlerini bitirdin!</div>" : "") +
        '<button class="wide-btn ' + (pass ? "ghost" : "") + '" style="--c:' + S.color + '" data-act="advRetry">🔄 Tekrar Oyna</button>' +
        '<button class="wide-btn ghost" style="--c:#7B2CBF" data-act="advBack">🗺️ Haritaya Dön</button></main>';
    }
    var c = L.qs[L.k], raw = c.raw, a = L.ans, answered = a !== null;
    var opts = c.opts.map(function (o, j) {
      var cls = answered ? (o.c ? "ok" : a === j ? "bad" : "dim") : "";
      return '<button class="opt ' + cls + '" data-act="advPick" data-j="' + j + '"' + (answered ? " disabled" : "") + '><span class="L">' + "ABCD"[j] + '</span><span class="ot">' + fmt(o.x) + "</span></button>";
    }).join("");
    var fb = "";
    if (answered) {
      var ok = c.opts[a].c;
      fb = '<div class="fb ' + (ok ? "ok" : "bad") + '" id="fb">' + A.owl(50, ok ? "bounce" : "") + "<div><b>" + (ok ? "Süper! ⭐" : "Bir can gitti 💔") + "</b>" + (raw.e ? "<p>" + fmt(raw.e) + "</p>" : "") + "</div></div>" +
        '<button class="wide-btn next" style="--c:' + S.color + '" data-act="advNextQ">' + (L.hearts === 0 || L.k === L.qs.length - 1 ? "Sonucu Gör" : "Devam ➜") + "</button>";
    }
    return A.header("Bölüm " + (L.i + 1) + " · " + h(L.title), S.color, '<span class="pill">' + heartsHtml(L.hearts) + "</span>") +
      '<div class="pbar" style="--c:' + S.color + '"><i style="width:' + Math.round((L.k + (answered ? 1 : 0)) / L.qs.length * 100) + '%"></i></div>' +
      '<main class="wrap quiz"><div class="lvl-steps">' + L.qs.map(function (q, k) { return '<span class="' + (k < L.k || (k === L.k && answered) ? "d" : k === L.k ? "c" : "") + '"></span>'; }).join("") + "</div>" +
      (raw.p ? '<div class="passage">' + fmt(raw.p) + "</div>" : "") +
      '<div class="qcard"><div class="qtext">' + fmt(raw.q) + '</div><button class="spk" data-act="advSpeak">🔊</button></div>' +
      '<div class="opts">' + opts + "</div>" + fb + "</main>";
  }
  function endLevel() {
    var L = LV; L.over = true;
    if (L.hearts > 0) {
      var s = advState(L.sk).stars; s[L.i] = Math.max(s[L.i] || 0, L.hearts);
      A.confetti(); A.sfx.win();
    }
    addStars(L.ok);
    A.render(true);
  }

  // =============== KARE BULMACA ===============
  var CW_SETS = {
    fen: { name: "Fen Bilimleri", emoji: "🔬", color: "#06A77D", words: [["KUVVET", "Cisimlere uygulanan itme ya da çekme"], ["MIKNATIS", "Demir, nikel ve kobaltı çeken cisim"], ["FOSİL", "Geçmişte yaşamış canlıların taşlaşmış kalıntısı"], ["ÇEKİRDEK", "Dünya'nın en iç ve en sıcak katmanı"], ["MANTO", "Yer kabuğunun altındaki sıcak katman"], ["PROTEİN", "Büyüme ve gelişmeyi sağlayan besin içeriği"], ["VİTAMİN", "Hastalıklara karşı direnç kazandıran besin içeriği"], ["AMPUL", "Devrede ışık veren eleman"], ["TERAZİ", "Kütle ölçmeye yarayan araç"], ["BOR", "Türkiye'nin en çok rezervine sahip olduğu maden"], ["ESNEK", "Şekli değişip eski hâline dönebilen"], ["ELEK", "Kum ile çakılı ayırmaya yarayan araç"], ["PİL", "Basit elektrik devresinin enerji kaynağı"], ["KALSİYUM", "Kemik ve dişler için gerekli mineral"], ["ANAHTAR", "Devreyi açıp kapatan eleman"], ["GÜNEŞ", "En önemli doğal ışık kaynağımız"], ["MERMER", "Yer kabuğunda bulunan bir kayaç"], ["GAZ", "Bulunduğu ortama yayılan madde hâli"]] },
    sos: { name: "Sosyal Bilgiler", emoji: "🗺️", color: "#E09F00", words: [["KROKİ", "Bir yerin kuşbakışı, ölçeksiz basit çizimi"], ["PUSULA", "Yön bulmaya yarayan araç"], ["MUHTAR", "Mahallenin seçimle gelen yöneticisi"], ["DEPREM", "Sırasında çök-kapan-tutun yapılan doğal afet"], ["ANKARA", "Türkiye'nin başkenti"], ["SELANİK", "Atatürk'ün doğduğu şehir"], ["KUZEY", "Kutup Yıldızı'nın gösterdiği yön"], ["İHRACAT", "Başka ülkelere ürün satmak"], ["TASARRUF", "Paranın bir kısmını biriktirmek"], ["EBRU", "Su üzerine boyalarla yapılan geleneksel sanat"], ["BAYRAK", "Al renkli millî sembolümüz"], ["MARMARA", "Tamamen Türkiye'de bulunan iç deniz"], ["DOĞU", "Güneş'in doğduğu yön"], ["TURİZM", "Gezi ve tatil yoluyla gelir elde etme"], ["BUĞDAY", "Ankara'da çok yetiştirilen tahıl"], ["İSTEK", "Olmasa da yaşayabileceğimiz şey"], ["SEL", "Aşırı yağmurla oluşan doğal afet"]] },
    tr: { name: "Türkçe", emoji: "📖", color: "#EF476F", words: [["KARA", "\"Siyah\" kelimesinin eş anlamlısı"], ["YANIT", "\"Cevap\" kelimesinin eş anlamlısı"], ["MEKTEP", "\"Okul\" kelimesinin eş anlamlısı"], ["MİSAFİR", "\"Konuk\" kelimesinin eş anlamlısı"], ["KORKAK", "\"Cesur\" kelimesinin zıt anlamlısı"], ["HAFİF", "\"Ağır\" kelimesinin zıt anlamlısı"], ["TENHA", "\"Kalabalık\" kelimesinin zıt anlamlısı"], ["İHTİYAR", "\"Yaşlı\" kelimesinin eş anlamlısı"], ["AKILLI", "\"Zeki\" kelimesinin eş anlamlısı"], ["ÜZÜNTÜ", "\"Sevinç\" kelimesinin zıt anlamlısı"], ["TALEBE", "\"Öğrenci\" kelimesinin eş anlamlısı"], ["ALÇAK", "\"Yüksek\" kelimesinin zıt anlamlısı"], ["FABL", "Hayvanların konuştuğu, ders veren hikâye"], ["ÜNLEM", "Sevinç ve şaşkınlık bildiren noktalama işareti"], ["SIFAT", "İsmin rengini, şeklini, sayısını bildiren kelime"], ["DEYİM", "Kalıplaşmış, genellikle mecaz anlamlı söz"], ["ZAMİR", "İsmin yerine kullanılan kelime"]] },
    ing: { name: "İngilizce", emoji: "🇬🇧", color: "#7B2CBF", en: true, words: [["APPLE", "Elma"], ["WATER", "Su"], ["MONDAY", "Pazartesi"], ["DOCTOR", "Doktor"], ["TEACHER", "Öğretmen"], ["STRONG", "Güçlü"], ["SLOW", "Yavaş"], ["JACKET", "Ceket"], ["SUNNY", "Güneşli"], ["FRANCE", "Fransa"], ["SWIM", "Yüzmek"], ["GLOVES", "Eldiven"], ["ORANGE", "Turuncu"], ["HUNGRY", "Aç, acıkmış"], ["FARMER", "Çiftçi"], ["BRAVE", "Cesur"], ["GREEN", "Yeşil"]] },
    mat: { name: "Matematik", emoji: "🔢", color: "#118AB2", words: [["PAYDA", "Kesir çizgisinin altındaki sayı"], ["BÖLEN", "Bölünenin kaç eş parçaya ayrıldığını gösteren sayı"], ["KALAN", "Bölme işleminde artan sayı"], ["ÇEVRE", "Bir şeklin kenar uzunluklarının toplamı"], ["ALAN", "Bir şeklin kapladığı yüzey"], ["KARE", "Dört kenarı eşit, dört açısı dik şekil"], ["ÜÇGEN", "Üç kenarlı kapalı şekil"], ["DERECE", "Açı ölçü birimi"], ["ÖRÜNTÜ", "Belli bir kurala göre devam eden dizi"], ["KESİR", "Bütünün eş parçalarını gösteren sayı"], ["DİKDÖRTGEN", "Karşılıklı kenarları eşit, açıları dik dörtgen"], ["DAKİKA", "Bir saatin altmışta biri"], ["GRAM", "Kilogramın binde biri"], ["LİTRE", "Sıvıları ölçtüğümüz birim"], ["TOPLAM", "Toplama işleminin sonucu"], ["ÇARPIM", "Çarpma işleminin sonucu"], ["ONLUK", "On tane birlikten oluşan grup"]] }
  };

  function buildCW(list) {
    var words = list.map(function (w) { return { a: Array.from(w[0]), c: w[1] }; }).sort(function (x, y) { return y.a.length - x.a.length; });
    var grid = {}, placed = [];
    function key(x, y) { return x + "," + y; }
    function canPlace(a, x, y, dir) {
      var dx = dir ? 0 : 1, dy = dir ? 1 : 0, inter = 0;
      if (grid[key(x - dx, y - dy)] || grid[key(x + dx * a.length, y + dy * a.length)]) return -1;
      for (var i = 0; i < a.length; i++) {
        var cx = x + dx * i, cy = y + dy * i, g = grid[key(cx, cy)];
        if (g) { if (g.ch !== a[i] || g.dirs[dir]) return -1; inter++; }
        else if (grid[key(cx + dy, cy + dx)] || grid[key(cx - dy, cy - dx)]) return -1;
      }
      return inter;
    }
    function put(w, x, y, dir) {
      var dx = dir ? 0 : 1, dy = dir ? 1 : 0;
      for (var i = 0; i < w.a.length; i++) { var k = key(x + dx * i, y + dy * i); grid[k] = grid[k] || { ch: w.a[i], dirs: {} }; grid[k].dirs[dir] = true; }
      placed.push({ a: w.a, c: w.c, x: x, y: y, dir: dir });
    }
    put(words[0], 0, 0, 0);
    var rest = words.slice(1);
    for (var pass = 0; pass < 3 && rest.length; pass++) {
      var left = [];
      rest.forEach(function (w) {
        var best = null;
        Object.keys(grid).forEach(function (k) {
          var g = grid[k], xy = k.split(",").map(Number);
          for (var i = 0; i < w.a.length; i++) {
            if (w.a[i] !== g.ch) continue;
            [0, 1].forEach(function (dir) {
              if (g.dirs[dir]) return;
              var sx = dir ? xy[0] : xy[0] - i, sy = dir ? xy[1] - i : xy[1], sc = canPlace(w.a, sx, sy, dir);
              if (sc > 0 && (!best || sc > best.sc || (sc === best.sc && Math.random() < 0.35))) best = { x: sx, y: sy, dir: dir, sc: sc };
            });
          }
        });
        if (best) put(w, best.x, best.y, best.dir); else left.push(w);
      });
      rest = left;
    }
    var minx = Infinity, miny = Infinity, maxx = -Infinity, maxy = -Infinity;
    Object.keys(grid).forEach(function (k) { var xy = k.split(",").map(Number); minx = Math.min(minx, xy[0]); miny = Math.min(miny, xy[1]); maxx = Math.max(maxx, xy[0]); maxy = Math.max(maxy, xy[1]); });
    placed.forEach(function (p) { p.x -= minx; p.y -= miny; });
    var cells = {};
    Object.keys(grid).forEach(function (k) { var xy = k.split(",").map(Number); cells[(xy[0] - minx) + "," + (xy[1] - miny)] = grid[k].ch; });
    var starts = {}, num = 0;
    placed.slice().sort(function (p, q) { return p.y - q.y || p.x - q.x; }).forEach(function (p) { var k = p.x + "," + p.y; if (!starts[k]) starts[k] = ++num; p.num = starts[k]; });
    return { w: maxx - minx + 1, h: maxy - miny + 1, words: placed, cells: cells, starts: starts };
  }

  var CW = null;
  function newCW(set) {
    var S = CW_SETS[set], best = null;
    for (var t = 0; t < 12; t++) {
      var pz = buildCW(A.shuffle(S.words.slice()).slice(0, 9));
      if (pz.w > 11) continue;
      if (!best || pz.words.length > best.words.length) best = pz;
      if (best.words.length >= 7) break;
    }
    CW = { set: set, pz: best, typed: {}, sel: 0, cur: null, checked: false, done: false, hints: 0 };
    var w0 = best.words[0]; CW.cur = w0.x + "," + w0.y;
  }
  function wordCells(w) { var o = []; for (var i = 0; i < w.a.length; i++) o.push(w.dir ? w.x + "," + (w.y + i) : (w.x + i) + "," + w.y); return o; }
  function norm(ch) { return CW && CW_SETS[CW.set].en ? (ch === "İ" ? "I" : ch) : ch; }

  function vCwHome() {
    var g = G();
    return A.header("🧩 Kare Bulmaca", "#118AB2") + '<main class="wrap"><div class="info">İpucunu oku, kutulara harfleri yaz. Her seferinde yeni bir bulmaca oluşur! Bitirince ⭐ 5 yıldız kazanırsın.</div><div class="list">' +
      Object.keys(CW_SETS).map(function (k) { var S = CW_SETS[k]; return '<button class="topic" style="--c:' + S.color + '" data-act="cwStart" data-set="' + k + '"><span class="num">' + S.emoji + '</span><span class="tt"><b>' + S.name + " Bulmacası</b><small>" + (g.cw[k] ? "✔ " + g.cw[k] + " kez çözdün" : "Henüz çözmedin") + '</small></span><span class="go">›</span></button>'; }).join("") +
      "</div></main>";
  }
  function vCw() {
    if (!CW) return vCwHome();
    var S = CW_SETS[CW.set], pz = CW.pz, sw = pz.words[CW.sel], selCells = wordCells(sw);
    var cs = Math.max(26, Math.min(40, Math.floor((Math.min(window.innerWidth, 640) - 40) / pz.w)));
    var cells = "";
    for (var y = 0; y < pz.h; y++) for (var x = 0; x < pz.w; x++) {
      var k = x + "," + y, ch = pz.cells[k];
      if (!ch) { cells += '<div class="cw-x"></div>'; continue; }
      var t = CW.typed[k] || "", cls = "cw-c";
      if (selCells.indexOf(k) >= 0) cls += " sel";
      if (k === CW.cur) cls += " cur";
      if (CW.checked && t) cls += norm(t) === ch ? " ok" : " bad";
      cells += '<button class="' + cls + '" data-act="cwCell" data-k="' + k + '">' + (pz.starts[k] ? "<i>" + pz.starts[k] + "</i>" : "") + h(t) + "</button>";
    }
    var clueList = function (dir) {
      return pz.words.map(function (w, i) { return { w: w, i: i }; }).filter(function (o) { return o.w.dir === dir; }).sort(function (p, q) { return p.w.num - q.w.num; })
        .map(function (o) { var full = wordCells(o.w).every(function (k) { return CW.typed[k]; }); return '<button class="clue ' + (o.i === CW.sel ? "on" : "") + (full ? " full" : "") + '" data-act="cwClue" data-i="' + o.i + '"><b>' + o.w.num + ".</b> " + h(o.w.c) + " <small>(" + o.w.a.length + ")</small></button>"; }).join("");
    };
    var keys = (S.en ? ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"] : ["ERTYUIOPĞÜ", "ASDFGHJKLŞİ", "ZCVBNMÖÇ"]).map(function (row) {
      return '<div class="kb-row">' + Array.from(row).map(function (L) { return '<button class="kb" data-act="cwKey" data-l="' + L + '">' + L + "</button>"; }).join("") + "</div>";
    }).join("");
    return A.header("🧩 " + S.name, S.color, '<span class="pill">' + Object.keys(CW.typed).filter(function (k) { return CW.typed[k]; }).length + "/" + Object.keys(pz.cells).length + "</span>") +
      '<main class="wrap cwwrap">' +
      '<div class="cw-clue" style="--c:' + S.color + '"><b>' + sw.num + (sw.dir ? " ↓ " : " → ") + "</b>" + h(sw.c) + " <small>(" + sw.a.length + " harf)</small></div>" +
      '<div class="cw-grid" style="grid-template-columns:repeat(' + pz.w + "," + cs + "px);--cs:" + cs + 'px">' + cells + "</div>" +
      (CW.done ? '<div class="fb ok">' + A.owl(56, "bounce") + "<div><b>Bulmacayı çözdün! 🎉 +5 ⭐</b><p>Harika kelime avcısısın!</p></div></div>" +
        '<button class="wide-btn" style="--c:' + S.color + '" data-act="cwStart" data-set="' + CW.set + '">🧩 Yeni Bulmaca</button>' :
        '<div class="kb-wrap">' + keys + '<div class="kb-row"><button class="kb wide" data-act="cwDel">⌫ Sil</button><button class="kb wide" data-act="cwHint">💡 İpucu</button><button class="kb wide go" data-act="cwCheck">✓ Kontrol</button></div></div>') +
      '<h3 class="ct mt">→ Soldan sağa</h3><div class="clues">' + clueList(0) + '</div><h3 class="ct mt">↓ Yukarıdan aşağı</h3><div class="clues">' + clueList(1) + "</div></main>";
  }
  function cwAdvance(dir) {
    var cells = wordCells(CW.pz.words[CW.sel]), i = cells.indexOf(CW.cur);
    if (dir > 0) { for (var j = i + 1; j < cells.length; j++) { CW.cur = cells[j]; if (!CW.typed[cells[j]]) return; } }
    else if (i > 0) CW.cur = cells[i - 1];
  }
  // Seçili kelimede boş kutu kalmadıysa boş kutusu olan sonraki kelimeye geç
  function cwNextEmpty() {
    var pz = CW.pz, n = pz.words.length;
    for (var s = 0; s < n; s++) {
      var wi = (CW.sel + s) % n, cells = wordCells(pz.words[wi]);
      var empty = cells.filter(function (k) { return !CW.typed[k]; })[0];
      if (empty) { CW.sel = wi; CW.cur = empty; return; }
    }
  }
  function cwCheckDone() {
    var pz = CW.pz, all = Object.keys(pz.cells).every(function (k) { return CW.typed[k] && norm(CW.typed[k]) === pz.cells[k]; });
    if (all && !CW.done) {
      CW.done = true; var g = G(); g.cw[CW.set] = (g.cw[CW.set] || 0) + 1; addStars(5); A.confetti(); A.sfx.win();
    }
    return all;
  }

  // =============== EŞLEŞTİRME ===============
  var MATCH_SETS = [
    { key: "es", name: "Eş Anlamlı Kelimeler", emoji: "🟰", color: "#EF476F", pairs: [["siyah", "kara"], ["cevap", "yanıt"], ["okul", "mektep"], ["konuk", "misafir"], ["öğrenci", "talebe"], ["yaşlı", "ihtiyar"], ["beyaz", "ak"], ["zeki", "akıllı"], ["kırmızı", "al"]] },
    { key: "zit", name: "Zıt Anlamlı Kelimeler", emoji: "↔️", color: "#F3722C", pairs: [["uzun", "kısa"], ["cesur", "korkak"], ["ağır", "hafif"], ["kalabalık", "tenha"], ["sevinç", "üzüntü"], ["yüksek", "alçak"], ["sıcak", "soğuk"], ["hızlı", "yavaş"], ["açık", "kapalı"]] },
    { key: "deyim", name: "Deyimler ve Anlamları", emoji: "🗝️", color: "#9B5DE5", pairs: [["göz atmak", "kısaca bakmak"], ["kulak vermek", "dikkatle dinlemek"], ["etekleri zil çalmak", "çok sevinmek"], ["pireyi deve yapmak", "küçük şeyi abartmak"], ["eli açık", "cömert"], ["dili tutulmak", "şaşırıp konuşamamak"], ["kulak asmamak", "önemsememek"], ["göz kulak olmak", "gözetip korumak"]] },
    { key: "ing", name: "İngilizce – Türkçe", emoji: "🇬🇧", color: "#7B2CBF", pairs: [["apple", "elma"], ["water", "su"], ["teacher", "öğretmen"], ["gloves", "eldiven"], ["trousers", "pantolon"], ["Monday", "Pazartesi"], ["strong", "güçlü"], ["hungry", "aç"], ["thirsty", "susamış"], ["brave", "cesur"]] },
    { key: "ulke", name: "Ülke – Milliyet", emoji: "🌍", color: "#2A9D8F", pairs: [["Türkiye", "Turkish"], ["Germany", "German"], ["Japan", "Japanese"], ["France", "French"], ["Italy", "Italian"], ["Spain", "Spanish"], ["Russia", "Russian"], ["England", "English"]] },
    { key: "birim", name: "Ölçü Birimleri", emoji: "📏", color: "#118AB2", pairs: [["1 km", "1 000 m"], ["1 m", "100 cm"], ["1 cm", "10 mm"], ["1 kg", "1 000 g"], ["1 ton", "1 000 kg"], ["1 L", "1 000 mL"], ["1 saat", "60 dakika"], ["1 gün", "24 saat"], ["1 hafta", "7 gün"], ["1 yıl", "12 ay"]] },
    { key: "tarih", name: "Önemli Tarihler", emoji: "📅", color: "#E63946", pairs: [["19 Mayıs 1919", "Samsun'a çıkış"], ["23 Nisan 1920", "TBMM'nin açılışı"], ["30 Ağustos 1922", "Büyük Zafer"], ["13 Ekim 1923", "Ankara başkent oldu"], ["29 Ekim 1923", "Cumhuriyet'in ilanı"], ["10 Kasım 1938", "Atatürk'ün vefatı"], ["12 Mart 1921", "İstiklal Marşı'nın kabulü"]] },
    { key: "icat", name: "İcatlar ve Eserler", emoji: "💡", color: "#E09F00", pairs: [["Ampul", "Thomas Edison"], ["Telefon", "Graham Bell"], ["Matbaa", "Gutenberg"], ["Motorlu uçak", "Wright Kardeşler"], ["İstiklal Marşı", "Mehmet Akif Ersoy"], ["Galata'dan uçuş", "Hezarfen Ahmet Çelebi"]] },
    { key: "besin", name: "Besinler ve İçerikleri", emoji: "🥗", color: "#06A77D", pairs: [["Makarna", "Karbonhidrat"], ["Yumurta", "Protein"], ["Portakal", "Vitamin"], ["Zeytinyağı", "Yağ"], ["Süt", "Kalsiyum"]] }
  ];
  var MT = null;
  function vMatchHome() {
    var g = G();
    return A.header("🃏 Eşleştirme", "#06A77D") + '<main class="wrap"><div class="info">Soldan bir kart seç, sağdan eşini bul! Az hata yapan 3 yıldız kazanır. ⭐</div><div class="list">' +
      MATCH_SETS.map(function (m) { var b = g.match[m.key]; return '<button class="topic" style="--c:' + m.color + '" data-act="matchStart" data-k="' + m.key + '"><span class="num">' + m.emoji + '</span><span class="tt"><b>' + m.name + "</b><small>" + (b ? "En iyi: " + "★".repeat(b) : "Henüz oynamadın") + '</small></span><span class="go">›</span></button>'; }).join("") + "</div></main>";
  }
  function startMatch(k) {
    var M = MATCH_SETS.filter(function (m) { return m.key === k; })[0];
    var pairs = A.shuffle(M.pairs.slice()).slice(0, 6);
    MT = { M: M, pairs: pairs, left: A.shuffle(pairs.map(function (p, i) { return i; })), right: A.shuffle(pairs.map(function (p, i) { return i; })), selL: null, done: {}, miss: 0, wrongR: null, start: Date.now(), over: false };
    A.go({ name: "match" }, A.cur().name === "match");
  }
  function vMatch() {
    if (!MT) return vMatchHome();
    var M = MT.M, n = Object.keys(MT.done).length;
    if (MT.over) {
      var stars = MT.miss === 0 ? 3 : MT.miss <= 2 ? 2 : 1;
      return A.header("🃏 " + M.name, M.color) + '<main class="wrap result"><div class="res-card" style="--c:' + M.color + '">' + A.owl(100, "bounce") + "<h2>Hepsini eşleştirdin! 🎉</h2>" + '<div class="bigstars">' + A.starsHtml(stars, true) + "</div>" +
        '<div class="muted">Hata: ' + MT.miss + " · Süre: " + A.mmss((MT.end - MT.start) / 1000) + " · ⭐ +3</div></div>" +
        '<button class="wide-btn" style="--c:' + M.color + '" data-act="matchStart" data-k="' + M.key + '">🔄 Yeni Tur</button><button class="wide-btn ghost" style="--c:#06A77D" data-act="matchHome">🃏 Diğer Oyunlar</button></main>';
    }
    var col = function (arr, side) {
      return arr.map(function (i) {
        var done = MT.done[i], cls = "mcard" + (done ? " done" : "") + (side === "L" && MT.selL === i ? " sel" : "") + (side === "R" && MT.wrongR === i ? " bad" : "");
        return '<button class="' + cls + '" data-act="matchPick" data-side="' + side + '" data-i="' + i + '"' + (done ? " disabled" : "") + ">" + h(MT.pairs[i][side === "L" ? 0 : 1]) + "</button>";
      }).join("");
    };
    return A.header("🃏 " + M.name, M.color, '<span class="pill">' + n + "/" + MT.pairs.length + "</span>") + '<main class="wrap">' +
      '<p class="hint">' + (MT.selL === null ? "Soldan bir kart seç 👈" : "Şimdi sağdan eşini seç 👉") + " · Hata: " + MT.miss + "</p>" +
      '<div class="mgrid" style="--c:' + M.color + '"><div class="mcol">' + col(MT.left, "L") + '</div><div class="mcol">' + col(MT.right, "R") + "</div></div></main>";
  }

  // =============== HIZ YARIŞI ===============
  var SP = null, spTimer = null;
  function spQ() {
    var t = A.rnd(["+", "−", "×", "÷"]), a, b, ans;
    if (t === "+") { a = 10 + Math.floor(Math.random() * 90); b = 5 + Math.floor(Math.random() * 60); ans = a + b; }
    else if (t === "−") { a = 30 + Math.floor(Math.random() * 70); b = 5 + Math.floor(Math.random() * (a - 5)); ans = a - b; }
    else if (t === "×") { a = 2 + Math.floor(Math.random() * 9); b = 2 + Math.floor(Math.random() * 9); ans = a * b; }
    else { b = 2 + Math.floor(Math.random() * 9); ans = 2 + Math.floor(Math.random() * 9); a = b * ans; }
    var set = {}; set[ans] = 1; var o = [ans];
    while (o.length < 4) { var d = ans + (Math.random() < 0.5 ? -1 : 1) * (1 + Math.floor(Math.random() * (t === "×" ? 10 : 6))); if (d >= 0 && !set[d]) { set[d] = 1; o.push(d); } }
    return { q: a + " " + t + " " + b, ans: ans, o: A.shuffle(o) };
  }
  function stopSp() { if (spTimer) { clearInterval(spTimer); spTimer = null; } }
  function startSp() {
    stopSp();
    SP = { left: 60, score: 0, miss: 0, q: spQ(), over: false, flash: "" };
    A.go({ name: "speed" }, A.cur().name === "speed");
    var last = Date.now();
    spTimer = setInterval(function () {
      if (!SP || A.cur().name !== "speed") { stopSp(); return; }
      var now = Date.now(); SP.left -= (now - last) / 1000; last = now;
      var bar = document.getElementById("sp-bar"), tx = document.getElementById("sp-t");
      if (bar) bar.style.width = Math.max(0, SP.left / 60 * 100) + "%";
      if (tx) tx.textContent = Math.ceil(Math.max(0, SP.left));
      if (SP.left <= 0) {
        stopSp(); SP.over = true;
        var g = G(), rec = SP.score > g.speed.best; if (rec) g.speed.best = SP.score;
        SP.rec = rec; addStars(Math.floor(SP.score / 3));
        if (rec || SP.score >= 15) { A.confetti(); A.sfx.win(); }
        A.render(true);
      }
    }, 200);
  }
  function vSpeed() {
    if (!SP) return vGames();
    if (SP.over) {
      return A.header("⚡ Hız Yarışı", "#EF476F") + '<main class="wrap result"><div class="res-card" style="--c:#EF476F">' + A.owl(100, "bounce") +
        "<h2>" + (SP.rec ? "YENİ REKOR! 🏆" : "Süre doldu! ⏰") + '</h2><div class="ring" style="--p:' + Math.min(100, SP.score * 4) + '"><span><small>DOĞRU</small><b>' + SP.score + "</b></span></div>" +
        '<div class="muted">Yanlış: ' + SP.miss + " · Rekorun: " + G().speed.best + " · ⭐ +" + Math.floor(SP.score / 3) + "</div></div>" +
        '<button class="wide-btn" style="--c:#EF476F" data-act="speedStart">⚡ Tekrar Yarış</button><button class="wide-btn ghost" style="--c:' + COLOR + '" data-act="games">🎮 Oyunlar</button></main>';
    }
    return A.header("⚡ Hız Yarışı", "#EF476F", '<span class="pill">✔ ' + SP.score + "</span>") +
      '<div class="pbar" style="--c:#EF476F"><i id="sp-bar" style="width:' + (SP.left / 60 * 100) + '%"></i></div>' +
      '<main class="wrap"><div class="sp-time">⏱️ <b id="sp-t">' + Math.ceil(SP.left) + '</b> sn</div>' +
      '<div class="sp-q ' + SP.flash + '">' + SP.q.q + " = ?</div>" +
      '<div class="sp-opts">' + SP.q.o.map(function (v) { return '<button class="sp-o" data-act="speedPick" data-v="' + v + '">' + v + "</button>"; }).join("") + "</div>" +
      '<p class="hint">Ne kadar hızlı, o kadar çok puan! Yanlışta süre durmaz, hemen sonrakine geç. 💨</p></main>';
  }

  A.MATCH_SETS = MATCH_SETS; A.CW_SETS = CW_SETS;
  // =============== KAYIT ===============
  A.register(
    { games: vGames, advHome: vAdvHome, advLevel: vAdvLevel, cwHome: vCwHome, cw: vCw, matchHome: vMatchHome, match: vMatch, speed: vSpeed },
    {
      games: function () { A.go({ name: "games" }); },
      advHome: function () { A.go({ name: "advHome", s: G().lastAdv || "mat" }); },
      advSubj: function (d) { A.cur().s = d.s; G().lastAdv = d.s; A.save(); A.render(true); },
      advPlay: function (d) { startLevel(A.cur().s || "mat", +d.i); },
      advPick: function (d) {
        var L = LV; if (!L || L.ans !== null) return;
        var j = +d.j, c = L.qs[L.k], ok = c.opts[j].c; L.ans = j;
        var st = A.st(); st.answered++;
        if (ok) { L.ok++; st.correct++; A.sfx.ok(); } else { L.hearts--; A.sfx.bad(); A.addWrong(c.raw, { k: "oyun", t: "🗺️ Bilgi Macerası" }); }
        A.logAct(c.raw && c.raw.s, 1, ok ? 1 : 0, 0);
        A.save(); A.render();
        var fb = document.getElementById("fb"); if (fb && fb.scrollIntoView) fb.scrollIntoView({ behavior: "smooth", block: "center" });
      },
      advNextQ: function () { var L = LV; if (L.hearts <= 0 || L.k >= L.qs.length - 1) { endLevel(); return; } L.k++; L.ans = null; A.render(true); },
      advSpeak: function () { var c = LV.qs[LV.k]; A.speak((c.raw.p ? c.raw.p + ". " : "") + c.raw.q + ". " + c.opts.map(function (o, j) { return "ABCD"[j] + ") " + o.x; }).join(". ")); },
      advNext: function () { var L = LV; A.back(); startLevel(L.sk, L.i + 1); },
      advRetry: function () { var L = LV; A.back(); startLevel(L.sk, L.i); },
      advBack: function () { A.back(); },
      cwHome: function () { A.go({ name: "cwHome" }); },
      cwStart: function (d) { newCW(d.set); var c = A.cur(); A.go({ name: "cw" }, c.name === "cw"); },
      cwCell: function (d) {
        var k = d.k, pz = CW.pz, idx = [];
        pz.words.forEach(function (w, i) { if (wordCells(w).indexOf(k) >= 0) idx.push(i); });
        if (k === CW.cur && idx.length > 1) CW.sel = idx[0] === CW.sel ? idx[1] : idx[0];
        else if (idx.indexOf(CW.sel) < 0) CW.sel = idx[0];
        CW.cur = k; CW.checked = false; A.render();
      },
      cwClue: function (d) { CW.sel = +d.i; var cells = wordCells(CW.pz.words[CW.sel]); CW.cur = cells.filter(function (k) { return !CW.typed[k]; })[0] || cells[0]; A.render(); window.scrollTo({ top: 0, behavior: "smooth" }); },
      cwKey: function (d) {
        if (CW.done) return;
        var wasLast = wordCells(CW.pz.words[CW.sel]).every(function (k) { return k === CW.cur || CW.typed[k]; });
        CW.typed[CW.cur] = d.l; CW.checked = false; A.sfx.tap();
        if (wasLast) cwNextEmpty(); else cwAdvance(1);
        cwCheckDone(); A.render();
      },
      cwDel: function () { if (CW.typed[CW.cur]) CW.typed[CW.cur] = ""; else { cwAdvance(-1); CW.typed[CW.cur] = ""; } CW.checked = false; A.render(); },
      cwHint: function () {
        if (CW.done) return;
        if (CW.typed[CW.cur] && norm(CW.typed[CW.cur]) === CW.pz.cells[CW.cur]) cwNextEmpty();
        CW.typed[CW.cur] = CW.pz.cells[CW.cur]; CW.hints++; CW.checked = false;
        cwNextEmpty(); cwCheckDone(); A.render();
      },
      cwCheck: function () {
        CW.checked = true;
        if (!cwCheckDone()) { var wrong = Object.keys(CW.typed).filter(function (k) { return CW.typed[k] && norm(CW.typed[k]) !== CW.pz.cells[k]; }).length; A.toast(wrong ? "🔴 " + wrong + " harf yanlış, kırmızıları düzelt" : "👍 Şu ana kadar hepsi doğru, devam!"); }
        A.render();
      },
      matchHome: function () { A.go({ name: "matchHome" }); },
      matchStart: function (d) { startMatch(d.k); },
      matchPick: function (d) {
        var i = +d.i;
        if (d.side === "L") { MT.selL = i; MT.wrongR = null; A.sfx.tap(); A.render(); return; }
        if (MT.selL === null) { A.toast("Önce soldan bir kart seç 👈"); return; }
        if (MT.selL === i) {
          MT.done[i] = true; MT.selL = null; MT.wrongR = null; A.sfx.ok();
          if (Object.keys(MT.done).length === MT.pairs.length) {
            MT.over = true; MT.end = Date.now();
            var stars = MT.miss === 0 ? 3 : MT.miss <= 2 ? 2 : 1, g = G(); g.match[MT.M.key] = Math.max(g.match[MT.M.key] || 0, stars);
            addStars(3); A.confetti(); A.sfx.win(); A.render(true); return;
          }
        } else { MT.miss++; MT.wrongR = i; A.sfx.bad(); }
        A.render();
      },
      speedStart: function () { startSp(); },
      speedPick: function (d) {
        if (!SP || SP.over) return;
        if (+d.v === SP.q.ans) { SP.score++; SP.flash = "okf"; A.sfx.ok(); } else { SP.miss++; SP.flash = "badf"; A.sfx.bad(); }
        SP.q = spQ(); A.render();
      }
    }
  );
  A.onLeave.advLevel = function () {
    if (LV && !LV.over && LV.k + (LV.ans !== null ? 1 : 0) > 0) {
      A.confirmModal("Bölümden çıkmak istiyor musun? Bu bölümü baştan oynaman gerekir.", "Çık", function () { LV.over = true; A.back(); }, "Devam et");
      return true;
    }
  };
  A.onLeave.speed = function () { stopSp(); };
})();
