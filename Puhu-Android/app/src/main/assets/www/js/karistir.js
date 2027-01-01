// "Bu mu, O mu?": sık karışan ikililer. Kartta iki kavram yan yana durur, altında kolay yol ve altı kısa "Hangisi?" örneği vardır.
// Kayıt: st.kar = { kart kimliği: en iyi doğru sayısı }; altısını da bilince kart tamamlanır ve ilk seferinde +2 tüy gelir.
(function () {
  "use strict";
  var A = window.AB, h = A.h, L = window.KARISTIR || [], RENK = "#C2255C", ODUL = 2, TUR = 10, T = null;
  function kart(id) { return L.filter(function (x) { return x.id === id; })[0]; }
  function rec() { var st = A.st(); return st.kar = st.kar && typeof st.kar === "object" ? st.kar : {}; }
  function tamam(x) { return rec()[x.id] >= x.q.length; }
  function say() { return L.filter(tamam).length; }
  // "[de]" → iki yanı eşit boşluklu kutu; "[[3/8]]" → kesir
  function yaz(s) { return A.fmt(s).replace(/ ?\[([a-zçğıöşü]+)\] ?/g, '<i class="kr-ek">$1</i>'); }

  function vListe(c) {
    var sk = c.s || "all", D = A.SUBJ.filter(function (S) { return L.some(function (x) { return x.s === S.key; }); });
    var chip = function (k, t, r) { return '<button class="chip big' + (k === sk ? " on" : "") + '" style="--c:' + r + '" aria-pressed="' + (k === sk) + '" data-act="krDers" data-s="' + k + '">' + t + "</button>"; };
    return A.header("Bu mu, O mu?", RENK) + '<main class="wrap"><div class="info">🔀 Birbirine çok karışan ikililer. Kartı aç, farkı gör, sonra altı örnekte dene.</div>' +
      '<button class="wide-btn" style="--c:' + RENK + '" data-act="krTur">⚡ Karışık tur<small>Bütün kartlardan ' + TUR + " örnek</small></button>" +
      '<p class="muted center kr-say">' + say() + " / " + L.length + " kart tamam</p>" +
      '<div class="chips filt">' + chip("all", "🌈 Tümü", "#5B3FD9") + D.map(function (S) { return chip(S.key, S.emoji + " " + h(S.name), S.color); }).join("") + "</div>" +
      '<div class="kr-l">' + L.filter(function (x) { return sk === "all" || x.s === sk; }).map(function (x) {
        var S = A.subj(x.s), ok = tamam(x);
        return '<button class="kr-i" style="--c:' + S.color + '" data-act="krAc" data-id="' + x.id + '"><span class="e">' + x.e + '</span><span class="x"><b>' + x.a[0] + " <s>ile</s> " + x.b[0] + "</b><small>" + h(S.name) + "</small></span><u" + (ok ? ' role="img" aria-label="Tamam"' : ' aria-hidden="true"') + ">" + (ok ? "✅" : "›") + "</u></button>";
      }).join("") + "</div></main>";
  }

  function yan(k, y) { return '<div class="kr-k ' + y + '"><b>' + k[0] + "</b><p>" + k[1] + '</p><small>' + yaz(k[2]) + "</small></div>"; }
  function oku(x) { return x.a[0] + ". " + x.a[1] + " Örnek: " + x.a[2] + ". " + x.b[0] + ". " + x.b[1] + " Örnek: " + x.b[2] + ". Kolay yol: " + x.k; }
  function vKart(c) {
    var x = kart(c.id); if (!x) return vListe(c);
    return A.header("Bu mu, O mu?", RENK) + '<main class="wrap kr"><div class="kr-2">' + yan(x.a, "a") + yan(x.b, "b") + "</div>" +
      '<div class="kr-y"><b>⚡ Kolay yol</b><p>' + yaz(x.k) + '</p><button class="mini ghost" data-act="speakText" data-t="' + h(oku(x)) + '">🔊 Dinle</button></div>' +
      '<button class="wide-btn" style="--c:' + RENK + '" data-act="krDene" data-id="' + x.id + '">Hangisi? Dene<small>' + x.q.length + " kısa örnek" + (rec()[x.id] != null ? " · en iyi " + rec()[x.id] + " / " + x.q.length : "") + "</small></button></main>";
  }

  // ---------- Deneme turu ----------
  function basla(id) {
    var q = [];
    (id ? [kart(id)] : L).forEach(function (x) { x.q.forEach(function (y) { q.push({ x: x, q: y }); }); });
    q = A.shuffle(q);
    // Karışık turda aynı karttan iki örnek gelmez
    if (!id) { var v = {}; q = q.filter(function (y) { return v[y.x.id] ? false : (v[y.x.id] = 1); }).slice(0, TUR); }
    T = { id: id, L: q, i: 0, ok: 0, c: null, tuy: 0 };
  }
  function vTur() {
    if (!T) return vListe({});
    if (T.i >= T.L.length) return son();
    var o = T.L[T.i], x = o.x, q = o.q, c = T.c;
    var dg = function (k, i) { return '<button class="kr-b ' + (i ? "b" : "a") + (c == null ? "" : i === q[1] ? " ok" : c === i ? " bad" : " dim") + '" data-act="krSec" data-i="' + i + '"' + (c == null ? "" : " disabled") + ">" + k[0] + (c == null ? "" : i === q[1] ? " ✓" : c === i ? " ✗" : "") + "</button>"; };
    return A.header("Hangisi?", RENK) + '<main class="wrap kr"><div class="kr-n"><span>' + (T.i + 1) + " / " + T.L.length + "</span><span>✅ " + T.ok + "</span></div>" +
      '<div class="kr-q"><p>' + yaz(q[0]) + "</p></div>" +
      '<div class="kr-2">' + dg(x.a, 0) + dg(x.b, 1) + "</div>" +
      (c == null ? "" : '<div class="kr-f ' + (c === q[1] ? "ok" : "bad") + '" role="status"><b>' + (c === q[1] ? "Doğru!" : "Doğrusu: " + x[q[1] ? "b" : "a"][0]) + "</b>" + (q[2] ? "<p>" + yaz(q[2]) + "</p>" : "") + (c === q[1] ? "" : "<p>⚡ " + yaz(x.k) + "</p>") + "</div>" +
        '<button class="wide-btn" id="krN" style="--c:' + RENK + '" data-act="krIleri">' + (T.i + 1 < T.L.length ? "Sonraki ›" : "Bitir") + "</button>") + "</main>";
  }
  function siradaki() { var i = L.indexOf(kart(T.id)), n; for (n = 1; n < L.length; n++) { var x = L[(i + n) % L.length]; if (!tamam(x)) return x; } return null; }
  function son() {
    var n = T.L.length, hep = T.ok === n, s = T.id && siradaki();
    return A.header("Bu mu, O mu?", RENK) + '<main class="wrap kr"><div class="card center">' + A.owl(96, "bounce") + '<h2 class="kr-s">' + T.ok + " / " + n + " doğru</h2><p>" +
      (hep ? "Harika! Artık karıştırmıyorsun." : T.ok >= n / 2 ? "Çok az kaldı. Bir kez daha dene." : "Önce kolay yolu oku, sonra yeniden dene.") + (T.tuy ? "<br><b>+" + T.tuy + " Puhu tüyü kazandın!</b>" : "") + "</p></div>" +
      (hep ? "" : '<button class="wide-btn" style="--c:' + RENK + '" data-act="krTekrar">Yeniden dene</button>') +
      (hep && s ? '<button class="wide-btn" style="--c:' + RENK + '" data-act="krAc" data-id="' + s.id + '" data-r="1">Sıradaki kart<small>' + s.a[0] + " ile " + s.b[0] + "</small></button>" : "") +
      (hep && !T.id ? '<button class="wide-btn" style="--c:' + RENK + '" data-act="krTekrar">Yeni tur</button>' : "") +
      '<button class="wide-btn ghost" style="--c:' + RENK + '" data-act="krListe">Bütün kartlar</button></main>';
  }
  function bitir() {
    var n = T.L.length, x = T.id && kart(T.id), r = rec();
    if (x) {
      if (T.ok === n && !tamam(x)) { A.st().tuyB = (A.st().tuyB || 0) + ODUL; T.tuy = ODUL; }
      r[x.id] = Math.max(r[x.id] || 0, T.ok); A.save();
    }
    if (T.ok === n) { A.sfx.win(); A.confetti(); }
  }

  A.register({ karistir: vListe, karKart: vKart, karTur: vTur }, {
    karistir: function () { A.go({ name: "karistir" }); },
    krDers: function (d) { A.cur().s = d.s; A.render(); },
    krAc: function (d) { A.go({ name: "karKart", id: d.id }, !!d.r); },
    krDene: function (d) { basla(d.id); A.go({ name: "karTur" }, true); },
    krTur: function () { basla(null); A.go({ name: "karTur" }); },
    krTekrar: function () { basla(T.id); A.render(true); },
    krListe: function () { A.back(); },
    krSec: function (d) {
      if (!T || T.c != null || !T.L[T.i]) return;
      T.c = +d.i; if (T.c === T.L[T.i].q[1]) { T.ok++; A.sfx.ok(); } else A.sfx.bad();
      A.renderSoft(); var b = document.getElementById("krN"); if (b && b.getBoundingClientRect().bottom > innerHeight) b.scrollIntoView({ block: "end" });
    },
    krIleri: function () { if (!T || T.c == null) return; T.c = null; T.i++; if (T.i >= T.L.length) bitir(); A.render(true); }
  });
  window.KAR = { say: say, n: L.length };
})();
