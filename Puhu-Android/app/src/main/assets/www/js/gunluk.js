// Bugünün planı: "Bugün ne çalışayım?" sorusuna ana ekranda üç kısa işle cevap verir; üçü bitince sandık açılır (+5 tüy).
// İşler günde bir kez seçilir: konu (ya da sınav tarihi seçilmişse kampın programı), soru ve oyun. Haftanın günleri altında görünür.
// Veri: st.gun = { g: gün başı, b: sınav tarihi, L: işler, ok: {biten iş}, od: sandık açıldı }; biten gün st.days[gün].p = 1
(function () {
  "use strict";
  var A = window.AB, ODUL = 5, AD = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];
  function gun0() { var d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); }
  function key(d) { return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function kayit(g) { return (A.st().days || {})[key(new Date(g))] || {}; }
  function kampTarih() { var b = A.st().burs; return (b && b.date) || ""; }

  // Eksik konu kalmadıysa başarısı en düşük konunun testi
  function enZayif() {
    var st = A.st(), z = null;
    A.SUBJ.forEach(function (S) { S.topics.forEach(function (T) { var r = st.topics[S.key + "." + T.key]; if (r && (!z || r.best < z.b)) z = { s: S.key, t: T.key, b: r.best }; }); });
    return z && { y: "konu", s: z.s, t: z.t, tab: "test" };
  }
  function yap() {
    var k = window.BURS ? BURS.kalan() : null, ilk, o;
    if (k === 0) return [];   // sınav günü: plan yok, kampın kartı yeter
    if (k > 0) ilk = { y: "kamp" };
    else { o = A.oneriSec(); ilk = o ? { y: "konu", s: o.S.key, t: o.T.key, tab: o.tab } : enZayif(); }
    // İlk işte zaten 10 soruluk test varsa soru hedefi 20 olur ki iki iş birden bitmesin
    return (ilk ? [ilk] : []).concat([{ y: "soru", n: ilk && ilk.tab === "ders" ? 10 : 20 }, { y: "oyun" }]);
  }
  function plan() {
    var st = A.st(), p = st.gun, g = gun0(), t = kampTarih();
    if (!p || p.g !== g || p.b !== t || !Array.isArray(p.L)) {
      if (p && p.g < g && !p.od && Array.isArray(p.L) && p.L.length && p.L.every(function (x, i) { return p.ok[i]; })) { ver(); setTimeout(function () { A.toast("🎁 Dünkü sandığından +" + ODUL + " tüy çıktı!"); }, 900); }
      st.gun = p = { g: g, b: t, L: yap(), ok: {}, od: p && p.g === g ? p.od : 0 }; A.save();
    }
    return p;
  }
  function herhangi(o, alan, g) { for (var k in (o || {})) if (o[k] && o[k][alan] >= g) return true; return false; }
  function bitti(p, x, i) {
    if (p.ok[i]) return true;
    var st = A.st(), z, on;
    if (x.y === "kamp") { z = BURS.ozet(); on = z.n > 0 && z.c === z.n; }
    // Çocuk plandaki yerine başka bir konu çalıştıysa o da sayılır
    else if (x.y === "konu") on = x.tab === "ders" ? herhangi(st.study, "r", p.g) : herhangi(st.topics, "d", p.g);
    else if (x.y === "soru") on = (kayit(p.g).q || 0) >= x.n;
    else on = !!kayit(p.g).g;
    if (on) p.ok[i] = 1;
    return !!on;
  }
  // Biten işleri kaydeder; haber: yeni biten iş varsa çocuğa söyle (test sırasında bölmez)
  function bak(haber) {
    var p = plan(), once = Object.keys(p.ok).length, n = p.L.length, c = p.L.filter(function (x, i) { return bitti(p, x, i); }).length;
    if (c > once) {
      if (n && c === n) A.dayRec().p = 1;
      A.save();
      if (haber && A.cur().name !== "quiz" && A.cur().name !== "home") setTimeout(function () { A.toast(c === n ? "🎉 Bugünün planı tamam! Sandığın ana ekranda" : "✅ Bugünün planı: " + c + "/" + n); }, 3200);
    }
    return { p: p, n: n, c: c };
  }
  function ver() { var st = A.st(); st.tuyB = (st.tuyB || 0) + ODUL; }

  /** Üst üste çalışılan gün; dün de bugün de çalışılmadıysa 0. */
  function seri() {
    var s = A.st().streak || {}, d = new Date(), t = key(d); d.setDate(d.getDate() - 1);
    return s.last === t || s.last === key(d) ? s.count || 0 : 0;
  }
  function hafta() {
    var d = new Date(gun0()), b = d.getTime(), n = (d.getDay() + 6) % 7, h = "", say = 0;
    d.setDate(d.getDate() - n);
    for (var i = 0; i < 7; i++) {
      var r = kayit(d.getTime()), t = r.p ? "tam" : r.q || r.g ? "az" : ""; if (r.p) say++;
      h += '<i class="' + t + (d.getTime() === b ? " bu" : "") + '"><s>' + (r.p ? "★" : "") + "</s>" + AD[i] + "</i>";
      d.setDate(d.getDate() + 1);
    }
    return '<div class="gun-w" role="img" aria-label="Bu hafta ' + say + ' günün planı tamamlandı">' + h + "</div>";
  }

  function is(p, x, i, ilk) {
    var ok = bitti(p, x, i), e, b, s, act, S, T, z;
    if (x.y === "kamp") { z = BURS.ozet(); e = window.IC ? IC.svg("kamp", 34) : "🎯"; b = "Kampın bugünkü programı"; s = z.c + " / " + z.n + " tamam"; act = 'data-act="burs"'; }
    else if (x.y === "konu") {
      S = A.subj(x.s); T = A.topic(x.s, x.t); if (!S || !T) return "";
      e = window.IC ? IC.svg(x.s, 34) || S.emoji : S.emoji; b = A.h(T.name); s = x.tab === "ders" ? "📖 Konuyu oku" : "✏️ Testini çöz";
      act = 'data-act="oneri" data-s="' + x.s + '" data-t="' + x.t + '" data-tab="' + x.tab + '"';
    } else if (x.y === "soru") {
      z = Math.min(x.n, kayit(p.g).q || 0); e = "✏️"; b = x.n + " soru çöz"; act = 'data-act="gunSoru"';
      s = z ? z + " / " + x.n : A.st().wrong.length >= 5 ? "Yanlışlarından başla" : "Çalıştığın konulardan";
    } else { e = "🎮"; b = "1 oyun oyna"; s = "Hangisini istersen"; act = 'data-act="games"'; }
    return '<button class="gun-i' + (ok ? " ok" : ilk ? " ilk" : "") + '" ' + act + '><span class="e">' + e + '</span><span class="x"><b>' + b + "</b><small>" + (ok ? "Tamam" : s) + "</small></span><u>" + (ok ? "✅" : "›") + "</u></button>";
  }

  // Ana ekrandaki kart yarı açıktır: sıradaki iş hep görünür, kalan işler ve hafta "Planın tamamı"nda (tercih st.gunA).
  // Sıradaki iş ve düğme açılınca yerinde kalsın diye öbür işler düğmenin altına yazılır.
  function kart() {
    var o = bak(), p = o.p, sira = -1; if (!o.n) return "";
    p.L.forEach(function (x, i) { if (sira < 0 && !bitti(p, x, i)) sira = i; });
    var tam = sira < 0, al = tam && p.od, ac = !!A.st().gunA, ok = '<u aria-hidden="true"></u>', dg = 'data-act="gunAc" aria-controls="gunD" aria-expanded="' + ac + '"';
    var bas = "<b>" + (tam ? "Bugünün planı tamam! 🎉" : "Bugünün planı") + "</b>" + (al ? "" : "<span>" + o.c + " / " + o.n + "</span>"), hat = window.HATIR ? HATIR.oner() : "";
    var kalan = p.L.map(function (x, i) { return i === sira ? "" : is(p, x, i, false); }).join("");
    return '<section class="gun' + (tam ? " tam" : "") + (ac ? " acik" : "") + '">' + (al ? '<button class="gun-h" ' + dg + ">" + bas + ok + "</button>" : '<div class="gun-h">' + bas + "</div>") +
      (al ? "" : (tam ? '<button class="gun-s" data-act="gunSandik"><span>🎁</span><b>Sandığını aç</b></button>' + hat : is(p, p.L[sira], sira, true)) + '<button class="gun-a" ' + dg + "><b>Planın tamamı</b>" + ok + "</button>") +
      '<div class="gun-d" id="gunD"' + (ac ? "" : " hidden") + ">" + kalan + hafta() + (al ? '<p class="gun-n">Yarın yeni bir plan seni bekliyor.</p>' + hat : "") + "</div></section>";
  }

  // Çalışılmış konulardan karışık 10 soru
  function sorular() {
    var st = A.st(), D = [], out = [];
    A.SUBJ.forEach(function (S) {
      var L = S.topics.filter(function (T) { var k = S.key + "." + T.key; return T.qs.length && (st.topics[k] || ((st.study || {})[k] || {}).r); }).map(function (T) { return T.key; });
      if (L.length) D.push({ s: S.key, L: L });
    });
    D = A.shuffle(D).slice(0, 5);
    D.forEach(function (x) { out = out.concat(A.pickFromSubject(x.s, Math.ceil(10 / D.length), x.L)); });
    return out.slice(0, 10).sort(function (a, b) { return (a.d || 2) - (b.d || 2); });
  }

  A.register({}, {
    gunAc: function (d, el) {
      var st = A.st(), k = document.querySelector(".gun"), ac = !st.gunA; st.gunA = ac ? 1 : 0; A.save(); A.sfx.tap(); if (!k) return;
      k.classList.toggle("acik", ac); document.getElementById("gunD").hidden = !ac; k.querySelector('[data-act="gunAc"]').setAttribute("aria-expanded", ac);
    },
    gunSoru: function () {
      if (A.st().wrong.length >= 5) { A.go({ name: "wrong" }); return; }
      if (sorular().length) { A.startQuiz({ mode: "practice", title: "Günün soruları", color: "#5B3FD9", build: sorular }); return; }
      var x = plan().L[0]; if (x && x.y === "konu") A.go({ name: "topic", s: x.s, t: x.t, tab: "test" }); else A.go({ name: "subject", s: "mat" });
    },
    gunSandik: function () {
      var o = bak(); if (o.p.od || !o.n || o.c < o.n) return;
      o.p.od = 1; ver(); A.save(); A.sfx.win(); A.confetti(); A.render(); A.toast("🎁 +" + ODUL + " Puhu tüyü kazandın!");
    }
  });
  window.GUN = { kart: kart, bak: bak, seri: seri, ozet: function () { var o = bak(); return { c: o.c, n: o.n }; } };
})();
