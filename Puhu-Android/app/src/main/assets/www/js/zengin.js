// Zenginleştirilmiş konu anlatımı: data-zengin.js'deki alanları konu ekranında gösterir.
// Sıra: 🎯 hedefler → bölümler (+ şekil, ✅ mini kontrol) → 🏠 günlük hayat → ⚠️ sık hatalar → 💡 biliyor muydun
// → 📝 sınavda nasıl sorulur → 🗂️ özet kartı → 🔗 bağlantılı konular.
(function () {
  "use strict";
  var A = window.AB; if (!A) return;
  var h = A.h, fmt = A.fmt;

  function data(s, t) { return (window.ZENGIN || {})[s + "." + t] || null; }

  // ---------- şekiller ----------
  function pizza() {
    var n = 8, k = 3, r = 46, cx = 55, cy = 55, out = "";
    for (var i = 0; i < n; i++) {
      var a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
      out += '<path d="M' + cx + " " + cy + " L" + (cx + r * Math.cos(a0)).toFixed(1) + " " + (cy + r * Math.sin(a0)).toFixed(1) +
        " A" + r + " " + r + " 0 0 1 " + (cx + r * Math.cos(a1)).toFixed(1) + " " + (cy + r * Math.sin(a1)).toFixed(1) + 'Z" fill="' + (i < k ? "#F3722C" : "#FFE8B6") + '" stroke="#C9531A" stroke-width="2"/>';
    }
    return '<figure class="zg-fig"><svg viewBox="0 0 110 110" width="130" height="130" aria-hidden="true"><circle cx="55" cy="55" r="50" fill="#E9C46A"/>' + out + "</svg>" +
      "<figcaption>Pizza <b>8</b> eş dilime bölündü, <b>3</b> dilimi yendi.<br>Yenen kısım: " + fmt("[[3/8]]") + "<br><small>8 → payda (kaç eş parça) · 3 → pay (kaç parça alındı)</small></figcaption></figure>";
  }
  function serit() {
    var cells = ""; for (var i = 0; i < 4; i++) cells += '<span class="' + (i < 3 ? "on" : "") + '">6</span>';
    return '<figure class="zg-fig col"><div class="zg-strip">' + cells + "</div>" +
      "<figcaption>24'ün " + fmt("[[3/4]]") + "'ü: Şeridi 4 eş parçaya böl → her parça 24 ÷ 4 = <b>6</b>.<br>3 parça al → 3 × 6 = <b>18</b>.</figcaption></figure>";
  }
  function basamak() {
    var cols = ["Yüz binler", "On binler", "Binler", "Yüzler", "Onlar", "Birler"], dig = ["3", "5", "2", "8", "4", "7"];
    return '<figure class="zg-fig col"><table class="zg-tab"><tr><th colspan="3">Binler bölüğü</th><th colspan="3">Birler bölüğü</th></tr><tr>' +
      cols.map(function (c) { return "<td><small>" + c + "</small></td>"; }).join("") + "</tr><tr>" +
      dig.map(function (d, i) { return '<td class="d' + (i === 1 ? " hl" : "") + '">' + d + "</td>"; }).join("") + "</tr></table>" +
      "<figcaption><b>352 847</b> → üç yüz elli iki bin sekiz yüz kırk yedi.<br>5'in sayı değeri <b>5</b>, basamak değeri <b>50 000</b>.</figcaption></figure>";
  }
  function besin() {
    var G = [["🍞", "Karbonhidrat", "Ekmek, pirinç, patates", "Enerji"], ["🧈", "Yağ", "Tereyağı, zeytinyağı, ceviz", "Enerji, ısı"], ["🥚", "Protein", "Et, yumurta, süt, mercimek", "Büyüme, onarım"],
      ["🍊", "Vitamin", "Meyve, sebze", "Hastalıklara direnç"], ["🥛", "Mineral", "Süt, peynir", "Kemik, diş"], ["💧", "Su", "Her gün yeterince", "Vücudun ⅔'ü"]];
    return '<figure class="zg-fig col"><div class="zg-grid">' + G.map(function (g) {
      return "<div><span>" + g[0] + "</span><b>" + g[1] + "</b><small>" + g[2] + "</small><i>" + g[3] + "</i></div>";
    }).join("") + "</div><figcaption>Besin grupları ve görevleri</figcaption></figure>";
  }
  function n5k1() {
    var Q = [["Kim?", "Elif"], ["Ne yaptı?", "Yaralı bir serçe buldu"], ["Nerede?", "Okul bahçesinde"], ["Ne zaman?", "Dün"], ["Nasıl?", "Özenle bir kutuya koyarak"], ["Neden?", "İyileşsin diye"]];
    return '<figure class="zg-fig col"><div class="zg-quote">“Elif dün okul bahçesinde yaralı bir serçe buldu. Serçe iyileşsin diye onu özenle bir kutuya koyup veterinere götürdü.”</div><div class="zg-grid six">' +
      Q.map(function (q) { return "<div><b>" + q[0] + "</b><small>" + q[1] + "</small></div>"; }).join("") + "</div><figcaption>5N1K ile bir cümleyi çözümle</figcaption></figure>";
  }
  function zaman() {
    var T = [["1918", "Mondros Ateşkesi, işgaller başlar"], ["19 Mayıs 1919", "Samsun'a çıkış"], ["23 Nisan 1920", "TBMM açılır"], ["12 Mart 1921", "İstiklal Marşı kabul edilir"],
      ["1921", "İnönü ve Sakarya zaferleri"], ["30 Ağustos 1922", "Büyük Zafer"], ["24 Temmuz 1923", "Lozan Antlaşması"], ["29 Ekim 1923", "Cumhuriyet ilan edilir"]];
    return '<figure class="zg-fig col"><ol class="zg-line">' + T.map(function (x) { return "<li><b>" + x[0] + "</b><span>" + x[1] + "</span></li>"; }).join("") + "</ol><figcaption>Zaman şeridi</figcaption></figure>";
  }
  var FIG = { pizza: pizza, serit: serit, basamak: basamak, besin: besin, "5n1k": n5k1, zaman: zaman };

  // ---------- soru kartı (mini kontrol ve sınav örneği) ----------
  function qCard(cls, title, Q, key, c) {
    var ans = (c.zg || {})[key], done = ans != null;
    return '<div class="zg-q ' + cls + '"><div class="zg-qt">' + title + "</div>" + (Q.p ? '<div class="zg-p">' + fmt(Q.p) + "</div>" : "") +
      "<p><b>" + fmt(Q.q) + "</b></p><div class=\"zg-opts\">" +
      Q.o.map(function (o, j) {
        var st = !done ? "" : j === Q.a ? " ok" : j === ans ? " no" : " dim";
        return '<button class="zg-o' + st + '" data-act="zgAns" data-k="' + key + '" data-j="' + j + '"' + (done ? " disabled" : "") + ">" + "ABCD".charAt(j) + ") " + fmt(o) + "</button>";
      }).join("") + "</div>" +
      (done ? '<div class="zg-fb ' + (ans === Q.a ? "ok" : "no") + '">' + (ans === Q.a ? "✅ Doğru! " : "💡 Doğru cevap: " + "ABCD".charAt(Q.a) + ". ") + fmt(Q.e || "") +
        ' <button class="link" data-act="zgReset" data-k="' + key + '">Tekrar dene</button></div>' : "") + "</div>";
  }

  // Ekranda şıklar karışık sırada gösterilir (doğru cevap hep A olmasın); karışım konu ve soru için sabittir.
  function mix(Q, seed) {
    var idx = Q.o.map(function (_, i) { return i; }), x = 0;
    for (var i = 0; i < seed.length; i++) x = (x * 31 + seed.charCodeAt(i)) % 9973;
    for (var k = idx.length - 1; k > 0; k--) { x = (x * 7 + 13) % 9973; var j = x % (k + 1), t = idx[k]; idx[k] = idx[j]; idx[j] = t; }
    return { p: Q.p, q: Q.q, e: Q.e, o: idx.map(function (i) { return Q.o[i]; }), a: idx.indexOf(Q.a) };
  }

  var QS = {}; // ekrandaki soruların karışık hâli (cevap kontrolü için)

  window.ZG = {
    has: function (s, t) { return !!data(s, t); },
    top: function (s, t) {
      var D = data(s, t); if (!D || !D.goals) return "";
      return '<div class="zg-goals"><b>🎯 Bu konuda neler öğreneceğim?</b><ul>' + D.goals.map(function (g) { return "<li>" + h(g) + "</li>"; }).join("") + "</ul></div>";
    },
    after: function (s, t, i, c) {
      var D = data(s, t); if (!D) return "";
      var out = "", f = D.fig && D.fig[i], q = D.chk && D.chk[i];
      if (f && FIG[f]) out += FIG[f]();
      if (q) { var k = s + "." + t + ".c" + i; QS[k] = mix(q, k); out += qCard("chk", "✅ Mini kontrol", QS[k], k, c); }
      return out;
    },
    end: function (s, t, c) {
      var D = data(s, t); if (!D) return "";
      var out = "";
      if (D.life) out += '<div class="zg-box life"><b>🏠 Günlük hayatta</b><p>' + fmt(D.life) + "</p></div>";
      if (D.oops) out += '<div class="zg-box oops"><b>⚠️ Sık yapılan hatalar</b>' + D.oops.map(function (o) {
        return '<div class="zg-oop"><div class="x">❌ ' + fmt(o[0]) + '</div><div class="v">✅ ' + fmt(o[1]) + "</div></div>";
      }).join("") + "</div>";
      if (D.fact) out += '<div class="zg-box fact"><b>💡 Biliyor muydun?</b><p>' + fmt(D.fact) + "</p></div>";
      if (D.exam) { var k = s + "." + t + ".ex"; QS[k] = mix(D.exam, k); out += qCard("exam", "📝 Sınavda nasıl sorulur?", QS[k], k, c); }
      if (D.sum) out += '<div class="zg-box sum"><b>🗂️ Özet kartı</b><ul>' + D.sum.map(function (x) { return "<li>" + fmt(x) + "</li>"; }).join("") + "</ul><small>📸 Ekran görüntüsü alıp tekrar için saklayabilirsin.</small></div>";
      if (D.links && D.links.length) {
        var L = D.links.map(function (x) { var p = x.split("."), S = A.subj(p[0]), T = S && A.topic(p[0], p[1]); return T ? '<button class="chip" style="--c:' + S.color + '" data-act="zgGo" data-s="' + p[0] + '" data-t="' + p[1] + '">' + T.emoji + " " + h(T.name) + "</button>" : ""; }).join("");
        if (L) out += '<div class="zg-box links"><b>🔗 Bağlantılı konular</b><div class="chips">' + L + "</div></div>";
      }
      return out;
    }
  };

  A.register({}, {
    zgAns: function (d) {
      var c = A.cur(), Q = QS[d.k]; if (!Q) return;
      c.zg = c.zg || {}; if (c.zg[d.k] != null) return;
      var j = +d.j; c.zg[d.k] = j;
      if (j === Q.a) { A.sfx.ok(); } else { A.sfx.bad(); }
      A.render();
    },
    zgReset: function (d) { var c = A.cur(); if (c.zg) delete c.zg[d.k]; A.render(); },
    zgGo: function (d) { A.go({ name: "topic", s: d.s, t: d.t, tab: "ders" }); }
  });
})();
