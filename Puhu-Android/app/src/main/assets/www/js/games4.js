// Fen ve Türkçe oyunları: Mini Laboratuvar (tahmin et, deneyi yap), Sağlıklı Tabak (dengeli beslenme),
// Cümle Treni (kelime vagonlarını sıraya diz, noktalamayı seç).
(function () {
  "use strict";
  var A = window.AB; if (!A) return;
  var h = A.h;
  function G() { var st = A.st(); st.game = st.game || {}; st.game.best = st.game.best || {}; return st.game; }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function fbHtml(ok, title, text, cls) { return '<div class="fb ' + (ok ? "ok" : "bad") + (cls ? " " + cls : "") + '" id="fb">' + A.owl(48, ok ? "bounce" : "") + "<div><b>" + title + "</b>" + (text ? "<p>" + text + "</p>" : "") + "</div></div>"; }
  function scrollFb() { setTimeout(function () { var f = document.getElementById("fb"); if (f && f.scrollIntoView) f.scrollIntoView({ behavior: "smooth", block: "center" }); }, 60); }
  function finishRun(key, stars, add) {
    var g = G(), st = A.st();
    g.best[key] = Math.max(g.best[key] || 0, stars);
    st.stars += add; A.touchStreak(); A.save(); A.gameDone(); if (stars >= 2) A.confetti(); A.sfx.win();
    if (A.checkAch) A.checkAch();
  }
  function resultHtml(title, C, stars, line, again, extra) {
    return '<main class="wrap result"><div class="res-card" style="--c:' + C + '">' + A.owl(104, "bounce") + "<h2>" + title + '</h2><div class="bigstars">' + A.starsHtml(stars, true) +
      '</div><div class="muted">' + line + "</div></div>" + (extra || "") +
      '<button class="wide-btn" style="--c:' + C + '" data-act="' + again + '">🔄 Yeniden Oyna</button>' +
      '<button class="wide-btn ghost" style="--c:#F3722C" data-act="g2Back">🎮 Oyunlara Dön</button></main>';
  }

  // =====================================================================
  // 🧪 MİNİ LABORATUVAR
  // =====================================================================
  var MC = "#3A0CA3", ML_N = 8, ML;
  // Her deney türü: soru, seçenekler, nesneler (doğru cevap indeksiyle) ve açıklama
  var LAB = {
    sink: {
      name: "Batar mı, yüzer mi?", tool: "💧 Su dolu akvaryum", q: function (o) { return o.e + " <b>" + o.n + "</b> suya bırakılınca ne olur?"; },
      opts: ["🛟 Yüzer", "⚓ Batar"],
      items: [["🪵", "Tahta parçası", 0], ["🔑", "Demir anahtar", 1], ["🏐", "Plastik top", 0], ["🪨", "Taş", 1], ["🍎", "Elma", 0], ["🧊", "Buz küpü", 0],
        ["🔩", "Vida", 1], ["🧽", "Sünger", 0], ["🍾", "Mantar tıpa", 0], ["🔮", "Cam bilye", 1], ["🥄", "Metal kaşık", 1], ["🍂", "Kuru yaprak", 0], ["🕯️", "Mum", 0], ["✂️", "Makas", 1]],
      why: function (o, c) { return c === 0 ? o.n + " sudan <b>hafif</b> kaldığı için su yüzeyinde kalır." : o.n + " aynı büyüklükteki sudan <b>ağır</b> olduğu için dibe çöker."; }
    },
    mag: {
      name: "Mıknatıs çeker mi?", tool: "🧲 Güçlü bir mıknatıs", q: function (o) { return o.e + " <b>" + o.n + "</b> mıknatısa yaklaştırılınca ne olur?"; },
      opts: ["🧲 Çeker", "🚫 Çekmez"],
      items: [["📎", "Ataş", 0], ["🔩", "Demir vida", 0], ["📌", "Raptiye", 0], ["🪛", "Demir çivi", 0], ["🗝️", "Demir anahtar", 0],
        ["🪵", "Tahta kalem", 1], ["🧻", "Kâğıt", 1], ["🥤", "Plastik bardak", 1], ["🥫", "Alüminyum folyo", 1], ["🧶", "Yün", 1], ["💍", "Altın yüzük", 1], ["🪟", "Cam parçası", 1], ["🧽", "Silgi", 1], ["🟠", "Bakır tel", 1]],
      why: function (o, c) { return c === 0 ? "Mıknatıs <b>demir</b>, nikel ve kobalt içeren maddeleri çeker. " + o.n + " demirden yapıldığı için çekildi." : "Mıknatıs yalnızca demir, nikel ve kobalt gibi maddeleri çeker. " + o.n + " bunlardan yapılmadığı için <b>çekilmez</b>."; }
    },
    dis: {
      name: "Suda çözünür mü?", tool: "🥛 Bir bardak su ve kaşık", q: function (o) { return "Bir bardak suya " + o.e + " <b>" + lc(o.n) + "</b> koyup karıştırırsak ne olur?"; },
      opts: ["✨ Çözünür, görünmez olur", "👀 Çözünmez, ayrı kalır"],
      items: [["🍬", "Şeker", 0], ["🧂", "Tuz", 0], ["🏖️", "Kum", 1], ["🫒", "Zeytinyağı", 1], ["🍚", "Pirinç", 1], ["🫘", "Mercimek", 1], ["🪨", "Çakıl taşı", 1], ["🪵", "Talaş", 1]],
      why: function (o, c) { return c === 0 ? o.n + " su içinde dağılıp gözle görülmeyecek kadar küçük parçalara ayrılır; buna <b>çözünme</b> denir. Su tatlanır ya da tuzlanır ama " + o.n.toLocaleLowerCase("tr") + " görünmez." : o.n + " suda çözünmez; karıştırsak bile " + (o.n === "Zeytinyağı" ? "suyun <b>üstünde</b> toplanır." : "bir süre sonra bardağın <b>dibine</b> çöker."); }
    },
    heat: {
      name: "Isı maddeyi nasıl değiştirir?", tool: "🔥 Isıtıcı ve ❄️ dondurucu", q: function (o) { return o.q; },
      opts: ["💧 Erir", "🧊 Donar", "☁️ Buharlaşır"],
      items: [{ e: "🧊", n: "Buz", q: "🧊 <b>Buz</b> küpünü sıcak bir tabağa koyarsak ne olur?", c: 0, to: "💧", w: "Buz ısı alınca <b>erir</b> ve katı hâlden sıvı hâle geçer." },
        { e: "🍫", n: "Çikolata", q: "🍫 <b>Çikolatayı</b> güneşte bırakırsak ne olur?", c: 0, to: "🫗", w: "Çikolata ısı alınca yumuşar ve <b>erir</b>: katıdan sıvıya geçer." },
        { e: "🧈", n: "Tereyağı", q: "🧈 <b>Tereyağını</b> sıcak tavaya koyarsak ne olur?", c: 0, to: "🫗", w: "Tereyağı ısı alınca <b>erir</b> ve sıvı hâle gelir." },
        { e: "🕯️", n: "Mum", q: "🕯️ Yanan <b>mumun</b> fitilinin çevresindeki mum ne olur?", c: 0, to: "💧", w: "Alevin ısısıyla mum <b>erir</b>, sıvı mum damlaları oluşur." },
        { e: "💧", n: "Su", q: "💧 Bir kap <b>suyu</b> dondurucuya koyarsak ne olur?", c: 1, to: "🧊", w: "Su ısı verip soğuyunca <b>donar</b>: sıvı hâlden katı hâle (buza) geçer." },
        { e: "🧃", n: "Meyve suyu", q: "🧃 <b>Meyve suyunu</b> kalıba koyup dondurucuya koyarsak ne olur?", c: 1, to: "🍧", w: "Meyve suyu soğuyunca <b>donar</b>, böylece buzlu meyve tatlısı olur." },
        { e: "🫖", n: "Çaydanlıktaki su", q: "🫖 Ocaktaki <b>çaydanlığın suyu</b> uzun süre kaynarsa ne olur?", c: 2, to: "☁️", w: "Kaynayan su ısı alarak <b>buharlaşır</b>: sıvı hâlden gaz hâline geçer, su azalır." },
        { e: "👕", n: "Islak çamaşır", q: "👕 Güneşe asılan <b>ıslak çamaşırdaki su</b> ne olur?", c: 2, to: "☀️", w: "Güneşin ısısıyla su <b>buharlaşır</b> ve havaya karışır; çamaşır kurur." },
        { e: "🌊", n: "Su birikintisi", q: "🌊 Yağmurdan sonra oluşan <b>su birikintisi</b> güneşli bir günde ne olur?", c: 2, to: "☁️", w: "Güneşin ısısıyla birikintideki su <b>buharlaşır</b> ve kaybolur." }],
      why: function (o) { return o.w; }
    },
    light: {
      name: "Işık kaynağı mı?", tool: "🔦 Karanlık oda", q: function (o) { return "Karanlık bir odada " + o.e + " <b>" + lc(o.n) + "</b> kendi ışığını üretir mi?"; },
      opts: ["💡 Evet, ışık kaynağıdır", "🌑 Hayır, ışık kaynağı değildir"],
      items: [["☀️", "Güneş", 0], ["🕯️", "Yanan mum", 0], ["🔦", "Açık el feneri", 0], ["🐞", "Ateş böceği", 0], ["⭐", "Yıldız", 0], ["💡", "Yanan ampul", 0],
        ["🌕", "Ay", 1], ["🪞", "Ayna", 1], ["🪐", "Gezegen", 1], ["📕", "Kitap", 1], ["🥄", "Parlak kaşık", 1]],
      why: function (o, c) { return c === 0 ? o.n + " kendi ışığını üretir, bu yüzden bir <b>ışık kaynağıdır</b>." : o.n + " kendi ışığını üretmez" + (/Ay|Ayna|kaşık|Gezegen/.test(o.n) ? "; parlak görünmesinin nedeni üzerine düşen ışığı <b>yansıtmasıdır</b>." : ", ışık olmadan karanlıkta görünmez."); }
    },
    elec: {
      name: "Lamba yanar mı?", tool: "🔋 Pil, kablolar ve ampul", q: function (o) { return "Devredeki boşluğu " + o.e + " <b>" + lc(o.n) + "</b> ile tamamlarsak ampul yanar mı?"; },
      opts: ["💡 Yanar", "⚫ Yanmaz"],
      items: [["🟠", "Bakır tel", 0], ["🪛", "Demir çivi", 0], ["📎", "Metal ataş", 0], ["🥫", "Alüminyum folyo", 0], ["🗝️", "Metal anahtar", 0],
        ["🪵", "Tahta çubuk", 1], ["📏", "Plastik cetvel", 1], ["🧽", "Silgi", 1], ["🧻", "Kâğıt", 1], ["🪟", "Cam çubuk", 1], ["🎈", "Balon", 1]],
      why: function (o, c) { return c === 0 ? o.n + " elektriği <b>iyi iletir</b> (iletken). Devre tamamlanır, ampul yanar." : o.n + " elektriği <b>iletmez</b> (yalıtkan). Devre tamamlanmaz, ampul yanmaz."; }
    }
  };
  var LAB_KEYS = ["sink", "mag", "dis", "heat", "light", "elec"];
  function lc(n) { return /^(Ay|Güneş)$/.test(n) ? n : n.toLocaleLowerCase("tr"); }
  function labItem(k, it) { return Array.isArray(it) ? { e: it[0], n: it[1], c: it[2] } : it; }
  function mlRounds() {
    var keys = A.shuffle(LAB_KEYS.slice()), out = [], used = {};
    for (var i = 0; i < ML_N; i++) {
      var k = keys[i % keys.length], L = LAB[k], it;
      do { it = labItem(k, pick(L.items)); } while (used[k + it.n]);
      used[k + it.n] = 1; out.push({ k: k, o: it });
    }
    return A.shuffle(out);
  }
  function mlStart() { ML = { r: mlRounds(), i: 0, ans: null, ok: 0, log: [] }; A.go({ name: "ml" }); }
  function stage(R, done) {
    var o = R.o, c = o.c, cls = done ? " run" : "";
    switch (R.k) {
      case "sink": return '<div class="ml-st ml-tank' + cls + '"><span class="ml-obj ' + (done ? (c ? "sink" : "float") : "") + '">' + o.e + '</span><i class="ml-water"></i></div>';
      case "mag": return '<div class="ml-st ml-magbox' + cls + '"><span class="ml-mag">🧲</span><span class="ml-obj ' + (done ? (c ? "stay" : "pull") : "") + '">' + o.e + "</span></div>";
      case "dis": return '<div class="ml-st ml-glass' + cls + '"><span class="ml-obj ' + (done ? (c ? (o.n === "Zeytinyağı" ? "top" : "sink") : "melt") : "drop") + '">' + o.e + '</span><i class="ml-water ' + (done && !c ? "tint" : "") + '"></i></div>';
      case "heat": return '<div class="ml-st ml-heat' + cls + '"><span class="ml-src">' + (c === 1 ? "❄️" : "🔥") + '</span><span class="ml-obj">' + o.e + "</span>" + (done ? '<span class="ml-arrow">➜</span><span class="ml-to">' + o.to + "</span>" : "") + "</div>";
      case "light": return '<div class="ml-st ml-dark' + cls + '"><span class="ml-obj ' + (done ? (c ? "dim" : "glow") : "") + '">' + o.e + "</span></div>";
      case "elec": return '<div class="ml-st ml-circ' + cls + '"><span class="ml-bat">🔋</span><i class="ml-wire"></i><span class="ml-gap">' + o.e + '</span><i class="ml-wire"></i><span class="ml-bulb ' + (done && !c ? "on" : "") + '">💡</span></div>';
    }
    return "";
  }
  function vMlHome() {
    var b = G().best.ml;
    return A.header("🧪 Mini Laboratuvar", MC) + '<main class="wrap">' +
      '<div class="kc-intro" style="background:linear-gradient(135deg,#3A0CA3,#7209B7)">' + A.owl(84, "bounce") + "<div><b>Laboratuvara hoş geldin, bilim insanı!</b><p>Önce <b>tahmin et</b>, sonra deneyi yap ve ne olduğunu gör. Her deneyden sonra Puhu nedenini anlatacak. 🔬</p></div></div>" +
      '<div class="kc-rules"><div>💧 Batar mı yüzer mi? · 🧲 Mıknatıs çeker mi?</div><div>🥛 Suda çözünür mü? · 🔥 Isı maddeyi nasıl değiştirir?</div><div>🔦 Işık kaynağı mı? · 🔋 Lamba yanar mı?</div><div>📓 Sonunda bütün deneylerin <b>deney defterinde</b> toplanır.</div></div>' +
      (b ? '<p class="muted center">En iyi sonucun: ' + "★".repeat(b) + "</p>" : "") +
      '<button class="wide-btn" style="--c:' + MC + '" data-act="mlStart">🧪 Deneylere Başla</button></main>';
  }
  function vMl() {
    if (!ML) return vMlHome();
    var hd = A.header("🧪 Mini Laboratuvar", MC, '<span class="pill">' + Math.min(ML.i + 1, ML_N) + "/" + ML_N + "</span>");
    if (ML.i >= ML_N) {
      var s = ML.ok >= 8 ? 3 : ML.ok >= 6 ? 2 : 1;
      var book = '<div class="ml-book"><h3>📓 Deney Defterim</h3>' + ML.log.map(function (l) { return "<div><span>" + l.e + "</span><p><b>" + h(l.n) + "</b> · " + l.t + "</p><i>" + (l.ok ? "✅" : "❌") + "</i></div>"; }).join("") + "</div>";
      return hd + resultHtml(s === 3 ? "Harika bir bilim insanısın! 🔬" : s === 2 ? "Deneyler başarılı! 🧪" : "Her deney yeni bir şey öğretir 🙂", MC, s, ML_N + " tahminden " + ML.ok + " tanesi doğru · ⭐ +" + ML.ok, "mlStart", book);
    }
    var R = ML.r[ML.i], L = LAB[R.k], done = ML.ans !== null, body = "";
    body += '<div class="ml-card"><div class="ml-h"><b>' + L.name + "</b><small>" + L.tool + "</small></div>" + stage(R, done) + '<p class="ml-q">' + L.q(R.o) + "</p></div>";
    body += '<div class="opts">' + L.opts.map(function (t, j) {
      var cls = done ? (j === R.o.c ? "ok" : j === ML.ans ? "bad" : "dim") : "";
      return '<button class="opt ' + cls + '" data-act="mlPick" data-j="' + j + '"' + (done ? " disabled" : "") + '><span class="L">' + "ABC"[j] + '</span><span class="ot">' + t + "</span></button>";
    }).join("") + "</div>";
    if (done) {
      var ok = ML.ans === R.o.c;
      body += fbHtml(ok, ok ? pick(["Tahminin doğru! 🎯", "Bilim insanı gibi düşündün! 🔬", "Aynen öyle oldu! ✨"]) : "Deney başka sonuç verdi 🧐", L.why(R.o, R.o.c), "ml-late");
      body += '<button class="wide-btn ml-late" style="--c:' + MC + '" data-act="mlNext">' + (ML.i + 1 < ML_N ? "➡️ Sonraki Deney" : "📓 Deney Defterini Gör") + "</button>";
    } else body += '<p class="muted center">🤔 Önce tahminini seç, deney hemen başlayacak!</p>';
    return hd + '<main class="wrap">' + body + "</main>";
  }

  // =====================================================================
  // 🥗 SAĞLIKLI TABAK
  // =====================================================================
  var TC = "#2B9348", TB_N = 6, TB;
  var GRP = {
    s: { n: "Süt grubu", c: "#4CC9F0", e: "🥛" }, p: { n: "Et-yumurta-baklagil", c: "#E63946", e: "🍗" },
    m: { n: "Sebze-meyve", c: "#52B788", e: "🥦" }, t: { n: "Tahıl", c: "#E9C46A", e: "🍞" }, j: { n: "Abur cubur", c: "#6C757D", e: "🍟" }
  };
  // [emoji, ad, grup, mevsimler(y=yaz,k=kış,i=ilkbahar,s=sonbahar)]
  var FOODS = [["🥛", "Süt", "s"], ["🧀", "Peynir", "s"], ["🥣", "Yoğurt", "s"], ["🫗", "Ayran", "s"],
    ["🥚", "Yumurta", "p"], ["🍗", "Tavuk", "p"], ["🐟", "Balık", "p"], ["🥩", "Köfte", "p"], ["🫘", "Kuru fasulye", "p"], ["🍲", "Mercimek çorbası", "p"],
    ["🍞", "Tam buğday ekmeği", "t"], ["🍚", "Pilav", "t"], ["🍝", "Makarna", "t"], ["🍛", "Bulgur pilavı", "t"], ["🌾", "Yulaf", "t"],
    ["🍉", "Karpuz", "m", "y"], ["🍑", "Şeftali", "m", "y"], ["🍒", "Kiraz", "m", "y"], ["🍅", "Domates", "m", "y"], ["🥒", "Salatalık", "m", "y"],
    ["🍊", "Portakal", "m", "k"], ["🍋", "Limon", "m", "k"], ["🥬", "Ispanak", "m", "k"], ["🥦", "Brokoli", "m", "k"],
    ["🍐", "Armut", "m", "s"], ["🍎", "Elma", "m", "s"], ["🍇", "Üzüm", "m", "s"], ["🍓", "Çilek", "m", ""], ["🥕", "Havuç", "m", "k"],
    ["🍟", "Cips", "j"], ["🥤", "Gazlı içecek", "j"], ["🍭", "Lolipop şeker", "j"], ["🍩", "Kremalı çörek", "j"], ["🍫", "Paketli gofret", "j"]];
  var SEASON = { y: "yaz", k: "kış", s: "sonbahar", i: "ilkbahar" };
  function food(f) { return { e: f[0], n: f[1], g: f[2], ss: f[3] || "" }; }
  var ALLF = FOODS.map(food);
  // Sipariş türleri: her biri gerekli koşulları ve kontrol işlevini taşır
  function orders() {
    var se = pick(["y", "k", "s"]);
    return [
      { who: "👧", nm: "Elif", txt: "Okula gitmeden önce <b>dengeli bir kahvaltı</b> istiyorum!", need: [["s", 1], ["t", 1], ["m", 1], ["p", 1]], max: 5, tip: "Dengeli tabakta 4 besin grubunun hepsinden bir besin bulunur." },
      { who: "⚽", nm: "Futbolcu Kerem", txt: "Maçtan önce <b>enerji</b> lazım! Tahıl grubundan <b>2 besin</b> olsun, yanına bir meyve.", need: [["t", 2], ["m", 1]], max: 4, tip: "Tahıllar (ekmek, pilav, makarna, bulgur) bol <b>karbonhidrat</b> içerir; karbonhidratlar vücudumuza enerji verir." },
      { who: "👵", nm: "Babaanne", txt: "Kemiklerim ve dişlerim için <b>kalsiyum</b> lazım. Süt grubundan <b>2 besin</b> koy, yanına bir tahıl.", need: [["s", 2], ["t", 1]], max: 4, tip: "Süt, peynir, yoğurt ve ayran <b>kalsiyum</b> açısından zengindir; kemik ve dişleri güçlendirir." },
      { who: "🧒", nm: "Büyüyen Mert", txt: "Kaslarım büyüsün istiyorum! <b>Protein</b> veren <b>2 besin</b> ve bir sebze ya da meyve olsun.", need: [["p", 2], ["m", 1]], max: 4, tip: "Et, tavuk, balık, yumurta ve kuru baklagiller <b>protein</b> açısından zengindir; büyümemizi sağlar." },
      { who: "🤧", nm: "Üşüyen Defne", txt: "Hastalıklardan korunmak istiyorum. Sebze-meyve grubundan <b>3 besin</b> koyar mısın?", need: [["m", 3]], max: 4, tip: "Sebze ve meyveler <b>vitamin ve mineral</b> açısından zengindir; vücudumuzu hastalıklara karşı korur." },
      { who: "🌦️", nm: "Puhu", txt: "Şimdi <b>" + SEASON[se] + "</b> mevsimindeyiz. Öğle yemeğine <b>mevsiminde yetişen</b> bir meyve ya da sebze, bir protein ve bir tahıl koy.", need: [["p", 1], ["t", 1], ["m", 1]], season: se, max: 4, tip: "Besinleri <b>mevsiminde</b> tüketmeliyiz; mevsiminde yetişen meyve ve sebzeler daha besleyici ve lezzetlidir." },
      { who: "🎒", nm: "Gezgin Asya", txt: "Okul gezisi için <b>beslenme çantası</b> hazırla: bir tahıl, bir süt grubu besini ve bir meyve. <b>Abur cubur olmasın!</b>", need: [["t", 1], ["s", 1], ["m", 1]], max: 4, tip: "Beslenme çantasına cips, gazlı içecek ve şekerleme yerine besleyici yiyecekler koymalıyız." }
    ];
  }
  function shelfFor(o) {
    var out = [], have = {};
    function add(f) { if (!have[f.n]) { have[f.n] = 1; out.push(f); } }
    o.need.forEach(function (n) {
      var pool = ALLF.filter(function (f) { return f.g === n[0] && (!o.season || n[0] !== "m" || f.ss === o.season); });
      A.shuffle(pool).slice(0, n[1] + 1).forEach(add);
    });
    if (o.season) A.shuffle(ALLF.filter(function (f) { return f.g === "m" && f.ss && f.ss !== o.season; })).slice(0, 3).forEach(add);
    A.shuffle(ALLF.filter(function (f) { return f.g === "j"; })).slice(0, 3).forEach(add);
    A.shuffle(ALLF.filter(function (f) { return f.g !== "j"; })).forEach(function (f) { if (out.length < 12) add(f); });
    return A.shuffle(out.slice(0, 12));
  }
  function tbStart() {
    var os = A.shuffle(orders()), first = os.filter(function (o) { return o.nm === "Elif"; })[0];
    os = [first].concat(os.filter(function (o) { return o !== first; })).slice(0, TB_N);
    TB = { o: os, i: 0, plate: [], shelf: shelfFor(os[0]), done: null, tries: 0, perfect: 0, pts: 0 };
    A.go({ name: "tb" });
  }
  function tbCheck(o, plate) {
    var cnt = { s: 0, p: 0, m: 0, t: 0, j: 0 }, rows = [];
    plate.forEach(function (f) { cnt[f.g]++; });
    o.need.forEach(function (n) { rows.push({ ok: cnt[n[0]] >= n[1], t: GRP[n[0]].e + " " + GRP[n[0]].n + (n[1] > 1 ? " × " + n[1] : "") + " (" + Math.min(cnt[n[0]], n[1]) + "/" + n[1] + ")" }); });
    if (o.season) {
      var off = plate.filter(function (f) { return f.g === "m" && f.ss && f.ss !== o.season; }), on = plate.filter(function (f) { return f.g === "m" && f.ss === o.season; });
      rows.push({ ok: on.length > 0 && !off.length, t: "🌦️ " + SEASON[o.season] + " mevsiminin meyve ya da sebzesi" + (off.length ? " (" + off.map(function (f) { return f.n + " " + SEASON[f.ss] + " meyvesi/sebzesi"; }).join(", ") + ")" : "") });
    }
    rows.push({ ok: !cnt.j, t: "🚫 Abur cubur yok" + (cnt.j ? " (" + plate.filter(function (f) { return f.g === "j"; }).map(function (f) { return f.n; }).join(", ") + ")" : "") });
    return { rows: rows, ok: rows.every(function (r) { return r.ok; }) };
  }
  function vTbHome() {
    var b = G().best.tb;
    return A.header("🥗 Sağlıklı Tabak", TC) + '<main class="wrap">' +
      '<div class="kc-intro" style="background:linear-gradient(135deg,#247D3D,#4F7F12)">' + A.owl(84, "bounce") + "<div><b>Puhu'nun Lokantası açıldı!</b><p>Müşterilerin siparişlerini oku, raftan doğru besinleri seç ve <b>sağlıklı bir tabak</b> hazırla. 🍽️</p></div></div>" +
      '<div class="tb-groups">' + ["s", "p", "m", "t"].map(function (k) { return '<span style="--g:' + GRP[k].c + '">' + GRP[k].e + " " + GRP[k].n + "</span>"; }).join("") + "</div>" +
      '<div class="kc-rules"><div>👆 Raftaki bir besine dokun, tabağa eklensin. Tabaktakine dokun, geri çıksın.</div><div>🚫 Abur cubur (cips, gazlı içecek, şekerleme) tabağı bozar!</div><div>🌦️ Bazı siparişlerde <b>mevsim</b> önemli.</div></div>' +
      (b ? '<p class="muted center">En iyi sonucun: ' + "★".repeat(b) + "</p>" : "") +
      '<button class="wide-btn" style="--c:' + TC + '" data-act="tbStart">🍽️ Lokantayı Aç</button></main>';
  }
  function vTb() {
    if (!TB) return vTbHome();
    var hd = A.header("🥗 Sağlıklı Tabak", TC, '<span class="pill">' + Math.min(TB.i + 1, TB_N) + "/" + TB_N + "</span>");
    if (TB.i >= TB_N) {
      var s = TB.perfect >= 5 ? 3 : TB.perfect >= 3 ? 2 : 1;
      return hd + resultHtml(s === 3 ? "Usta aşçı! 👩‍🍳" : s === 2 ? "Müşteriler mutlu! 😋" : "Lokanta açık kaldı, iyi deneme! 🙂", TC, s, TB_N + " siparişten " + TB.perfect + " tanesini ilk denemede doğru hazırladın · ⭐ +" + TB.pts, "tbStart");
    }
    var o = TB.o[TB.i], done = TB.done, body = "";
    body += '<div class="tb-order"><span class="tb-who">' + o.who + "</span><div><small>" + o.nm + " diyor ki:</small><p>" + o.txt + "</p></div></div>";
    body += '<div class="tb-plate' + (done && done.ok ? " ok" : "") + '"><div class="tb-dish">' + (TB.plate.length ? TB.plate.map(function (f, j) {
      return '<button class="tb-f" data-act="tbOut" data-j="' + j + '"' + (done && done.ok ? " disabled" : "") + "><span>" + f.e + "</span><small>" + h(f.n) + "</small>" + (done ? '<i style="background:' + GRP[f.g].c + '">' + GRP[f.g].n + "</i>" : "") + "</button>";
    }).join("") : '<p class="muted">Tabak boş 🍽️<br>Raftan besin seç</p>') + '</div><small class="tb-cap">' + TB.plate.length + "/" + o.max + " besin</small></div>";
    if (done) {
      body += '<div class="tb-check">' + done.rows.map(function (r) { return '<div class="' + (r.ok ? "ok" : "bad") + '">' + (r.ok ? "✅ " : "❌ ") + r.t + "</div>"; }).join("") + "</div>";
      body += fbHtml(done.ok, done.ok ? pick(["Afiyet olsun! 😋", "Tam istediğim gibi! 🌟", "Çok sağlıklı bir tabak! 🥗"]) : TB.tries >= 2 ? "Puhu tabağı düzeltti 🦉" : "Tabakta eksik ya da fazla var 🤔", o.tip);
      body += done.ok || TB.tries >= 2 ? '<button class="wide-btn" style="--c:' + TC + '" data-act="tbNext">' + (TB.i + 1 < TB_N ? "🛎️ Sonraki Sipariş" : "🏁 Günü Bitir") + "</button>" :
        '<button class="wide-btn" style="--c:' + TC + '" data-act="tbFix">✏️ Tabağı Düzelt</button>';
    } else {
      body += '<div class="tb-shelf">' + TB.shelf.map(function (f, j) {
        var on = TB.plate.indexOf(f) >= 0;
        return '<button class="tb-item' + (on ? " on" : "") + '" data-act="tbIn" data-j="' + j + '"' + (on ? " disabled" : "") + "><span>" + f.e + "</span><small>" + h(f.n) + "</small></button>";
      }).join("") + "</div>";
      body += '<button class="wide-btn" style="--c:' + TC + '" data-act="tbServe"' + (TB.plate.length ? "" : " disabled") + ">🛎️ Servis Et</button>";
    }
    return hd + '<main class="wrap tb">' + body + "</main>";
  }

  // =====================================================================
  // 🚂 CÜMLE TRENİ
  // =====================================================================
  var CC = "#D62828", CT_N = 8, CT;
  // Her cümle: vagonlar (ilk vagon büyük harfle başlar, son vagon yüklemdir) ve noktalama işareti
  var SENT = [
    [["Elif", "bahçede", "kedisiyle", "oynadı"], "."], [["Kerem", "her sabah", "erkenden", "kahvaltı yapar"], "."],
    [["Annem", "pazardan", "taze domates", "aldı"], "."], [["Yarın", "okulumuzda", "bilim şenliği", "yapılacak"], "."],
    [["Zeynep", "kütüphaneden", "iki kitap", "ödünç aldı"], "."], [["Kuşlar", "sonbaharda", "sıcak ülkelere", "göç eder"], "."],
    [["Defne", "resim yarışmasında", "birinci oldu"], "."], [["Dedem", "köydeki bahçesine", "elma fidanı", "dikti"], "."],
    [["Bu akşam", "hep birlikte", "film", "izleyeceğiz"], "."], [["Mert", "teneffüste", "arkadaşlarıyla", "top oynadı"], "."],
    [["Arılar", "çiçeklerden", "nektar", "toplar"], "."], [["Puhu", "geceleri", "ağacın tepesinden", "etrafı izler"], "."],
    [["Öğretmenimiz", "bize", "yeni bir şarkı", "öğretti"], "."], [["Asya", "kış tatilinde", "babaannesini", "ziyaret etti"], "."],
    [["Emir", "her gün", "dişlerini", "iki kez", "fırçalar"], "."], [["Kardeşim", "dün akşam", "odasını", "tek başına", "topladı"], "."],
    [["Sınıfımız", "geri dönüşüm için", "plastik şişeleri", "ayrı bir kutuda", "biriktiriyor"], "."],
    [["Yusuf", "doğum gününde", "arkadaşlarına", "kendi yaptığı pastayı", "ikram etti"], "."],
    [["Yarınki gezide", "müzeyi de", "görecek miyiz"], "?"], [["Matematik ödevini", "akşam yemeğinden önce", "bitirdin mi"], "?"],
    [["Okulun bahçesine", "ne zaman", "ağaç dikeceğiz"], "?"], [["Bu kitabı", "sana", "kim", "hediye etti"], "?"],
    [["Hafta sonu", "parka", "bizimle", "gelir misin"], "?"], [["Kar tatilinde", "kuzenlerinle", "kartopu", "oynadın mı"], "?"],
    [["Eyvah,", "okul otobüsünü", "kaçırdık"], "!"], [["Yaşasın,", "yarın", "tatile", "çıkıyoruz"], "!"],
    [["Hurra,", "takımımız", "maçı", "kazandı"], "!"], [["Ah,", "en sevdiğim kalemi", "kaybettim"], "!"],
    [["Vay,", "gökyüzünde", "rengârenk bir gökkuşağı", "var"], "!"], [["Aman,", "bardaktaki süt", "yere döküldü"], "!"]
  ];
  var WCOL = ["#D42F3D", "#BF500F", "#A06400", "#4B7B2B", "#237A61", "#4F6B85"];
  function ctPickSentences() {
    var by = { ".": [], "?": [], "!": [] };
    A.shuffle(SENT.slice()).forEach(function (s) { by[s[1]].push(s); });
    var list = by["."].slice(0, 4).concat(by["?"].slice(0, 2), by["!"].slice(0, 2));
    // Kısa cümlelerden uzunlara doğru
    return A.shuffle(list).sort(function (a, b) { return a[0].length - b[0].length; });
  }
  function ctLoad() {
    var S = CT.list[CT.i], cars = S[0].map(function (t, k) { return { t: t, k: k, col: WCOL[k % WCOL.length] }; });
    var mix; do { mix = A.shuffle(cars.slice()); } while (mix.length > 1 && mix.every(function (c, j) { return c.k === j; }));
    // Renkler sıradan bağımsız olsun ki cevabı ele vermesin
    var cols = A.shuffle(WCOL.slice()); mix.forEach(function (c, j) { c.col = cols[j % cols.length]; });
    CT.pool = mix; CT.train = []; CT.punc = null; CT.done = null; CT.tries = 0;
  }
  function ctStart() { CT = { list: ctPickSentences(), i: 0, ok: 0, first: 0 }; ctLoad(); A.go({ name: "ct" }); }
  function ctCheck() {
    var S = CT.list[CT.i], n = S[0].length, tr = CT.train, why = [];
    if (tr[0].k !== 0) why.push("🔠 Cümle <b>büyük harfle</b> başlar. İlk vagona büyük harfle başlayan kelimeyi koymalısın: <b>" + h(S[0][0].replace(/,$/, "")) + "</b>");
    if (tr[n - 1].k !== n - 1) why.push("🚂 Kurallı cümlede <b>yüklem</b> (iş, oluş ya da hâl bildiren söz) en sonda olur. Son vagon <b>" + h(S[0][n - 1]) + "</b> olmalı.");
    if (CT.punc !== S[1]) why.push(S[1] === "?" ? "❓ Bu cümle bir şey soruyor; <b>soru işareti (?)</b> ile biter." : S[1] === "!" ? "❗ Bu cümle sevinç, üzüntü, korku ya da şaşkınlık gibi bir <b>duygu</b> bildiriyor; <b>ünlem işareti (!)</b> ile biter." : "⏺️ Bu cümle bir bilgi veriyor, soru sormuyor; <b>nokta (.)</b> ile biter.");
    return why;
  }
  function vCtHome() {
    var b = G().best.ct;
    return A.header("🚂 Cümle Treni", CC) + '<main class="wrap">' +
      '<div class="kc-intro" style="background:linear-gradient(135deg,#C92424,#BC5600)">' + A.owl(84, "bounce") + "<div><b>Cümle Treni kalkıyor!</b><p>Kelime vagonlarını doğru sıraya diz, sonuna doğru noktalama işaretini koy ve treni yola çıkar. 🚂💨</p></div></div>" +
      '<div class="kc-rules"><div>🔠 İlk vagon <b>büyük harfle</b> başlayan kelime olmalı.</div><div>🏁 Son vagon <b>yüklem</b> olmalı (kurallı cümle).</div><div>⏺️ ❓ ❗ Cümlenin sonuna <b>nokta, soru ya da ünlem</b> işaretini seç.</div></div>' +
      (b ? '<p class="muted center">En iyi sonucun: ' + "★".repeat(b) + "</p>" : "") +
      '<button class="wide-btn" style="--c:' + CC + '" data-act="ctStart">🚂 Trene Bin</button></main>';
  }
  function car(c, act, j, dis) { return '<button class="ct-car" style="--w:' + c.col + '" data-act="' + act + '" data-j="' + j + '"' + (dis ? " disabled" : "") + "><span>" + h(c.t) + "</span><i></i><i></i></button>"; }
  function vCt() {
    if (!CT) return vCtHome();
    var hd = A.header("🚂 Cümle Treni", CC, '<span class="pill">' + Math.min(CT.i + 1, CT_N) + "/" + CT_N + "</span>");
    if (CT.i >= CT_N) {
      var s = CT.first >= 7 ? 3 : CT.first >= 5 ? 2 : 1;
      return hd + resultHtml(s === 3 ? "Usta makinist! 🚂" : s === 2 ? "Trenler yolda! 🚃" : "İyi yolculuklar! 🙂", CC, s, CT_N + " cümleden " + CT.first + " tanesini ilk denemede doğru kurdun · ⭐ +" + CT.ok, "ctStart");
    }
    var S = CT.list[CT.i], n = S[0].length, done = CT.done, full = CT.train.length === n, body = "";
    body += '<p class="ct-task">' + n + " vagonu sıraya diz ve cümlenin sonuna uygun işareti koy.</p>";
    body += '<div class="ct-rail"><div class="ct-train' + (done && done.ok ? " go" : "") + '"><span class="ct-loco">🚂</span>' +
      CT.train.map(function (c, j) { return car(c, "ctOut", j, !!done); }).join("") +
      (CT.punc ? '<button class="ct-car ct-punc" data-act="ctPunc" data-p=""' + (done ? " disabled" : "") + "><span>" + CT.punc + "</span><i></i><i></i></button>" : "") +
      (!done && CT.train.length < n ? '<span class="ct-empty">' + (n - CT.train.length) + " vagon</span>" : "") + "</div></div>";
    if (done) {
      if (done.ok) body += '<div class="ct-final">' + h(S[0].join(" ")) + S[1] + "</div>";
      body += fbHtml(done.ok, done.ok ? pick(["Düüüt düüüt! Tren yola çıktı! 🚂💨", "Harika bir cümle kurdun! 🌟", "Tren tam zamanında kalktı! ⏱️"]) : CT.tries >= 2 ? "Puhu treni düzenledi 🦉" : "Tren raydan çıktı! 🛤️",
        done.ok ? "Bu bir <b>" + (S[1] === "?" ? "soru" : S[1] === "!" ? "ünlem (duygu)" : "haber") + " cümlesi</b>; yüklemi <b>" + h(S[0][n - 1]) + "</b>." + (n > 3 && done.alt ? " Ortadaki vagonların yeri senin kurduğun gibi de olabilir, iki cümle de doğru!" : "") :
          done.why.join("<br><br>") + (CT.tries >= 2 ? "<br><br>✅ Doğrusu: <b>" + h(S[0].join(" ")) + S[1] + "</b>" : ""));
      body += done.ok || CT.tries >= 2 ? '<button class="wide-btn" style="--c:' + CC + '" data-act="ctNext">' + (CT.i + 1 < CT_N ? "🚉 Sonraki Tren" : "🏁 Son Durak") + "</button>" :
        '<button class="wide-btn" style="--c:' + CC + '" data-act="ctFix">🔧 Treni Düzelt</button>';
    } else {
      body += '<div class="ct-yard">' + CT.pool.map(function (c, j) { return car(c, "ctIn", j); }).join("") + (CT.pool.length ? "" : '<p class="muted">Bütün vagonlar trende 👍</p>') + "</div>";
      body += '<div class="ct-puncs"><span>Sona hangi işaret?</span>' + [".", "?", "!"].map(function (p) { return '<button class="ct-pb' + (CT.punc === p ? " on" : "") + '" data-act="ctPunc" data-p="' + p + '">' + p + "</button>"; }).join("") + "</div>";
      body += '<button class="wide-btn" style="--c:' + CC + '" data-act="ctGo"' + (full && CT.punc ? "" : " disabled") + ">🚦 Treni Gönder</button>";
    }
    return hd + '<main class="wrap ct">' + body + "</main>";
  }

  A.register(
    { mlHome: vMlHome, ml: vMl, tbHome: vTbHome, tb: vTb, ctHome: vCtHome, ct: vCt },
    {
      mlHome: function () { A.go({ name: "mlHome" }); },
      mlStart: function () { mlStart(); },
      mlPick: function (d) {
        if (!ML || ML.ans !== null) return;
        var R = ML.r[ML.i], ok = +d.j === R.o.c; ML.ans = +d.j;
        if (ok) ML.ok++;
        ML.log.push({ e: R.o.e, n: R.o.n, t: LAB[R.k].opts[R.o.c].replace(/^\S+\s/, ""), ok: ok });
        A.sfx.tap(); setTimeout(function () { ok ? A.sfx.ok() : A.sfx.bad(); }, 900);
        A.render(); scrollFb();
      },
      mlNext: function () {
        ML.i++; ML.ans = null;
        if (ML.i >= ML_N) { var s = ML.ok >= 8 ? 3 : ML.ok >= 6 ? 2 : 1; finishRun("ml", s, ML.ok); }
        A.render(true);
      },
      tbHome: function () { A.go({ name: "tbHome" }); },
      tbStart: function () { tbStart(); },
      tbIn: function (d) {
        var o = TB.o[TB.i], f = TB.shelf[+d.j]; if (!f || TB.done) return;
        if (TB.plate.length >= o.max) { A.toast("Tabak doldu! En fazla " + o.max + " besin 🍽️ Çıkarmak için tabaktakine dokun."); return; }
        TB.plate.push(f); A.sfx.tap(); A.render();
      },
      tbOut: function (d) { if (TB.done && TB.done.ok) return; TB.plate.splice(+d.j, 1); TB.done = null; A.sfx.tap(); A.render(); },
      tbServe: function () {
        var o = TB.o[TB.i]; if (!TB.plate.length) return;
        TB.tries++; TB.done = tbCheck(o, TB.plate);
        if (TB.done.ok) { if (TB.tries === 1) TB.perfect++; TB.pts += TB.tries === 1 ? 2 : 1; A.sfx.ok(); } else A.sfx.bad();
        A.render(); scrollFb();
      },
      tbFix: function () { TB.done = null; A.render(); },
      tbNext: function () {
        TB.i++; TB.plate = []; TB.done = null; TB.tries = 0;
        if (TB.i >= TB_N) { var s = TB.perfect >= 5 ? 3 : TB.perfect >= 3 ? 2 : 1; finishRun("tb", s, TB.pts); }
        else TB.shelf = shelfFor(TB.o[TB.i]);
        A.render(true);
      },
      ctHome: function () { A.go({ name: "ctHome" }); },
      ctStart: function () { ctStart(); },
      ctIn: function (d) { var c = CT.pool.splice(+d.j, 1)[0]; if (c) { CT.train.push(c); A.sfx.tap(); A.render(); } },
      ctOut: function (d) { if (CT.done) return; var c = CT.train.splice(+d.j, 1)[0]; if (c) { CT.pool.push(c); A.sfx.tap(); A.render(); } },
      ctPunc: function (d) { if (CT.done) return; CT.punc = d.p || null; A.sfx.tap(); A.render(); },
      ctGo: function () {
        var n = CT.list[CT.i][0].length; if (CT.train.length < n || !CT.punc) return;
        CT.tries++; var why = ctCheck(), ok = !why.length;
        CT.done = { ok: ok, why: why, alt: ok && CT.train.some(function (c, j) { return c.k !== j; }) };
        if (ok) { CT.ok += CT.tries === 1 ? 2 : 1; if (CT.tries === 1) CT.first++; A.sfx.ok(); } else A.sfx.bad();
        if (!ok && CT.tries >= 2) {
          var S = CT.list[CT.i];
          var byK = {}; CT.train.concat(CT.pool).forEach(function (c) { byK[c.k] = c; });
          CT.train = S[0].map(function (t, k) { return byK[k]; }); CT.pool = []; CT.punc = S[1];
        }
        A.render(); scrollFb();
      },
      ctFix: function () { CT.done = null; A.render(); },
      ctNext: function () {
        CT.i++;
        if (CT.i >= CT_N) { var s = CT.first >= 7 ? 3 : CT.first >= 5 ? 2 : 1; finishRun("ct", s, CT.ok); }
        else ctLoad();
        A.render(true);
      }
    }
  );
  A.G4 = { LAB: LAB, FOODS: ALLF, orders: orders, shelfFor: shelfFor, tbCheck: tbCheck, SENT: SENT };
})();
