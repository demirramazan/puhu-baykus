// Bursluluk Kampı: ocak ayındaki özel okul bursluluk sınavlarına ücretsiz hazırlık.
// Sınav günü sayacı, her güne kısa program, özgün denemeler (data-burs.js), net hesabı, püf noktaları ve sınav günü notları.
// Veriler st.burs içinde: date (sınav günü), neg (yanlış doğruyu götürsün), plan (bugünün programı), res (deneme sonuçları).
(function () {
  "use strict";
  var A = window.AB, RENK = "#D9480F";
  // Eylül–aralık konuları (öğretim programındaki sıraya göre yaklaşık; okuldan okula değişebilir)
  var KAPSAM = {
    tr: ["t1", "t2", "t3", "t4", "t5", "t6", "t7", "t8", "t9", "t10", "t12"], mat: ["m1", "m2", "m3", "m4"], fen: ["f1", "f2", "f3"],
    sos: ["s1", "s2", "s9", "s3", "s10"], ing: ["e1", "e2", "e3", "e4"]
  };
  var KARISIK = [
    { key: "k40", emoji: "🔀", name: "Karışık Deneme", dist: { tr: 10, mat: 10, fen: 10, sos: 5, ing: 5 }, min: 60, note: "Her seferinde farklı sorular gelir" },
    { key: "k65", emoji: "🏔️", name: "Uzun Deneme", dist: { tr: 15, mat: 15, fen: 15, sos: 15, ing: 5 }, min: 115, note: "Uzun süre dikkatini koruma alıştırması" }
  ];
  var GUNLER = [["2027-01-09", "9 Ocak"], ["2027-01-10", "10 Ocak"], ["2027-01-16", "16 Ocak"], ["2027-01-17", "17 Ocak"]];
  var SON = new Date(2027, 1, 1).getTime();   // ana ekrandaki duyuru ocak sonuna kadar görünür
  var PUF = [
    ["🔢", "5 ile çarpmanın kısa yolu", "10 ile çarp, yarısını al. 48 × 5 → 480'in yarısı → <b>240</b>"],
    ["🔢", "9 ile çarpmanın kısa yolu", "10 ile çarp, sayının kendisini çıkar. 17 × 9 → 170 − 17 → <b>153</b>"],
    ["🔢", "25 ile çarpmanın kısa yolu", "100 ile çarp, 4'e böl. 25 × 16 → 1 600 ÷ 4 → <b>400</b>"],
    ["🔢", "Son rakama bak, şık ele", "47 × 36 işleminde 7 × 6 = 42. Sonuç <b>2 ile biter</b>. Sonu 2 olmayan şıkları hemen ele!"],
    ["🔢", "“En az kaç koli?” tuzağı", "Bölmede artan varsa, artanlar için <b>bir koli daha</b> gerekir. 50 yumurta, 12'lik koli: 4 koli dolar, 2 artar → 5 koli."],
    ["🔢", "Bölmeyi böyle kontrol et", "Bölen × bölüm + kalan = <b>bölünen</b>. Kalan her zaman bölenden küçüktür."],
    ["🔢", "Ağaç ve aralık", "Yolun başına da sonuna da ağaç dikiliyorsa ağaç sayısı, aralık sayısından <b>1 fazladır</b>."],
    ["🔢", "Yüzlüğe yuvarlarken", "Yalnızca <b>onlar basamağına</b> bak: 5 ya da daha büyükse yukarı, küçükse aşağı."],
    ["📖", "Önce soruyu oku", "Uzun metinlerde önce soruyu, sonra metni oku. Neyi arayacağını bilirsen <b>zaman kazanırsın</b>."],
    ["📖", "“Çıkarılamaz” diyorsa", "Metinde <b>hiç geçmeyen</b> bilgiyi ara. Kulağa doğru gelse de metinde yoksa çıkarılamaz."],
    ["📖", "Nesnel mi, öznel mi?", "Kendine sor: “Bunu ölçerek ya da bakarak <b>kontrol edebilir miyim?</b>” Evetse nesnel, hayırsa öznel."],
    ["📖", "Ayrı yazılan de, da", "Cümleden çıkar ve oku. Anlam <b>bozulmuyorsa</b> ayrı yazılır: Ben de geldim → Ben geldim."],
    ["🔬", "Dönme mi, dolanma mı?", "Kendi ekseni etrafında <b>dönme</b> → gece ve gündüz (1 gün). Güneş çevresinde <b>dolanma</b> → 1 yıl."],
    ["🔬", "Mıknatısı hatırla", "<b>Aynı</b> kutuplar iter, <b>zıt</b> kutuplar çeker."],
    ["🔬", "Deney sorularında", "Deneyde <b>yalnızca bir şey</b> değiştirilir, geri kalan her şey aynı tutulur."],
    ["🌍", "Sabah yönünü bul", "Sağ kolunu Güneş'in doğduğu yere uzat: sağın doğu, <b>önün kuzey</b>, solun batı, arkan güney."],
    ["🌍", "19 – 20 – 23", "1919 Samsun'a çıkış, 1920 Meclisin açılışı, 1923 Cumhuriyet. Sıralama sorularında <b>önce bu üçünü</b> yerleştir."],
    ["🇬🇧", "-teen mi, -ty mi?", "thir<b>teen</b> = 13, thir<b>ty</b> = 30. fif<b>teen</b> = 15, fif<b>ty</b> = 50."],
    ["🇬🇧", "Soru sözcüğüne bak", "<b>Where</b> → yer, <b>How old</b> → yaş, <b>What</b> → ne. Diyalogda boşluğu cevaba bakarak doldur."],
    ["🎯", "Zor soruda takılma", "Bir dakikada çözemediysen <b>işaretle ve geç</b>. Kolay soruların puanını kaçırma, sonra geri dön."],
    ["🎯", "“Değildir” kelimesine dikkat", "Sorudaki <b>değildir, yanlıştır, çıkarılamaz</b> sözcüklerinin altını çiz."],
    ["🎯", "Yanlış, doğruyu götürüyorsa", "İki şıkkı eleyebildiysen işaretle. <b>Hiç fikrin yoksa</b> boş bırak."],
    ["🎯", "Kodlama kayması", "Bir soruyu boş geçtiysen optik formda da o sırayı boş bırak. <b>5 soruda bir</b> numaraları karşılaştır."]
  ];

  function B() { var st = A.st(); if (!st.burs || typeof st.burs !== "object") st.burs = {}; var b = st.burs; if (b.neg == null) b.neg = true; if (!b.res) b.res = {}; return b; }
  function gun0(d) { d = d ? new Date(d) : new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); }
  function gunMs(s) { var p = String(s || "").split("-"); return p.length === 3 ? new Date(+p[0], +p[1] - 1, +p[2]).getTime() : NaN; }
  function kalan() { var t = gunMs(B().date); return isNaN(t) ? null : Math.round((t - gun0()) / 86400000); }
  function gunAdi(s) { return new Date(gunMs(s)).toLocaleDateString("tr-TR", { day: "numeric", month: "long", weekday: "long" }); }
  function virgul(n) { return String(n).replace(".", ","); }
  function denemeler() { return window.BURS_DENEME || []; }
  function toplam(X) { var n = 0; for (var k in X.dist) n += X.dist[k]; return n; }

  // ----- Bugünün programı -----
  // Sırayla: hiç çözülmemiş konular, sonra başarısı %80'in altında olanlar (en düşükten)
  function adaylar(sk) {
    var st = A.st();
    return KAPSAM[sk].filter(function (t) { return A.topic(sk, t); }).map(function (t, i) { var r = st.topics[sk + "." + t]; return { t: t, i: i, b: r ? r.best : -1 }; })
      .filter(function (x) { return x.b < 80; }).sort(function (a, b) { return a.b - b.b || a.i - b.i; });
  }
  function siradakiDeneme() {
    var b = B(), D = denemeler().filter(function (d) { return !b.res[d.key]; });
    return D.length ? D[0].key : "k40";
  }
  function programYap() {
    var k = kalan(), no = Math.floor(gun0() / 86400000), out = [], st = A.st();
    if (k === 0) return out;
    if (k === 1) { if (st.wrong.length) out.push({ y: "wrong" }); out.push({ y: "not" }); return out; }
    // Üç günde bir deneme; sınavdan üç gün önce mutlaka
    if (k != null && k > 0 ? k % 3 === 0 : no % 3 === 0) { out.push({ y: "exam", k: siradakiDeneme() }); if (st.wrong.length) out.push({ y: "wrong" }); return out; }
    [no % 2 ? ["tr", "mat"] : ["mat", "tr"], [["fen", "sos", "ing"], ["sos", "ing", "fen"], ["ing", "fen", "sos"]][no % 3]].forEach(function (L) {
      for (var i = 0; i < L.length; i++) { var c = adaylar(L[i]); if (c.length) { out.push({ y: "topic", s: L[i], t: c[0].t }); return; } }
    });
    if (!out.length) out.push({ y: "exam", k: siradakiDeneme() });
    if (st.wrong.length) out.push({ y: "wrong" });
    return out;
  }
  function program() {
    var b = B(), g = gun0();
    if (!b.plan || b.plan.g !== g || b.plan.d !== (b.date || "")) { b.plan = { g: g, d: b.date || "", L: programYap(), ok: {} }; A.save(); }
    return b.plan;
  }
  function bitti(p, x, i) {
    var st = A.st(), g = gun0();
    if (x.y === "topic") { var r = st.topics[x.s + "." + x.t]; return !!r && r.d >= g; }
    if (x.y === "exam") { var e = B().res[x.k]; return !!e && e.d >= g; }
    return !!p.ok[i];
  }
  function ozet() {
    var p = program(), n = p.L.length, c = p.L.filter(function (x, i) { return bitti(p, x, i); }).length;
    return { n: n, c: c };
  }

  function sayac() {
    var k = kalan();
    if (k == null) return "";
    if (k > 1) return "Sınavına <b>" + k + " gün</b> kaldı";
    if (k === 1) return "Sınavın <b>yarın!</b>";
    if (k === 0) return "Bugün <b>sınav günü!</b> Başarılar 🍀";
    return "Sınavın bitti. Emeğine sağlık! 👏";
  }

  // Ana ekrandaki duyuru
  function kart() {
    if (Date.now() >= SON) return "";
    var k = kalan(), alt = "Ücretsiz denemeler · günlük program · püf noktaları";
    if (k != null && k >= 0) { var o = ozet(); alt = o.n ? "Bugünün programı: " + o.c + "/" + o.n + (o.c === o.n ? " tamam 🎉" : "") : "Sınav günü notlarına göz at"; }
    return '<button class="burs-k" data-act="burs"><span class="e">' + (window.IC ? IC.svg("kamp", 44) : "🎯") + '</span><span class="x"><b>' + (k != null && k >= 0 ? sayac() : "Ocak Bursluluk Kampı") + "</b><small>" + alt + "</small></span><i>›</i></button>";
  }

  function isKarti(p, x, i) {
    var ok = bitti(p, x, i), e, b, s, act;
    if (x.y === "topic") {
      var S = A.subj(x.s), T = A.topic(x.s, x.t); if (!S || !T) return "";
      var ts = A.topicStatus(S, T); e = S.emoji; b = T.name; s = ts.read ? "10 soruluk testi çöz" : "Önce konuyu oku, sonra testi çöz";
      act = 'data-act="bursTopic" data-s="' + x.s + '" data-t="' + x.t + '" data-tab="' + (ts.read ? "test" : "ders") + '"';
    } else if (x.y === "exam") {
      var X = denemeler().concat(KARISIK).filter(function (d) { return d.key === x.k; })[0]; if (!X) return "";
      e = "🏆"; b = X.name; s = "Süre tut, gerçek sınav gibi çöz"; act = 'data-act="bursRun" data-k="' + x.k + '"';
    } else if (x.y === "wrong") { e = "🔁"; b = "Yanlışlarına bak"; s = "Yanlış defterinden 10 soru"; act = 'data-act="bursWrong" data-i="' + i + '"'; }
    else { e = "🎒"; b = "Çantanı hazırla"; s = "Sınav günü notlarını oku, erken uyu"; act = 'data-act="bursNot" data-i="' + i + '"'; }
    return '<button class="burs-i' + (ok ? " ok" : "") + '" ' + act + '><span class="e">' + e + '</span><span class="x"><b>' + A.h(b) + "</b><small>" + s + "</small></span><i>" + (ok ? "✅" : "›") + "</i></button>";
  }

  var CIZGI = '<svg class="c" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0C0 55 100 45 100 100"/></svg>';
  function denemeKarti(key, emoji, name, n, min, note) {
    var r = B().res[key];
    return '<button class="exam-card" style="border-left-color:' + RENK + '" data-act="bursRun" data-k="' + key + '"><span class="e">' + emoji + '</span><span class="tt"><b>' + name + "</b><small>" + n + " soru · " + min + " dakika</small><em>" +
      (r ? "En iyi puanın: <b>" + r.best + "</b> · " + r.n + " kez çözdün" : note) + '</em></span><span class="go">›</span></button>';
  }

  // Üstteki kart: takvim yaprağı, kalan gün ve bugünkü programın halkası
  function halka(o) {
    var r = 26, cev = 2 * Math.PI * r, tam = o.c === o.n;
    return '<div class="burs-h' + (tam ? " ok" : "") + '" role="img" aria-label="Bugünkü programın ' + o.n + " işinden " + o.c + ' tanesi bitti"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="' + r + '"/>' +
      (o.c ? '<circle class="d" cx="32" cy="32" r="' + r + '" stroke-dasharray="' + (cev * o.c / o.n).toFixed(1) + " " + cev.toFixed(1) + '"/>' : "") + "</svg><b>" + (tam ? "✓" : o.c + "/" + o.n) + "</b><small>bugün</small></div>";
  }
  function ustKart(b, k, o, acik) {
    if (!b.date) return '<div class="burs-top">' + A.owl(76, "bounce") + '<div><div class="say">Sınavın ne zaman?</div><small>Tarihini seç, Puhu sana program yapsın</small></div></div>';
    var t = new Date(gunMs(b.date)), yaz = function (x) { return t.toLocaleDateString("tr-TR", x); };
    return '<div class="burs-top"><div class="burs-y"><span>' + yaz({ month: "long" }) + "</span><b>" + t.getDate() + "</b><small>" + yaz({ weekday: "long" }) + "</small></div>" +
      '<div class="burs-g">' + (k > 1 ? '<div class="gun"><b>' + k + "</b> gün</div><small>sınavına kaldı</small>" : '<div class="say">' + sayac() + "</div>") +
      '<button class="link" data-act="bursTarih">' + (acik ? "Vazgeç" : k < 0 ? "Yeni tarih seç" : "Tarihi değiştir") + "</button></div>" + (k >= 0 && o.n ? halka(o) : "") + "</div>";
  }

  // Denemeler yolu: biten duraklar yeşil, sıradaki durakta Puhu bekler; kilit yoktur, her duraktan başlanabilir
  function yol(b, k) {
    var D = denemeler(), sira = siradakiDeneme(), H = D.map(function (d, i) {
      var r = b.res[d.key], sonra = !r && d.key === sira;
      return '<button class="burs-d ' + (i % 2 ? "sag" : "sol") + (r ? " ok" : sonra ? " sira" : "") + '" data-act="bursRun" data-k="' + d.key + '">' + CIZGI +
        '<span class="n">' + (r ? "✓" : sonra ? A.owl(50) : /^Proje/.test(d.name) ? "🏛️" : "✏️") + '</span><span class="x"><b>' + d.name + "</b><small>" + d.qs.length + " soru · " + d.min + " dakika</small>" +
        (r ? '<em class="p">En iyi puanın ' + r.best + (r.n > 1 ? " · " + r.n + " kez" : "") + "</em>" : sonra ? '<em class="s">Sıradaki deneme</em>' : "") + "</span></button>";
    }).join("");
    var hepsi = D.every(function (d) { return b.res[d.key]; });
    return '<div class="burs-yol">' + H + '<div class="burs-d son sol' + (hepsi ? " sira" : "") + '"><span class="n">' + (hepsi ? A.owl(50) : "🎯") + '</span><span class="x"><b>' + (b.date && k >= 0 ? "Sınav günü: " + new Date(gunMs(b.date)).toLocaleDateString("tr-TR", { day: "numeric", month: "long" }) : "Sınav günü") + "</b><small>" +
      (hepsi ? "Bütün denemeleri çözdün, hazırsın! 🎉" : "Yolun sonunda sınavın var") + "</small></span></div></div>";
  }

  function vBurs(c) {
    var b = B(), k = kalan(), p = program(), o = ozet(), baska = b.date && !GUNLER.some(function (g) { return g[0] === b.date; });
    var tip = PUF[(c.tip != null ? c.tip : Math.floor(gun0() / 86400000)) % PUF.length];
    var acik = !b.date || c.sec, coz = denemeler().filter(function (d) { return b.res[d.key]; }).length;
    return A.header("🎯 Bursluluk Kampı", RENK) + '<main class="wrap burs">' +
      ustKart(b, k, o, c.sec) +
      (acik ? '<div class="chips">' + GUNLER.map(function (g) { return '<button class="chip big ' + (b.date === g[0] ? "on" : "") + '" style="--c:' + RENK + '" data-act="bursDate" data-v="' + g[0] + '">' + g[1] + "</button>"; }).join("") +
        '<button class="chip big ' + (baska ? "on" : "") + '" style="--c:' + RENK + '" data-act="bursOther">Başka tarih</button></div>' +
        (c.other || baska ? '<label class="burs-t">Sınav günü: <input type="date" id="burs-date" value="' + A.h(b.date || "") + '"></label>' : "") : "") +

      (p.L.length && !(k < 0 && k != null) ? '<h2 class="sec">📅 Bugünün Programı</h2>' +
        p.L.map(function (x, i) { return isKarti(p, x, i); }).join("") +
        (o.c === o.n ? '<div class="info">🎉 Bugünlük tamam! Yarın yeni program hazır olacak.</div>' : "") : "") +

      '<div class="burs-p"><small>⚡ Günün püf noktası</small><b>' + tip[0] + " " + tip[1] + "</b><p>" + tip[2] + '</p><button class="link" data-act="bursTip">Başka göster ›</button></div>' +

      '<h2 class="sec">🏆 Denemeler <small class="muted">' + coz + "/" + denemeler().length + " çözüldü</small></h2>" +
      '<div class="card set"><button class="setrow" data-act="bursNeg"><span>3 yanlış 1 doğruyu götürsün<br><small class="muted">Okuldan okula değişir</small></span><span class="sw ' + (b.neg ? "on" : "") + '"><i></i></span></button></div>' +
      yol(b, k) +
      '<h2 class="sec">🔀 Daha Fazla Pratik</h2>' +
      KARISIK.map(function (x) { return denemeKarti(x.key, x.emoji, x.name, toplam(x), x.min, x.note); }).join("") +
      '<p class="muted">Sorular eylül–aralık konularındandır. Kesirler, zaman ölçme gibi 2. dönem konuları yoktur.</p>' +

      '<h2 class="sec" id="burs-not">🎒 Sınav Günü Notları</h2>' +
      '<details class="kv" style="--c:' + RENK + '"' + (c.not ? " open" : "") + '><summary><b>Bir gün önce</b></summary><div class="pb">• Yeni konuya başlama, yalnızca yanlışlarına bak.<br>• Çantanı akşamdan hazırla: kimlik, varsa sınav giriş belgesi, iki kurşun kalem, silgi, kalemtıraş, su.<br>• Her zamanki saatinde uyu.</div></details>' +
      '<details class="kv" style="--c:' + RENK + '"' + (c.not ? " open" : "") + '><summary><b>Sınav sabahı</b></summary><div class="pb">• Alıştığın kahvaltıyı yap.<br>• Sınavdan en az yarım saat önce okulda ol.<br>• Telefonunu ve akıllı saatini ailene bırak.<br>• Başlamadan önce tuvalete git.</div></details>' +
      '<details class="kv" style="--c:' + RENK + '"' + (c.not ? " open" : "") + '><summary><b>Sınavda</b></summary><div class="pb">• Kitapçık türünü (A, B) optik forma işaretle.<br>• En iyi bildiğin dersle başla.<br>• Takıldığın soruyu işaretle, geç, sonra dön.<br>• Boş geçtiğin sorunun yerini formda da boş bırak.<br>• Son 5 dakikada işaretlediklerini kontrol et.</div></details>' +
      '<details class="kv" style="--c:#5B3FD9"><summary><b>👪 Veliler için</b></summary><div class="pb">• Tarih, soru sayısı, konular ve puanlama <b>okula göre değişir</b>. Başvurduğunuz okulun duyurusunu mutlaka okuyun.<br>• Okula sorun: Yanlış doğruyu götürüyor mu? Hangi konulara kadar soruluyor? Yanında ne getirmeli?<br>• Denemeler bu uygulama için yazılmış özgün sorulardır; Puhu\'nun okullarla bağlantısı yoktur ve sonuçlar burs oranını göstermez.</div></details>' +
      "</main>";
  }

  function kaydet(key) {
    return function (R) {
      var b = B(), r = b.res[key] = b.res[key] || { best: 0, n: 0 };
      r.best = Math.max(r.best, R.pct); r.n++; r.d = Date.now();
    };
  }
  function basla(key) {
    var b = B(), D = denemeler().filter(function (d) { return d.key === key; })[0], X = KARISIK.filter(function (x) { return x.key === key; })[0], Y = D || X;
    if (!Y) return;
    var n = D ? D.qs.length : toplam(X);
    A.confirmModal("<b>" + Y.name + "</b><br>" + n + " soru · " + Y.min + " dakika<br><small>" + (b.neg ? "3 yanlış 1 doğruyu götürür: hiç fikrin yoksa boş bırak." : "Yanlışlar doğruyu götürmez: boş bırakma.") + "</small><br><br>Süre başlayınca durdurulamaz. Hazır mısın?", "Başla! 🚀", function () {
      A.closeModal();
      A.startQuiz({
        mode: "exam", title: Y.name, color: RENK, min: Y.min, neg: b.neg ? 3 : 0, fixed: !!D, done: kaydet(key), build: function () {
          if (D) return D.qs.slice();
          var out = []; A.ORDER.forEach(function (s) { if (X.dist[s]) out = out.concat(A.pickFromSubject(s, X.dist[s], KAPSAM[s])); }); return out;
        }
      });
    }, "Daha sonra");
  }
  function tarih(v) {
    var b = B(), t = gunMs(v); if (isNaN(t)) return;
    b.date = v; A.save(); var c = A.cur(); c.other = c.sec = false; A.render();
  }

  A.register({ burs: vBurs }, {
    burs: function () { A.go({ name: "burs" }); },
    bursDate: function (d) { tarih(d.v); },
    bursTarih: function () { var c = A.cur(); c.sec = !c.sec; c.other = false; A.render(); },
    bursOther: function () { A.cur().other = true; A.render(); },
    bursNeg: function () { var b = B(); b.neg = !b.neg; A.save(); A.render(); },
    bursTip: function () { var c = A.cur(); c.tip = (c.tip != null ? c.tip : Math.floor(gun0() / 86400000)) + 1; A.render(); },
    bursRun: function (d) { basla(d.k); },
    bursTopic: function (d) { A.go({ name: "topic", s: d.s, t: d.t, tab: d.tab }); },
    bursWrong: function (d) { program().ok[d.i] = 1; A.save(); A.go({ name: "wrong" }); },
    bursNot: function (d) {
      program().ok[d.i] = 1; A.save(); A.cur().not = true; A.render();
      var e = document.getElementById("burs-not"); if (e) e.scrollIntoView();
    }
  });
  document.addEventListener("change", function (ev) { if (ev.target && ev.target.id === "burs-date" && ev.target.value) tarih(ev.target.value); });
  window.BURS = { kart: kart, acik: function () { var k = kalan(); return Date.now() < SON && k != null && k >= 0; }, KAPSAM: KAPSAM };
})();
