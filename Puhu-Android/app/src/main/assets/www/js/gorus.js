// Görüş bildir: veli gördüğü hatayı ya da fikrini kendi e-posta uygulamasından yazar. Sunucu yoktur, uygulama kendiliğinden bir şey göndermez.
// Metnin sonuna yalnızca uygulamanın ve Android'in sürümü eklenir (MainActivity.sendFeedback); çocuğun adı ve ilerlemesi eklenmez.
(function () {
  "use strict";
  var A = window.AB, h = A.h, ADRES = "demir.uygulamalar@gmail.com";
  var TUR = [["🚩", "Hata bildir", ["Soru ya da cevap yanlış", "Bir düğme çalışmıyor", "Ses ya da yazı sorunu", "Yazım hatası"]],
    ["💡", "Öneri ver", ["Yeni konu", "Daha çok soru", "Yeni oyun", "Başka bir fikir"]]];

  function vGorus(c) {
    var t = TUR[c.o || 0];
    return A.header("Görüş bildir", "#5B3FD9") + '<main class="wrap gorus"><div class="info">👪 Bu bölüm <b>veliler</b> içindir. Yazdığın her not okunur.</div>' +
      '<div class="th-seg iki">' + TUR.map(function (x, i) { return '<button class="' + (i === (c.o || 0) ? "on" : "") + '" aria-pressed="' + (i === (c.o || 0)) + '" data-act="gorTur" data-i="' + i + '">' + x[0] + " " + x[1] + "</button>"; }).join("") + "</div>" +
      '<div class="card"><p class="lbl">' + (c.o ? "Ne istersiniz?" : "Sorun ne?") + '</p><div class="chips">' + t[2].map(function (x, i) { return '<button class="chip big' + (c.k === i ? " on" : "") + '" style="--c:#5B3FD9" aria-pressed="' + (c.k === i) + '" data-act="gorSec" data-i="' + i + '">' + x + "</button>"; }).join("") + "</div>" +
      '<label class="lbl" for="gorY">' + (c.o ? "Fikrinizi anlatın" : "Nerede gördünüz? (isteğe bağlı)") + '</label><textarea id="gorY" class="inp" rows="5" maxlength="800" placeholder="' + (c.o ? "Ne olsa daha iyi olurdu?" : "Örnek: Kesirler testi, 3. soru") + '">' + h(c.y || "") + "</textarea>" +
      '<button class="wide-btn" style="--c:#5B3FD9" data-act="gorGonder">✉️ E-posta ile gönder</button><button class="link" data-act="gorKopya">Metni kopyala</button></div>' +
      '<p class="muted center">E-posta uygulamanız hazır metinle açılır, göndermek size kalır. E-posta adresiniz bize görünür. Çocuğun adını ve okulunu yazmayın.</p></main>';
  }
  function oku() { var e = document.getElementById("gorY"), c = A.cur(); if (e) c.y = e.value; return c; }
  function metin() {
    var c = oku(), t = TUR[c.o || 0], y = (c.y || "").trim();
    if (c.k == null && !y) { A.toast("Bir seçenek seç ya da birkaç kelime yaz"); return null; }
    return { k: "Puhu " + (c.o ? "öneri" : "hata bildirimi"), g: (c.k != null ? t[2][c.k] + "\n" : "") + (y ? "\n" + y + "\n" : "") + "\n---\nUygulama: Puhu" };
  }
  A.register({ gorus: vGorus }, {
    // Veli şifresi varsa önce şifre sorulur; yoksa sayfa doğrudan açılır
    gorus: function () { var ac = function () { A.go({ name: "gorus" }); }; if (A.st().pin) A.requireAdmin(ac, "Görüş bildirme bölümü veliler içindir."); else ac(); },
    gorTur: function (d) { var c = oku(); if ((c.o || 0) === +d.i) return; c.o = +d.i; c.k = null; A.render(); },
    gorSec: function (d) { var c = oku(); c.k = c.k === +d.i ? null : +d.i; A.render(); },
    gorGonder: function () {
      var m = metin(); if (!m) return;
      try { if (window.Android && Android.sendFeedback) { Android.sendFeedback(m.k, m.g); return; } } catch (e) { }
      location.href = "mailto:" + ADRES + "?subject=" + encodeURIComponent(m.k) + "&body=" + encodeURIComponent(m.g);
    },
    gorKopya: function () {
      var m = metin(); if (!m) return;
      var t = document.createElement("textarea"), ok = false; t.value = "Kime: " + ADRES + "\nKonu: " + m.k + "\n\n" + m.g; t.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(t); t.select(); try { ok = document.execCommand("copy"); } catch (e) { } t.remove();
      A.toast(ok ? "Kopyalandı" : "Kopyalanamadı");
    }
  });
})();
