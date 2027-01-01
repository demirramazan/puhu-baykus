// Karalama Kâğıdı: testte, denemede ve konu anlatımındaki sorularda işlem yapmak için altta açılan kareli kâğıt.
// Soru ve şıklar üstte görünür kalır, kâğıt açıkken de cevap işaretlenir. Çizimler yalnızca o test ya da deneme süresince bellekte durur.
(function () {
  "use strict";
  var DERS = { mat: 1, man: 1 };           // testlerde yalnızca bu derslerde; denemelerde bütün sorularda
  var KALEM = 3.6, SILGI = 30, KARE = 40, SATIR = 30;   // KARE: rakam tuşlarıyla yazarken en küçük kare
  var el, sahne, cv, cx, halka, ipucu, imlec, tuslar, tus = {};
  var istek = false;                        // çocuk kâğıdı açtı mı (sonraki soruda da açık gelsin)
  var bak = false;                          // cevaptan sonra kendi işlemine bakıyor
  var acik = false, arac = 0, oran = 0;     // oran: tutamaçla ayarlanan kâğıt yüksekliği (0 = kendiliğinden)
  var soru = null, kayma = 0;               // görünen sorunun kimliği ve soru bölümünün kaydırması
  var ciz = null, sonDokunma = null, kalemAni = -1e9, surme = null;

  var kartlar = {}, kart = null, soruEl;     // konu anlatımındaki sorular (mini kontrol, sınav örneği, tahta sorusu)
  var yeni = false;                         // kâğıt düğmeye basılarak mı açıldı

  // Şu an kâğıt açılabilecek soru: kok[i] altında çizimler durur
  function testSorusu(q) {
    if (!q || q.finished || !(q.mode === "exam" || DERS[q.qs[q.i].raw.s])) return null;
    return { kok: q, i: q.i, k: q.start + ":" + q.i, cevap: q.mode !== "exam" && q.ans[q.i] !== null };
  }
  function Q() {
    var c = AB.cur(); if (!c) return null;
    if (c.name === "quiz") return testSorusu(AB.quiz());
    var B = window.PZ && PZ.kagit(); if (B) return { kok: B.kok, i: B.i, k: "kitap" + B.i, kitap: 1 };   // tam ekran kitapçığın boş kâğıdı (zoom.js)
    var K = kart && kartlar[kart];
    if (!K || !document.querySelector('#app [data-act=kgKart][data-k="' + kart + '"]')) return null;
    return { kok: c, i: kart, k: kart, cevap: K.cevap, K: K };
  }
  function sayfa(q) { var o = q.kok; o.kg = o.kg || {}; return o.kg[q.i] || (o.kg[q.i] = { w: 0, s: [] }); }
  function dolu(q) { var p = q.kok.kg && q.kok.kg[q.i]; return !!(p && p.s.length && p.s[p.s.length - 1].t !== 2); }

  function dugme(q, act) {
    if (q.cevap && !dolu(q)) return "";
    return '<button class="kg-btn" data-act="' + act + '"><i>' + IKON.kalem + "</i><span>" + (q.cevap ? "Yazdıklarıma bak" : dolu(q) ? "Yazmaya devam et" : "Yazarak çöz") + '</span><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>';
  }
  // Soru ekranındaki düğme
  function btn(quiz) { var q = testSorusu(quiz); return q ? dugme(q, "kgAc") : ""; }
  // Konu anlatımındaki soru kartının düğmesi. K: { ders, p, q, o: [şık], act, cevap, ses }
  function kartBtn(key, K) {
    if (!DERS[K.ders]) return "";
    kartlar[key] = K;
    return dugme({ kok: AB.cur(), i: key, cevap: K.cevap }, 'kgKart" data-k="' + key);
  }
  function govde() { return kart ? soruEl : document.querySelector("main.quiz"); }
  // Anlatımdaki soru, kâğıt açıkken üstte test ekranındaki gibi gösterilir; sayfa altta yerinde kalır
  function soruYaz(K) {
    var f = AB.fmt, S = AB.subj(K.ders), duz = String((K.p ? K.p + " " : "") + K.q).replace(/<[^>]+>/g, " ").replace(/\*\*/g, "");
    var html = (K.p ? '<div class="passage">' + f(K.p) + "</div>" : "") +
      '<div class="qcard"><div class="qtext">' + f(K.q) + "</div>" + (K.ses ? '<button class="spk" data-act="speakText" data-t="' + AB.h(duz) + '" aria-label="Soruyu oku">🔊</button>' : "") + "</div>" +
      '<div class="opts">' + K.o.map(function (o, j) { return '<button class="opt" data-act="' + K.act + '" data-k="' + kart + '" data-j="' + j + '"' + (K.cevap ? " disabled" : "") + '><span class="L">' + "ABCD"[j] + '</span><span class="ot">' + f(o) + "</span></button>"; }).join("") + "</div>";
    if (!soruEl) { soruEl = document.createElement("div"); soruEl.className = "wrap quiz q2 kg-soru"; document.body.appendChild(soruEl); }
    soruEl.style.setProperty("--c", S ? S.color : "#5B3FD9");
    if (soruEl._h !== html) { soruEl.innerHTML = html; soruEl._h = html; }
  }

  function resim(k) { return '<img src="img/kg-' + k + '.webp" alt="" draggable="false">'; }
  var IKON = { kalem: resim("kalem"), silgi: resim("silgi"), geri: resim("geri"), temiz: resim("temiz"), rakam: "<b>123</b>" };

  var TUS_AD = { "+": "Artı", "−": "Eksi", "×": "Çarpı", "÷": "Bölme", "=": "Eşittir", ",": "Virgül", "―": "İşlem çizgisi", "⌫": "Sil" };
  var CZ = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var TUS_RES = {
    "―": CZ + '<path d="M3 17h18"/><path d="M8 11h8M12 7v8" opacity=".35"/></svg>',
    "⌫": CZ + '<path d="M9 5h11a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H9l-6-7z"/><path d="M12 9.5l5 5M17 9.5l-5 5"/></svg>'
  };

  function kur() {
    el = document.createElement("section");
    el.id = "kagit"; el.setAttribute("aria-label", "Karalama kâğıdı"); el.hidden = true;
    el.innerHTML = '<div class="kg-tut" aria-hidden="true"><i></i></div><div class="kg-ar">' +
      [[["kalem", "Kalem"], ["silgi", "Silgi"], ["rakam", "Rakam tuşları"]], [["geri", "Geri al"], ["temiz", "Temizle"]]].map(function (g, n) {
        return '<div class="kg-grup' + (n ? " sade" : "") + '">' + g.map(function (x) { return '<button type="button" data-kg="' + x[0] + '" aria-label="' + x[1] + '">' + IKON[x[0]] + "</button>"; }).join("") + "</div>";
      }).join("") + '<button type="button" class="kg-kapat" data-kg="kapat">Kapat</button></div>' +
      '<div class="kg-sahne"><canvas></canvas><p>' + IKON.kalem + '<span></span></p><b></b><u></u></div><div class="kg-tus" hidden>' +
      ["1234567890", "+−×÷=,―⌫"].map(function (r) { return "<div>" + r.split("").map(function (k) { return '<button type="button" data-t="' + k + '"' + (TUS_AD[k] ? ' aria-label="' + TUS_AD[k] + '"' : "") + (r[0] === "+" ? ' class="is"' : "") + ">" + (TUS_RES[k] || k) + "</button>"; }).join("") + "</div>"; }).join("") + "</div>";
    document.body.appendChild(el);
    sahne = el.querySelector(".kg-sahne"); cv = sahne.querySelector("canvas"); cx = cv.getContext("2d"); ipucu = sahne.querySelector("p"); halka = sahne.querySelector("b"); imlec = sahne.querySelector("u"); tuslar = el.querySelector(".kg-tus");
    [].forEach.call(tuslar.querySelectorAll("button"), function (b) { b.addEventListener("click", function () { tusla(b.getAttribute("data-t")); }); });
    [].forEach.call(el.querySelectorAll("[data-kg]"), function (b) { tus[b.getAttribute("data-kg")] = b; b.addEventListener("click", function () { komut(b.getAttribute("data-kg")); }); });
    sahne.addEventListener("pointerdown", bas); sahne.addEventListener("pointermove", surukle);
    sahne.addEventListener("pointerup", birak); sahne.addEventListener("pointercancel", birak);
    sahne.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    var tut = el.querySelector(".kg-tut"), t = null;
    tut.addEventListener("pointerdown", function (e) { t = e.pointerId; kaymaAl(); try { tut.setPointerCapture(t); } catch (x) { } });
    tut.addEventListener("pointermove", function (e) { if (t === e.pointerId) { oran = (innerHeight - e.clientY) / innerHeight; yerles(); } });
    ["pointerup", "pointercancel"].forEach(function (n) { tut.addEventListener(n, function () { t = null; }); });
    addEventListener("resize", function () { if (acik) { kaymaAl(); oran = 0; yerles(); } });
  }

  function komut(k) {
    var q = Q(); if (!q) return;
    var p = sayfa(q);
    AB.sfx.tap();
    if (k === "kalem" || k === "silgi" || k === "rakam") { aracSec(k === "rakam" ? 2 : k === "silgi" ? 1 : 0); return; }
    if (k === "geri") { var son = p.s.pop(); if (son && son.im) p.im = son.im; gorunur(p); }
    else if (k === "temiz") { if (dolu(q)) p.s.push({ t: 2, im: p.im }); if (arac !== 2) arac = 0; p.im = null; p.oy = 0; }   // Geri al ile temizleme de geri gelir
    else if (k === "kapat") { kapat(); return; }
    boya(); durum();
  }
  function kapat() {
    if (!acik) return false;
    var q = Q(); ciz = null;
    if (q && q.kitap) { PZ.kagitKapat(); return true; }
    bak = istek = false; kart = null;
    AB.renderSoft(); return true;
  }

  function aracSec(a) {
    var q = Q(), eski = arac; if (!q) return;
    arac = a; durum();
    if ((eski === 2) !== (a === 2)) yerles(); else boya();
  }

  // ---------- Rakam tuşları ----------
  // Kâğıda {t:3} karedeki rakam, {t:4} işlem çizgisi olarak girer. İmleç: satır r, sütun c, yön y (1 sağa, -1 sola).
  function sutun(p) { return Math.max(7, Math.floor(p.w / KARE)); }
  function kare(p) { return p.w / sutun(p); }
  function im(p) { return p.im || (p.im = { r: 0, c: 2, y: 1 }); }
  function doluluk(p) {
    var M = {}, C = [];
    p.s.forEach(function (x) { if (x.t === 2) { M = {}; C = []; } else if (x.t === 3) { if (x.k) M[x.r + "," + x.c] = x.k; else delete M[x.r + "," + x.c]; } else if (x.t === 4) C.push(x); });
    return {
      al: function (r, c) { return M[r + "," + c] || ""; }, C: C,
      bolme: function (r) {   // satır, üstünde bölme çizgisi olan bir işlemin parçası mı?
        for (var i = r, L; i >= 0; i--) {
          L = Object.keys(M).filter(function (k) { return +k.split(",")[0] === i; });
          if (L.some(function (k) { return M[k] === "│"; })) return true;
          if (!L.length && i < r) return false;
        }
        return false;
      }
    };
  }
  // İşlem çizgisinin altında sonuç birler basamağından başlayıp sola doğru yazılır; bölmede ve başka yerde sağa doğru
  function yon(p, r, c) {
    var D = doluluk(p), i, z;
    if (D.bolme(r)) return 1;
    for (i = r - 1; i >= 0; i--) {
      z = D.C.filter(function (x) { return x.r === i && x.a <= c && c <= x.b; })[0];
      if (z) return -1;
      if (!D.al(i, c) && !D.al(i, c + 1)) return 1;
    }
    return 1;
  }
  function parcaBul(D, r, c) { var a = c, b = c; while (D.al(r, a - 1) && D.al(r, a - 1) !== "│") a--; while (D.al(r, b + 1) && D.al(r, b + 1) !== "│") b++; return [a, b]; }
  function cizgi(p) {
    var D = doluluk(p), I = im(p), r = I.r, c = I.c, S, i, k;
    if (!D.al(r, c)) c = D.al(r, c - 1) ? c - 1 : D.al(r, c + 1) ? c + 1 : -1;
    if (c < 0 || D.al(r, c) === "│") { AB.toast("Önce sayıyı yaz, sonra çizgiyi çek"); return; }
    S = parcaBul(D, r, c);
    var bol = D.bolme(r);
    for (i = r - 1; i >= 0 && !bol; i--) {   // üstündeki sayı daha uzunsa çizgi onu da kapsar
      for (k = S[0]; k <= S[1] && !(D.al(i, k) && D.al(i, k) !== "│"); k++);
      if (k > S[1]) break;
      var U = parcaBul(D, i, k); S = [Math.min(S[0], U[0]), Math.max(S[1], U[1])];
    }
    p.s.push({ t: 4, r: r, a: S[0], b: S[1], im: I });
    // Bölümde soldan başlanır; bölmede kalan yazılınca sıradaki basamak sağına iner
    p.im = { r: r + 1, c: D.al(r, S[0] - 1) === "│" ? S[0] : S[1], y: bol ? 1 : -1 };
  }
  // ÷ tuşu bölme düzenini tek seferde kurar: "│" dik çizgiyle bölenin altındaki çizgiyi birlikte çizer, imleç bölene geçer
  var bolIpucu = false;
  function bol(p) {
    var D = doluluk(p), I = im(p), r = I.r, c = I.c, n = sutun(p), S, d, i;
    if (!D.al(r, c)) c--;
    if (!/\d/.test(D.al(r, c))) { AB.toast("Önce bölünen sayıyı yaz"); return; }
    S = parcaBul(D, r, c); c = S[1] + 1;
    if (D.al(r, c)) { p.im = { r: r, c: c + 1, y: 1 }; return; }   // çizgi zaten var
    // Sağda bölen ve bölüm için üç kare kalmıyorsa bölünen sola kayar
    d = c + 3 - (n - 1);
    if (d > 0 && !D.C.length) {
      for (i = 0; i < d && S[0] - i - 1 >= 0 && !D.al(r, S[0] - i - 1); i++);
      p.s.forEach(function (x) { if (x.t === 3 && x.r === r && x.c >= S[0] && x.c <= S[1]) { x.c -= i; if (x.im && x.im.r === r) x.im = { r: r, c: x.im.c - i, y: x.im.y }; } });
      c -= i;
    }
    if (c > n - 2) { AB.toast("Satır doldu, başka bir kareye dokun"); return; }
    p.s.push({ t: 3, r: r, c: c, k: "│", im: { r: r, c: c, y: 1 } }); p.im = { r: r, c: c + 1, y: 1 };
    if (!bolIpucu) { bolIpucu = true; AB.toast("Böleni yaz, sonra çizginin altına dokun"); }
  }
  // Bölen yazılınca = tuşu da bölümün yerine geçirir
  function bolume(p) {
    var D = doluluk(p), I = im(p), c = D.al(I.r, I.c) ? I.c : I.c - 1, a;
    if (!/\d/.test(D.al(I.r, c))) return false;
    a = parcaBul(D, I.r, c)[0];
    if (D.al(I.r, a - 1) !== "│") return false;
    p.im = { r: I.r + 1, c: a, y: 1 }; return true;
  }
  function tusla(k) {
    var q = Q(); if (!q || arac !== 2) return;
    var p = sayfa(q), I = im(p), D = doluluk(p), n = sutun(p);
    AB.sfx.tap();
    if (k === "―") cizgi(p);
    else if (k === "÷") bol(p);
    else if (k === "=" && bolume(p)) { /* imleç bölüme geçti */ }
    else if (k === "⌫") {
      var c = D.al(I.r, I.c) ? I.c : I.c - I.y;
      if (D.al(I.r, c)) { p.s.push({ t: 3, r: I.r, c: c, k: "", im: I }); p.im = { r: I.r, c: c, y: I.y }; }
      else if (p.s.length && p.s[p.s.length - 1].t === 4) p.im = p.s.pop().im;   // az önce çekilen çizgi
    } else if (I.c < 0 || I.c >= n) AB.toast("Satır doldu, başka bir kareye dokun");
    else { p.s.push({ t: 3, r: I.r, c: I.c, k: k, im: I }); p.im = { r: I.r, c: I.c + I.y, y: I.y }; }
    gorunur(p); boya(); durum();
  }
  function kareSec(e, p) {
    var n = yer(e, p), K = kare(p), r = Math.max(0, Math.min(SATIR - 1, Math.floor(n[1] / K))), c = Math.max(0, Math.min(sutun(p) - 1, Math.floor(n[0] / K))), I = im(p);
    p.im = { r: r, c: c, y: I.r === r && I.c === c ? -I.y : yon(p, r, c) };   // aynı kareye yeniden dokununca yön değişir
    AB.sfx.tap(); gorunur(p); boya(); durum();
  }
  // Yazılan satır hep görünür kalsın
  function kaydir(p, y) { p.oy = Math.max(0, Math.min(y, SATIR * kare(p) - sahne.clientHeight / olcek(p))); }
  function gorunur(p) {
    if (!p.w) return;
    var v = sahne.clientHeight / olcek(p), K = kare(p), o = p.oy || 0, I = im(p);
    if (arac === 2) { if (I.r * K < o) o = I.r * K; else if ((I.r + 1) * K > o + v) o = (I.r + 1) * K - v; }
    else { var alt = 0; p.s.forEach(function (x) { if (x.t > 2) alt = Math.max(alt, (x.r + 2) * K); }); o = Math.min(o, Math.max(0, alt - v)); }
    kaydir(p, o);
  }
  function zemin(p) {
    var b = !!p.w && (arac === 2 || p.s.some(function (x) { return x.t > 2; })), o = olcek(p), K = b ? kare(p) * o : 0, I = im(p);
    sahne.classList.toggle("kg-b", b);
    sahne.style.setProperty("--kk", K + "px"); sahne.style.setProperty("--ky", -(p.oy || 0) * o + "px");
    var g = arac === 2 && I.c >= 0 && I.c < sutun(p);
    imlec.style.display = g ? "block" : "none"; imlec.className = I.y < 0 ? "sol" : "";
    if (g) { imlec.style.width = imlec.style.height = K + "px"; imlec.style.transform = "translate(" + I.c * K + "px," + (I.r * K - (p.oy || 0) * o) + "px)"; }
  }
  function yaziCiz(p, z) {
    var K = kare(p); kalemAyar(0);
    if (z.t === 4) { cx.lineWidth = 3; cx.beginPath(); cx.moveTo(z.a * K + 3, (z.r + 1) * K); cx.lineTo((z.b + 1) * K - 3, (z.r + 1) * K); cx.stroke(); return; }
    if (z.k === "│") { cx.lineWidth = 3; cx.beginPath(); cx.moveTo((z.c + .5) * K, z.r * K + 4); cx.lineTo((z.c + .5) * K, (z.r + 2) * K - 4);
      var D = doluluk(p), u = 3;   // yatay çizgi bölen ya da bölüm uzadıkça uzar
      [z.r, z.r + 1].forEach(function (r) { for (var i = 1; D.al(r, z.c + i); i++) u = Math.max(u, i); });
      cx.moveTo((z.c + .5) * K, (z.r + 1) * K); cx.lineTo(Math.min(sutun(p), z.c + 1 + u) * K - 3, (z.r + 1) * K); cx.stroke(); return;
    }
    cx.font = "800 " + Math.round(K * .78) + "px Nunito, sans-serif"; cx.textAlign = "center"; cx.textBaseline = "alphabetic";
    cx.fillText(z.k, (z.c + .5) * K, (z.r + .78) * K);
  }

  function kaymaAl() { var m = acik && govde(); if (m) kayma = m.scrollTop; }

  // ---------- Yerleşim ----------
  function yerles() {
    var r = document.documentElement, yan = innerWidth > innerHeight && innerWidth >= 640;
    r.classList.toggle("kg-yan", yan);
    if (r.classList.contains("kg-kitap")) {
      r.style.setProperty("--kgh", Math.round(Math.min(innerHeight - 230, Math.max(arac === 2 ? 350 : 200, (oran || .42) * innerHeight))) + "px");
      boyut(); PZ.yerles(); return;
    }
    var m = govde(); if (!m) return;
    var L = [].slice.call(m.querySelectorAll(".opt .ot"));
    m.classList.toggle("kg-tek", L.some(function (o) { return o.textContent.trim().length > (innerWidth < 350 ? 11 : 15) || o.querySelector("svg,img"); }));
    // Uzun tek sözcük dar kutuya sığmazsa şıklar alt alta dizilir
    if ([].some.call(m.querySelectorAll(".opt"), function (o) { return o.scrollWidth > o.clientWidth + 1; })) m.classList.add("kg-tek");
    var ust = m.getBoundingClientRect().top, H = innerHeight, h = 0;
    if (!yan) {
      if (oran) h = oran * H;
      else {
        r.style.setProperty("--kgh", "0px"); m.scrollTop = 0;
        var son = [].filter.call(m.children, function (e) { return e.offsetHeight; }).pop();
        var gerek = son ? son.getBoundingClientRect().bottom - ust + 10 : 200;
        // Ekranın %60'ına sığan soru tam görünür; daha uzunu zaten kayacağı için yarıda bırakılır
        h = H - ust - (gerek <= (H - ust) * .6 ? gerek : (H - ust) * .5);
      }
      h = Math.max(arac === 2 ? 350 : 190, h); h = Math.min(H - ust - 96, h);
    }
    r.style.setProperty("--kgh", Math.round(h) + "px");
    m.scrollTop = kayma;
    boyut();
  }
  function boyut() {
    var w = sahne.clientWidth, h = sahne.clientHeight, d = Math.min(3, window.devicePixelRatio || 1);
    if (!w || !h) return;
    if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
    var q = Q(), p = q && sayfa(q);
    if (p) { if (!p.w && arac === 2) p.w = w; gorunur(p); }
    boya();
  }
  // Kâğıt daralınca (telefon çevrilince) yazılar sığacak kadar küçülür
  function olcek(p) { return p.w && sahne.clientWidth < p.w ? sahne.clientWidth / p.w : 1; }

  // ---------- Çizim ----------
  function kalemAyar(t) {
    cx.globalCompositeOperation = t === 1 ? "destination-out" : "source-over";
    cx.lineWidth = t === 1 ? SILGI : KALEM; cx.lineCap = cx.lineJoin = "round";
    cx.strokeStyle = cx.fillStyle = t === 1 ? "#000" : getComputedStyle(el).getPropertyValue("--kg-murekkep").trim() || "#24358F";
  }
  function parca(p, i) {   // i. noktaya kadar olan yumuşak parça
    var n = i * 2, x = p[n], y = p[n + 1];
    if (!i) { cx.beginPath(); cx.arc(x, y, cx.lineWidth / 2, 0, 7); cx.fill(); return; }
    var ax = p[n - 2], ay = p[n - 1], bx = i > 1 ? (p[n - 4] + ax) / 2 : ax, by = i > 1 ? (p[n - 3] + ay) / 2 : ay;
    cx.beginPath(); cx.moveTo(bx, by); cx.quadraticCurveTo(ax, ay, (ax + x) / 2, (ay + y) / 2); cx.stroke();
  }
  function uc(p) { var n = p.length; if (n < 4) return; cx.beginPath(); cx.moveTo((p[n - 4] + p[n - 2]) / 2, (p[n - 3] + p[n - 1]) / 2); cx.lineTo(p[n - 2], p[n - 1]); cx.stroke(); }
  function hazirla(p) { var d = cv.width / (sahne.clientWidth || 1), o = olcek(p) * d; cx.setTransform(o, 0, 0, o, 0, -(p.oy || 0) * o); }
  function boya() {
    var q = Q(); if (!q || !cv.width) return;
    var p = sayfa(q), i, bas0 = 0, son = {};
    zemin(p);
    cx.setTransform(1, 0, 0, 1, 0, 0); cx.globalCompositeOperation = "source-over"; cx.clearRect(0, 0, cv.width, cv.height);
    hazirla(p);
    for (i = 0; i < p.s.length; i++) { if (p.s[i].t === 2) bas0 = i + 1; if (p.s[i].t === 3) son[p.s[i].r + "," + p.s[i].c] = i; }
    for (; bas0 < p.s.length; bas0++) { var z = p.s[bas0]; if (z.t > 2) { if (z.t === 4 || (z.k && son[z.r + "," + z.c] === bas0)) yaziCiz(p, z); continue; } kalemAyar(z.t); for (i = 0; i < z.p.length / 2; i++) parca(z.p, i); uc(z.p); }
  }
  function durum() {
    var q = Q(); if (!q) return; var p = sayfa(q);
    tus.kalem.classList.toggle("on", arac === 0); tus.silgi.classList.toggle("on", arac === 1);
    tus.kalem.setAttribute("aria-pressed", arac === 0); tus.silgi.setAttribute("aria-pressed", arac === 1);
    tus.geri.disabled = !p.s.length; tus.temiz.disabled = !dolu(q);
    tus.rakam.classList.toggle("on", arac === 2); tus.rakam.setAttribute("aria-pressed", arac === 2); tuslar.hidden = arac !== 2;
    ipucu.hidden = p.s.length > 0; ipucu.lastChild.textContent = arac === 2 ? "Kareye dokun, tuşlarla yaz" : "Parmağınla buraya yaz";
  }

  function yer(e, p) { var b = sahne.getBoundingClientRect(), o = olcek(p); return [(e.clientX - b.left) / o, (e.clientY - b.top) / o + (p.oy || 0)]; }
  function bas(e) {
    var q = Q(); if (!q || (e.pointerType === "mouse" && e.button)) return;
    e.preventDefault();
    if (arac === 2) { if (!surme) { surme = { id: e.pointerId, y: e.clientY, oy: sayfa(q).oy || 0 }; try { sahne.setPointerCapture(e.pointerId); } catch (x) { } } return; }
    if (e.pointerType === "pen") kalemAni = Date.now();
    else if (e.pointerType === "touch" && Date.now() - kalemAni < 4000) return;   // kalemle yazarken el dayaması yazmaz
    var p = sayfa(q);
    if (ciz) {
      if (ciz.p.length > 6 || e.pointerType !== "touch") return;       // ikinci parmak yazmaz
      p.s.pop(); boya();                                               // önce avuç değdiyse onun izini sil, parmağı izle
    }
    if (!p.w) p.w = sahne.clientWidth;
    var n = yer(e, p);
    ciz = { t: arac, p: [n[0], n[1]] }; sonDokunma = e.pointerId; p.s.push(ciz);
    try { sahne.setPointerCapture(e.pointerId); } catch (x) { }
    hazirla(p); kalemAyar(arac); parca(ciz.p, 0); iz(e); ipucu.hidden = true;
  }
  function surukle(e) {
    if (surme) {   // rakam yazarken kâğıt parmakla yukarı aşağı kayar
      var q0 = Q(), dy = e.clientY - surme.y; if (!q0 || e.pointerId !== surme.id) return;
      if (surme.k || Math.abs(dy) > 10) { surme.k = true; var p0 = sayfa(q0); kaydir(p0, surme.oy - dy / olcek(p0)); boya(); }
      return;
    }
    if (!ciz || e.pointerId !== sonDokunma) return;
    var q = Q(); if (!q) return; var p = sayfa(q), L = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
    if (!L.length) L = [e];
    hazirla(p); kalemAyar(ciz.t);
    L.forEach(function (o) {
      var n = yer(o, p), k = ciz.p.length, dx = n[0] - ciz.p[k - 2], dy = n[1] - ciz.p[k - 1];
      if (dx * dx + dy * dy < 1.5) return;
      ciz.p.push(Math.round(n[0] * 10) / 10, Math.round(n[1] * 10) / 10); parca(ciz.p, ciz.p.length / 2 - 1);
    });
    if (e.pointerType === "pen") kalemAni = Date.now();
    iz(e);
  }
  function birak(e) {
    if (surme) {
      if (e.pointerId !== surme.id) return;
      var t = surme, q1 = Q(); surme = null; if (q1 && !t.k && e.type === "pointerup") kareSec(e, sayfa(q1)); return;
    }
    if (!ciz || e.pointerId !== sonDokunma) return;
    var q = Q(); if (q) { hazirla(sayfa(q)); kalemAyar(ciz.t); uc(ciz.p); }
    ciz = null; halka.style.display = "none"; durum();
  }
  function iz(e) {   // silginin yerini gösteren halka
    if (!ciz || ciz.t !== 1) return; var b = sahne.getBoundingClientRect();
    halka.style.cssText = "display:block;transform:translate(" + (e.clientX - b.left - SILGI / 2) + "px," + (e.clientY - b.top - SILGI / 2) + "px)";
  }

  // Her çizimden sonra çağrılır: kâğıt bu soruda görünecek mi?
  function sync() {
    var q = Q(), k = q ? q.k : null, r = document.documentElement;
    if (!q || !q.K) kart = null;
    if (k !== soru) { soru = k; kayma = 0; if (arac !== 2) arac = 0; ciz = surme = null; oran = 0; if (!yeni) bak = false; r.classList.remove("kg-sakin"); }
    else if (kart && acik) kaymaAl();
    if (!q || q.kitap) istek = false;
    var ac = !!q && (q.cevap ? bak : istek || !!q.K || !!q.kitap);
    if (q && q.K && !ac) kart = null;
    if (!ac && !acik) { yeni = false; return; }
    if (!el) kur();
    acik = ac; el.hidden = !acik;
    el.classList.toggle("kg-giris", acik && yeni); yeni = false;
    r.classList.toggle("kg-on", acik); r.classList.toggle("kg-kart", acik && !!kart); r.classList.toggle("kg-kitap", acik && !!q.kitap);
    if (!acik) { r.classList.remove("kg-yan"); r.style.removeProperty("--kgh"); return; }
    r.classList.add("kg-sakin");   // kâğıt kapanınca şıklar yeniden belirmesin
    if (kart) soruYaz(q.K);
    durum(); yerles();
  }
  function kagitAc() {
    var q = Q(); if (!q) return;
    AB.sfx.tap(); yeni = true;
    if (q.cevap) bak = true; else istek = true;
    AB.renderSoft();
  }

  // Şık seçilince ekran yeniden çizilir; uzun soruda okunan yer kaybolmasın
  document.addEventListener("click", kaymaAl, true);

  AB.register({}, {
    kgAc: function () { kagitAc(); scrollTo(0, 0); },
    kgKart: function (d) { kart = d.k; kagitAc(); }
  });
  window.KG = { ikon: IKON, btn: btn, kart: kartBtn, sync: sync, close: kapat };
})();
