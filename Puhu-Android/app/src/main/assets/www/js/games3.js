// Kaçış Odası: Puhu'nun gizemli kütüphanesinde 5 kilitli kapı. Her kapıda rastgele üretilen
// bir bulmaca var (mantık, örüntü, şifre, saat, yön, terazi, kesir…). Hepsini aç, kaç!
(function () {
  "use strict";
  var A = window.AB; if (!A) return;
  var h = A.h, C = "#264653", ROOMS = 5;
  function G() { var st = A.st(); st.game = st.game || {}; st.game.best = st.game.best || {}; st.game.kc = st.game.kc || { runs: 0, wins: 0 }; return st.game; }
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function fbHtml(ok, title, text) { return '<div class="fb ' + (ok ? "ok" : "bad") + '" id="fb">' + A.owl(48, ok ? "bounce" : "") + "<div><b>" + title + "</b>" + (text ? "<p>" + text + "</p>" : "") + "</div></div>"; }
  function scrollFb() { var f = document.getElementById("fb"); if (f && f.scrollIntoView) f.scrollIntoView({ behavior: "smooth", block: "center" }); }
  // Türkçe ek uyumu: isim ve sayılara kesme işaretiyle ek getirir (Can'ın, Mert'ten, 6'ya…)
  var NW = ["sıfır", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz"], TW = ["", "on", "yirmi", "otuz", "kırk", "elli", "altmış", "yetmiş", "seksen", "doksan"];
  function reading(n) { n = Math.abs(n); if (n === 0) return "sıfır"; if (n % 10) return NW[n % 10]; if (n % 100) return TW[(n % 100) / 10]; if (n % 1000) return "yüz"; return "bin"; }
  function ek(w, kind) {
    var word = typeof w === "number" ? reading(w) : String(w).toLocaleLowerCase("tr"), v = "e", i, last = word.charAt(word.length - 1);
    for (i = word.length - 1; i >= 0; i--) if ("aeıioöuü".indexOf(word.charAt(i)) >= 0) { v = word.charAt(i); break; }
    var vow = "aeıioöuü".indexOf(last) >= 0, back = "aıou".indexOf(v) >= 0, four = { a: "ı", ı: "ı", o: "u", u: "u", e: "i", i: "i", ö: "ü", ü: "ü" }[v], two = back ? "a" : "e";
    var out = kind === "gen" ? (vow ? "n" : "") + four + "n" : kind === "dat" ? (vow ? "y" : "") + two : ("fstkçşhp".indexOf(last) >= 0 ? "t" : "d") + two + "n";
    return w + "'" + out;
  }
  var NAMES = ["Elif", "Can", "Zeynep", "Mert", "Ada", "Kerem", "Defne", "Emir", "Asya", "Yusuf"];

  // ---------------- Bulmaca üreticileri ----------------
  // Her bulmaca: { room, e, story, q (html), kind: "code" | "opt", ans (metin) | opts + c, hint, sol }

  // 1) Apartman katları (mantık)
  function perms(n) {
    var out = [];
    (function rec(a, used) {
      if (a.length === n) { out.push(a.slice()); return; }
      for (var i = 1; i <= n; i++) if (!used[i]) { used[i] = 1; a.push(i); rec(a, used); a.pop(); used[i] = 0; }
    })([], {});
    return out;
  }
  function pzFloors(lv) {
    var n = lv < 2 ? 3 : 4, who = A.shuffle(NAMES.slice()).slice(0, n), pos = A.shuffle(perms(n))[0];
    var cl = [];
    for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) if (i !== j) {
      if (pos[i] === pos[j] + 1) cl.push({ t: who[i] + ", " + ek(who[j], "gen") + " hemen üst katında oturuyor.", f: (function (i, j) { return function (p) { return p[i] === p[j] + 1; }; })(i, j) });
      if (pos[i] > pos[j] + 1) cl.push({ t: who[i] + ", " + ek(who[j], "abl") + " daha yukarıda oturuyor.", f: (function (i, j) { return function (p) { return p[i] > p[j]; }; })(i, j) });
    }
    for (i = 0; i < n; i++) {
      if (pos[i] === n) cl.push({ t: who[i] + " en üst katta oturuyor.", f: (function (i) { return function (p) { return p[i] === n; }; })(i) });
      if (pos[i] === 1) cl.push({ t: who[i] + " en alt katta (1. kat) oturuyor.", f: (function (i) { return function (p) { return p[i] === 1; }; })(i) });
      var no = ri(1, n); if (no !== pos[i]) cl.push({ t: who[i] + " " + no + ". katta oturmuyor.", f: (function (i, no) { return function (p) { return p[i] !== no; }; })(i, no) });
    }
    var all = perms(n), use = [];
    A.shuffle(cl).forEach(function (c) {
      var left = all.filter(function (p) { return use.every(function (u) { return u.f(p); }); });
      if (left.length > 1 && left.some(function (p) { return !c.f(p); })) use.push(c);
    });
    // gereksiz ipuçlarını at
    for (i = use.length - 1; i >= 0; i--) {
      var rest = use.slice(0, i).concat(use.slice(i + 1));
      if (all.filter(function (p) { return rest.every(function (u) { return u.f(p); }); }).length === 1) use = rest;
    }
    var k = ri(0, n - 1);
    return {
      room: "Kuleli Apartman Odası", e: "🏢",
      story: "Duvarda küçük bir apartman maketi var. Kilidin şifresi, bir çocuğun oturduğu katın numarası!",
      q: "<p>" + n + " katlı apartmanda her katta bir çocuk oturuyor (katlar 1'den " + n + "'e kadar):</p><ul class=\"kc-list\">" + use.map(function (u) { return "<li>" + h(u.t) + "</li>"; }).join("") + "</ul><p><b>" + who[k] + " kaçıncı katta oturuyor?</b></p>",
      kind: "code", ans: String(pos[k]),
      hint: "Kesin bilgi veren ipucundan başla (\"en üst kat\", \"hemen üstünde\" gibi). Katları 1'den " + n + "'e bir kâğıda çiz ve isimleri yerleştir.",
      sol: who.map(function (w, i) { return w + " " + pos[i] + ". kat"; }).join(", ") + "."
    };
  }

  // 2) Sembol şifresi
  var FR = [["🍎", "elma"], ["🍌", "muz"], ["🍇", "üzüm"], ["🍓", "çilek"], ["🍐", "armut"], ["🍊", "portakal"]];
  function pzSymbols(lv) {
    var s = A.shuffle(FR.slice()).slice(0, 3), a = ri(2, 9), b = ri(2, 9), c = ri(2, 9);
    var e0 = s[0][0], e1 = s[1][0], e2 = s[2][0], lines, ans, hint, sol;
    if (lv < 2) {
      lines = [e0 + " + " + e0 + " = " + 2 * a, e0 + " + " + e1 + " = " + (a + b), e1 + " + " + e2 + " = " + (b + c)];
      ans = a + b + c; hint = "İlk satıra bak: iki tane " + e0 + " " + 2 * a + " ediyorsa bir tanesi kaçtır? Sonra onu ikinci satırda yerine koy.";
      sol = e0 + " = " + a + ", " + e1 + " = " + b + ", " + e2 + " = " + c + " → toplam " + ans + ".";
      return { room: "Meyve Bahçesi Odası", e: "🍎", story: "Kapının üstünde meyve resimleri var. Her meyve bir sayıyı saklıyor!", q: '<div class="kc-eq">' + lines.join("<br>") + '</div><p><b>' + e0 + " + " + e1 + " + " + e2 + " = ?</b></p>", kind: "code", ans: String(ans), hint: hint, sol: sol };
    }
    lines = [e0 + " + " + e0 + " + " + e0 + " = " + 3 * a, e0 + " × " + e1 + " = " + a * b, e1 + " + " + e2 + " + " + e2 + " = " + (b + 2 * c)];
    ans = a * c + b; hint = "Önce " + e0 + " değerini bul (3 tanesi " + 3 * a + " ediyor). Sonra çarpma satırından " + e1 + " değerini bul.";
    sol = e0 + " = " + a + ", " + e1 + " = " + b + ", " + e2 + " = " + c + " → " + a + " × " + c + " + " + b + " = " + ans + ".";
    return { room: "Meyve Bahçesi Odası", e: "🍎", story: "Kapının üstünde meyve resimleri var. Her meyve bir sayıyı saklıyor!", q: '<div class="kc-eq">' + lines.join("<br>") + '</div><p><b>' + e0 + " × " + e2 + " + " + e1 + " = ?</b></p>", kind: "code", ans: String(ans), hint: hint, sol: sol };
  }

  // 3) Sayı örüntüsü
  function pzPattern(lv) {
    var t = lv < 2 ? pick(["add", "add2", "mul"]) : pick(["inc", "alt", "mul", "sq"]), a = [], i, rule;
    if (t === "add" || t === "add2") { var s = ri(2, 30), d = t === "add" ? ri(3, 9) : ri(11, 25); for (i = 0; i < 6; i++) a.push(s + i * d); rule = "Her adımda " + d + " ekleniyor."; }
    else if (t === "mul") { var m = pick([2, 3]), s2 = ri(1, 5); for (i = 0; i < 6; i++) a.push(s2 * Math.pow(m, i)); rule = "Her sayı bir öncekinin " + m + " katı."; }
    else if (t === "inc") { var x = ri(1, 10); for (i = 0; i < 6; i++) { a.push(x); x += i + 2; } rule = "Artış miktarı her adımda 1 büyüyor: +2, +3, +4, +5…"; }
    else if (t === "alt") { var y = ri(20, 40), p = ri(5, 9), q = ri(2, 4); for (i = 0; i < 6; i++) { a.push(y); y += i % 2 ? -q : p; } rule = "Sırayla +" + p + " ve −" + q + " yapılıyor."; }
    else { for (i = 0; i < 6; i++) a.push((i + 1) * (i + 1)); rule = "Sayılar 1×1, 2×2, 3×3… şeklinde."; }
    var hide = lv >= 3 ? ri(2, 4) : 5, ans = a[hide];
    var shown = a.map(function (v, j) { return j === hide ? '<span class="kc-q">?</span>' : "<span>" + v + "</span>"; }).join("");
    return {
      room: "Taş Merdiven Odası", e: "🪜",
      story: "Merdivenin her basamağında bir sayı yazıyor. Bir basamak kırılmış, sayısı kaybolmuş!",
      q: '<div class="kc-row">' + shown + "</div><p><b>Soru işaretinin yerine hangi sayı gelmeli?</b></p>",
      kind: "code", ans: String(ans),
      hint: "Yan yana iki sayının farkına (ya da kaç katı olduğuna) bak. Farklar da bir örüntü oluşturabilir!",
      sol: rule + " Kayıp sayı " + ans + "."
    };
  }

  // 4) Basamak şifresi (4 basamaklı kasa)
  function digitClue(v) {
    var o = [];
    if (v === 9) o.push("en büyük rakam");
    if (v === 1) o.push("en küçük tek rakam");
    if (v === 0) o.push("sıfır");
    if (v >= 2) { var x = ri(1, v - 1); o.push(x + " ile " + ek(v - x, "gen") + " toplamı"); }
    if (v >= 0 && v <= 8) { var y = ri(v + 1, 9); o.push(ek(y, "abl") + " " + (y - v) + " eksik"); }
    if (v === 4 || v === 6 || v === 8) o.push(ek(v * 2, "gen") + " yarısı");
    if (v === 6 || v === 8 || v === 9 || v === 4) o.push((v === 9 ? "3 ile 3'ün çarpımı" : v === 8 ? "2 ile 4'ün çarpımı" : v === 6 ? "2 ile 3'ün çarpımı" : "2 ile 2'nin çarpımı"));
    return pick(o);
  }
  function pzSafe(lv) {
    var d = [ri(1, 9)], i; while (d.length < 4) { var v = ri(0, 9); if (d.indexOf(v) < 0) d.push(v); }
    var B = ["Binler", "Yüzler", "Onlar", "Birler"], lines = ["<b>" + B[0] + "</b> basamağındaki rakam: " + digitClue(d[0]) + "."];
    for (i = 1; i < 4; i++) {
      var j = ri(0, i - 1), diff = d[i] - d[j];
      if (lv >= 2 && diff !== 0 && Math.random() < 0.6) lines.push("<b>" + B[i] + "</b> basamağındaki rakam, " + B[j].toLowerCase() + " basamağındakinden " + Math.abs(diff) + (diff > 0 ? " fazla." : " eksik."));
      else if (lv >= 2 && d[j] !== 0 && d[i] === 2 * d[j]) lines.push("<b>" + B[i] + "</b> basamağındaki rakam, " + B[j].toLowerCase() + " basamağındakinin 2 katı.");
      else lines.push("<b>" + B[i] + "</b> basamağındaki rakam: " + digitClue(d[i]) + ".");
    }
    return {
      room: "Hazine Kasası Odası", e: "🧰",
      story: "Köşede 4 basamaklı şifresi olan demir bir kasa duruyor. Kasanın üstündeki notta ipuçları var:",
      q: '<ul class="kc-list">' + lines.map(function (l) { return "<li>" + l + "</li>"; }).join("") + "</ul><p><b>Kasanın 4 basamaklı şifresi nedir?</b></p>",
      kind: "code", ans: d.join(""),
      hint: "Önce binler basamağını bul. Diğer basamakları bulduğun rakamlara göre yaz: binler, yüzler, onlar, birler sırasıyla.",
      sol: "Şifre " + d.join("") + ": binler " + d[0] + ", yüzler " + d[1] + ", onlar " + d[2] + ", birler " + d[3] + "."
    };
  }

  // 5) Saat kulesi (süre hesabı) — cevap SSDD
  function p2(n) { return (n < 10 ? "0" : "") + n; }
  function pzClock(lv) {
    var H = ri(7, 15), M = pick([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]), dh = ri(1, lv < 2 ? 2 : 4), dm = pick(lv < 2 ? [15, 30, 45] : [20, 35, 40, 50, 55]);
    var tot = H * 60 + M + dh * 60 + dm, eH = Math.floor(tot / 60) % 24, eM = tot % 60;
    var act = pick(["Kütüphane", "Bilim şenliği", "Satranç turnuvası", "Resim sergisi"]);
    return {
      room: "Saat Kulesi", e: "⏰",
      story: "Kulenin büyük saati durmuş! Doğru saati kurarsan kapı açılacak.",
      q: "<p>" + act + " saat <b>" + p2(H) + "." + p2(M) + "</b>'te başladı ve <b>" + dh + " saat " + dm + " dakika</b> sürdü.</p><p><b>Saat kaçta bitti?</b> (4 rakamla yaz: örneğin 14.05 → 1405)</p>",
      kind: "code", ans: p2(eH) + p2(eM), clock: true,
      hint: "Önce saatleri ekle: " + p2(H) + "." + p2(M) + " + " + dh + " saat. Sonra dakikaları ekle; 60 dakikayı geçerse 1 saat daha ekle.",
      sol: p2(H) + "." + p2(M) + " + " + dh + " sa = " + p2(H + dh) + "." + p2(M) + "; + " + dm + " dk = " + p2(eH) + "." + p2(eM) + "."
    };
  }

  // 6) Harita odası (kroki ve yönler)
  var PLACES = ["🏫 Okul", "🏥 Hastane", "🌳 Park", "🛒 Market", "📚 Kütüphane", "🕌 Cami", "🏛️ Müze", "✏️ Kırtasiye", "🎭 Tiyatro", "🏟️ Stadyum", "🚒 İtfaiye", "🏤 Postane"];
  var DIRS = [["kuzeyinde", -1, 0], ["güneyinde", 1, 0], ["doğusunda", 0, 1], ["batısında", 0, -1], ["kuzeydoğusunda", -1, 1], ["kuzeybatısında", -1, -1], ["güneydoğusunda", 1, 1], ["güneybatısında", 1, -1]];
  function pzMap(lv) {
    var pl = A.shuffle(PLACES.slice()).slice(0, 9), grid = [[0, 1, 2], [3, 4, 5], [6, 7, 8]], tries = 0, r, c, D;
    var dirs = lv < 2 ? DIRS.slice(0, 4) : DIRS.slice(4);
    do { r = ri(0, 2); c = ri(0, 2); D = pick(dirs); tries++; } while (!(r + D[1] >= 0 && r + D[1] <= 2 && c + D[2] >= 0 && c + D[2] <= 2) && tries < 50);
    var tgt = pl[grid[r + D[1]][c + D[2]]], others = A.shuffle(pl.filter(function (p) { return p !== tgt && p !== pl[grid[r][c]]; })).slice(0, 3);
    var opts = A.shuffle([tgt].concat(others));
    var cells = pl.map(function (p) { return '<div class="kc-cell">' + h(p) + "</div>"; }).join("");
    return {
      room: "Harita Odası", e: "🗺️",
      story: "Masada eski bir kasaba krokisi duruyor. Doğru yeri gösterirsen gizli çekmece açılacak!",
      q: '<div class="kc-mapwrap"><div class="kc-compass"><b>K</b><span>B ✛ D</span><b>G</b></div><div class="kc-map">' + cells + "</div></div><p><b>Krokide " + h(pl[grid[r][c]]) + " kutusunun hemen " + D[0] + " hangi yer var?</b></p>",
      kind: "opt", opts: opts, c: opts.indexOf(tgt),
      hint: "Kuzey yukarı, güney aşağı, doğu sağ, batı sol. Kuzeydoğu = yukarı ve sağ çapraz.",
      sol: h(pl[grid[r][c]]) + " kutusunun hemen " + D[0] + " " + h(tgt) + " var."
    };
  }

  // 7) Terazi odası (kütle ve denge)
  var OBJ = [["🎁", "kutu"], ["⚽", "top"], ["🧸", "ayıcık"], ["📦", "koli"], ["🪀", "yoyo"]];
  function pzScale(lv) {
    var o = A.shuffle(OBJ.slice()).slice(0, 3), small = pick([50, 100, 150, 200, 250]), k = ri(2, 4), m = ri(1, 2);
    while (k % m) k++;
    var big = small * k / m;
    var q = "<p>Eşit kollu terazi dengede:</p><div class=\"kc-eq\">" + m + " " + o[0][0] + " = " + k + " " + o[1][0] + "</div><p>1 " + o[1][0] + " (" + o[1][1] + ") " + small + " gramdır.</p>";
    var ans = big, sol = k + " × " + small + " = " + k * small + " g. Bu, " + m + " tane " + o[0][0] + " ağırlığına eşit → 1 " + o[0][0] + " = " + (m > 1 ? k * small + " ÷ " + m + " = " : "") + big + " g.";
    if (lv >= 2) {
      var j = ri(2, 3); q += "<div class=\"kc-eq\">1 " + o[2][0] + " = " + j + " " + o[0][0] + "</div>"; ans = big * j;
      q += "<p><b>1 " + o[2][0] + " (" + o[2][1] + ") kaç gramdır?</b></p>"; sol += " 1 " + o[2][0] + " = " + j + " × " + big + " = " + ans + " g.";
    } else q += "<p><b>1 " + o[0][0] + " (" + o[0][1] + ") kaç gramdır?</b></p>";
    return { room: "Terazi Odası", e: "⚖️", story: "Odanın ortasında kocaman bir terazi var. Doğru ağırlığı söylersen kapı açılır!", q: q, kind: "code", ans: String(ans), hint: "Önce bilinen nesnelerin toplam ağırlığını bul, sonra karşı taraftaki nesne sayısına böl.", sol: sol };
  }

  // 8) Robot makine (algoritma)
  function pzMachine(lv) {
    var dv = ri(5, 12), m1 = ri(2, 9), m2 = ri(10, 20), n = ri(60, lv < 2 ? 199 : 999), r = n % dv;
    var ans = r % 2 === 0 ? r * m1 : r * m2;
    return {
      room: "Robot Atölyesi", e: "🤖",
      story: "Bir robot kapının önünü kapatmış. Programını doğru çalıştırırsan kenara çekilecek!",
      q: '<ol class="kc-list"><li>Giriş sayısını <b>' + dv + "</b>" + ek(dv, "dat").slice(String(dv).length) + " böl, <b>kalanı</b> bul.</li><li>Kalan <b>çift</b> ise kalanı <b>" + m1 + "</b> ile çarp.</li><li>Kalan <b>tek</b> ise kalanı <b>" + m2 + "</b> ile çarp.</li><li>Sonucu ekrana yaz.</li></ol><p>Giriş sayısı: <b>" + n + "</b></p><p><b>Ekranda hangi sayı görünür?</b></p>",
      kind: "code", ans: String(ans),
      hint: n + " ÷ " + dv + " işlemini yap; bölüm değil, KALAN önemli. Kalan 0 ise çift sayılır.",
      sol: n + " ÷ " + dv + " → kalan " + r + " (" + (r % 2 === 0 ? "çift" : "tek") + ") → " + r + " × " + (r % 2 === 0 ? m1 : m2) + " = " + ans + "."
    };
  }

  // 9) Altın kesesi (kesirler)
  function pzFraction(lv) {
    var b = pick([3, 4, 5, 6, 8]), a = ri(1, b - 1), unit = ri(3, lv < 2 ? 8 : 15), tot = b * unit, part = a * unit;
    if (lv < 2) return { room: "Altın Kesesi Odası", e: "💰", story: "Yerde altınlarla dolu bir kese var. Kapıyı açmak için doğru sayıda altını kilide koymalısın!", q: "<p>Kesede <b>" + tot + "</b> altın var. Kilit, altınların <b>" + a + "/" + b + "</b> kadarını istiyor.</p><p><b>Kilide kaç altın koymalısın?</b></p>", kind: "code", ans: String(part), hint: "Önce " + tot + " altını " + b + " eş gruba ayır (bir grup = 1/" + b + "). Sonra " + a + " grubu al.", sol: tot + " ÷ " + b + " = " + unit + "; " + unit + " × " + a + " = " + part + " altın." };
    var left = tot - part;
    return { room: "Altın Kesesi Odası", e: "💰", story: "Yerde altınlarla dolu bir kese var. Kapıyı açmak için kalan altınları saymalısın!", q: "<p>Kesede <b>" + tot + "</b> altın vardı. Altınların <b>" + a + "/" + b + "</b> kadarı bir hazine sandığına kondu.</p><p><b>Kesede kaç altın kaldı?</b></p>", kind: "code", ans: String(left), hint: "1/" + b + " = " + tot + " ÷ " + b + ". Sandığa konanı bul, sonra toplamdan çıkar.", sol: tot + " ÷ " + b + " = " + unit + "; sandığa " + part + " altın kondu; " + tot + " − " + part + " = " + left + "." };
  }

  var GENS = [pzFloors, pzSymbols, pzPattern, pzSafe, pzClock, pzMap, pzScale, pzMachine, pzFraction];

  // ---------------- Oyun durumu ----------------
  var KC = null;
  function kcStart() {
    var gens = A.shuffle(GENS.slice()).slice(0, ROOMS);
    // Son kapı her zaman hazine kasası olsun (büyük final)
    if (gens.indexOf(pzSafe) < 0) gens[ROOMS - 1] = pzSafe; else { gens.splice(gens.indexOf(pzSafe), 1); gens.push(pzSafe); }
    KC = { rooms: gens.map(function (g, i) { return g(i); }), k: 0, solved: 0, typed: "", pick: null, wrong: 0, mist: 0, hints: 3, used: 0, shown: false, state: "play", start: Date.now(), over: false };
    var g = G(); g.kc.runs++; A.save();
    A.go({ name: "kc" }, A.cur().name === "kc");
  }
  function room() { return KC.rooms[KC.k]; }
  function locks() {
    var o = "";
    for (var i = 0; i < ROOMS; i++) o += '<span class="kc-lock ' + (i < KC.k || (i === KC.k && KC.state === "open") ? "on" : i === KC.k ? "now" : "") + '">' + (i < KC.k || (i === KC.k && KC.state === "open") ? "🔓" : "🔒") + "</span>";
    return '<div class="kc-locks">' + o + "</div>";
  }
  function starsFor() { var bad = KC.mist + KC.used * 1; return KC.solved < ROOMS ? 1 : bad <= 1 ? 3 : bad <= 4 ? 2 : 1; }

  function vKcHome() {
    var g = G(), b = g.best.kc;
    return A.header("🔐 Kaçış Odası", C) + '<main class="wrap">' +
      '<div class="kc-intro">' + A.owl(84, "bounce") + "<div><b>Eyvah, kapılar kilitlendi!</b><p>Puhu'nun gizemli kütüphanesinde " + ROOMS + " oda var ve her odanın kapısı şifreli bir kilitle kapalı. Bulmacaları çöz, kilitleri aç ve kütüphaneden kaç! 🗝️</p></div></div>" +
      '<div class="kc-rules"><div>🧩 Her oyunda bulmacalar <b>yeniden</b> oluşur, hiç aynısı gelmez.</div><div>💡 <b>3 ipucu</b> hakkın var. İpucu ve yanlış denemeler yıldızını azaltır.</div><div>🆘 Bir kilitte 3 kez yanılırsan Puhu çözümü gösterir, sonraki odaya geçersin.</div><div>🏆 En son oda: büyük <b>hazine kasası</b>!</div></div>' +
      (b ? '<p class="muted center">En iyi kaçışın: ' + "★".repeat(b) + " · " + g.kc.wins + " kez kaçtın</p>" : "") +
      '<button class="wide-btn" style="--c:' + C + '" data-act="kcStart">🔐 Maceraya Başla</button></main>';
  }

  function vKc() {
    if (!KC) return vKcHome();
    if (KC.over) {
      var s = starsFor(), secs = Math.round((KC.end - KC.start) / 1000);
      return A.header("🔐 Kaçış Odası", C) + '<main class="wrap result"><div class="res-card" style="--c:' + C + '">' + A.owl(104, "bounce") +
        "<h2>" + (KC.solved === ROOMS ? (s === 3 ? "Muhteşem kaçış! 🏆" : "Kütüphaneden kaçtın! 🎉") : "Kaçtın ama Puhu yardım etti 🙂") + '</h2><div class="bigstars">' + A.starsHtml(s, true) +
        '</div><div class="muted">' + KC.solved + "/" + ROOMS + " kilidi kendin açtın · " + KC.mist + " yanlış deneme · " + KC.used + " ipucu · " + A.mmss(secs) + " · ⭐ +" + s * 3 + "</div></div>" +
        '<button class="wide-btn" style="--c:' + C + '" data-act="kcStart">🔄 Yeni Kütüphane (yeni bulmacalar)</button>' +
        '<button class="wide-btn ghost" style="--c:#F3722C" data-act="g2Back">🎮 Oyunlara Dön</button></main>';
    }
    var R = room(), open = KC.state === "open", body = "";
    body += locks() + '<div class="kc-room"><div class="kc-rh"><span class="kc-re">' + R.e + "</span><div><small>" + (KC.k + 1) + ". kapı</small><b>" + R.room + "</b></div></div>" +
      '<p class="kc-story">' + R.story + '</p><div class="kc-paper">' + R.q + "</div></div>";
    if (R.kind === "opt") {
      body += '<div class="opts">' + R.opts.map(function (o, j) {
        var cls = open ? (j === R.c ? "ok" : j === KC.pick ? "bad" : "dim") : (KC.badPick && KC.badPick[j] ? "bad dim" : "");
        return '<button class="opt ' + cls + '" data-act="kcPick" data-j="' + j + '"' + (open || (KC.badPick && KC.badPick[j]) ? " disabled" : "") + '><span class="L">' + "ABCD"[j] + '</span><span class="ot">' + h(o) + "</span></button>";
      }).join("") + "</div>";
    } else {
      var n = R.ans.length, boxes = "";
      for (var i = 0; i < n; i++) boxes += (R.clock && i === 2 ? '<span class="kc-colon">:</span>' : "") + '<span class="kc-box' + (open ? " ok" : KC.shake ? " bad" : "") + '">' + (open ? R.ans.charAt(i) : KC.typed.charAt(i) || "") + "</span>";
      body += '<div class="kc-code">' + boxes + "</div>";
      if (!open) {
        var keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "⌫", "0", "✓"];
        body += '<div class="kc-pad">' + keys.map(function (k) { return '<button class="kc-key' + (k === "✓" ? " go" : k === "⌫" ? " del" : "") + '" data-act="kcKey" data-k="' + k + '">' + k + "</button>"; }).join("") + "</div>";
      }
    }
    if (KC.hintOn && !open) body += '<div class="kc-hint">💡 ' + R.hint + "</div>";
    if (!open && KC.wrong) body += fbHtml(false, KC.wrong === 1 ? "Kilit açılmadı! 🔒" : "Hâlâ kilitli… Son bir deneme hakkın var!", "Tekrar dene. " + (KC.hints && !KC.hintOn ? "İstersen ipucu alabilirsin." : ""));
    if (open) body += fbHtml(!KC.shown, KC.shown ? "Puhu kilidi senin için açtı 🦉" : pick(["Klik! Kilit açıldı! 🔓", "Harika, kapı açıldı! 🎉", "Süper dedektif! 🕵️"]), "<b>Çözüm:</b> " + R.sol);
    if (!open && !KC.hintOn) body += '<button class="link" data-act="kcHint"' + (KC.hints ? "" : " disabled") + ">💡 İpucu al (" + KC.hints + " hakkın kaldı)</button>";
    if (open) body += '<button class="wide-btn" style="--c:' + C + '" data-act="kcNext">' + (KC.k + 1 < ROOMS ? "🚪 Sonraki Odaya Geç" : "🏆 Kütüphaneden Çık") + "</button>";
    return A.header("🔐 Kaçış Odası", C, '<span class="pill">' + (KC.k + 1) + "/" + ROOMS + "</span>") + '<main class="wrap kc">' + body + "</main>";
  }

  function kcCheck(ok) {
    var R = room();
    if (ok) { KC.state = "open"; KC.solved = (KC.solved || 0) + 1; A.sfx.ok(); if (KC.k + 1 < ROOMS) A.toast("🔓 " + (KC.k + 1) + ". kilit açıldı!"); }
    else {
      KC.wrong++; KC.mist++; A.sfx.bad();
      if (KC.wrong >= 3) { KC.state = "open"; KC.shown = true; if (R.kind === "code") KC.typed = R.ans; }
      else { KC.shake = true; setTimeout(function () { KC && (KC.shake = false); }, 400); }
    }
    A.render(); scrollFb();
  }

  A.register(
    { kcHome: vKcHome, kc: vKc },
    {
      kcHome: function () { A.go({ name: "kcHome" }); },
      kcStart: function () { kcStart(); },
      kcKey: function (d) {
        var R = room(); if (!R || KC.state !== "play") return;
        if (d.k === "⌫") { KC.typed = KC.typed.slice(0, -1); A.render(); return; }
        if (d.k === "✓") {
          if (KC.typed.length < R.ans.length) { A.toast("Şifre " + R.ans.length + " rakamlı, kutuların hepsini doldur 🔢"); return; }
          var ok = KC.typed === R.ans; if (!ok) { var t = KC.typed; KC.typed = ""; KC.last = t; } kcCheck(ok); return;
        }
        if (KC.typed.length >= R.ans.length) { A.toast("Kutular doldu. ✓ ile dene ya da ⌫ ile sil"); return; }
        KC.typed += d.k; A.sfx.tap(); A.render();
      },
      kcPick: function (d) {
        var R = room(), j = +d.j; if (!R || KC.state !== "play") return;
        KC.pick = j;
        if (j !== R.c) { KC.badPick = KC.badPick || {}; KC.badPick[j] = true; }
        kcCheck(j === R.c);
      },
      kcHint: function () { if (!KC || !KC.hints || KC.hintOn) return; KC.hints--; KC.used++; KC.hintOn = true; A.sfx.tap(); A.render(); },
      kcNext: function () {
        if (KC.k + 1 >= ROOMS) {
          KC.over = true; KC.end = Date.now(); KC.solved = KC.solved || 0;
          var s = starsFor(), g = G(), st = A.st();
          g.best.kc = Math.max(g.best.kc || 0, s); if (KC.solved === ROOMS) g.kc.wins++;
          st.stars += s * 3; A.touchStreak(); A.save(); A.gameDone(); if (s >= 2) A.confetti(); A.sfx.win();
          if (A.checkAch) A.checkAch();
          A.render(true); return;
        }
        KC.k++; KC.typed = ""; KC.pick = null; KC.badPick = null; KC.wrong = 0; KC.shown = false; KC.hintOn = false; KC.state = "play";
        A.render(true);
      }
    }
  );
  // Testler için: üreticileri dışarı aç
  A.KC_GENS = GENS; A.KC_EK = ek;
})();
