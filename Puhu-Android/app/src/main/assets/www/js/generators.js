// Sınırsız matematik sorusu üreticileri. Her üretici {q, o, e} döndürür; o[0] doğru cevaptır.
window.GEN = (function () {
  function r(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function f(n) { var s = String(n); return s.length >= 4 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : s; }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

  // Doğru cevap + yakın ama farklı 3 çeldirici
  function numOpts(ans, cands) {
    var seen = {}; seen[ans] = 1;
    var out = [f(ans)];
    for (var i = 0; i < cands.length && out.length < 4; i++) {
      var c = cands[i];
      if (c >= 0 && !seen[c]) { seen[c] = 1; out.push(f(c)); }
    }
    var guard = 0;
    while (out.length < 4 && guard++ < 50) {
      var d = ans + pick([-1, 1]) * r(1, Math.max(3, Math.round(ans * 0.1)));
      if (d >= 0 && !seen[d]) { seen[d] = 1; out.push(f(d)); }
    }
    return out;
  }

  var names = ["on binler", "binler", "yüzler", "onlar", "birler"];

  var G = {
    toplama: function () {
      var a = r(1200, 49999), b = r(1000, 29999), s = a + b;
      return { q: f(a) + " + " + f(b) + " = ?", o: numOpts(s, [s + 10, s - 10, s + 100, s - 1000, s + 1000, s - 100]),
        e: "Sayıları alt alta yazıp birler basamağından başlayarak toplarız. 10 veya fazlası çıkarsa eldeyi bir sonraki basamağa ekleriz. Sonuç: " + f(s) + "." };
    },
    cikarma: function () {
      var a = r(10000, 90000), b = r(1000, a - 1000), d = a - b;
      return { q: f(a) + " − " + f(b) + " = ?", o: numOpts(d, [d + 10, d - 10, d + 100, d - 100, d + 1000]),
        e: "Gerekirse onluk bozarak çıkarırız. Sağlama: " + f(d) + " + " + f(b) + " = " + f(a) + " ✔" };
    },
    carpma: function () {
      var a, b;
      if (Math.random() < 0.5) { a = r(102, 999); b = r(2, 9); } else { a = r(12, 99); b = r(11, 45); }
      var p = a * b;
      return { q: f(a) + " × " + f(b) + " = ?", o: numOpts(p, [p + a, p - a, p + 10, p - 10, p + b]),
        e: f(a) + " × " + f(b) + " = " + f(p) + "." + (b > 9 ? " Önce birler basamağıyla, sonra onlar basamağıyla çarpıp sonuçları topladık." : "") };
    },
    bolme: function () {
      var d = r(2, 9), qn = r(11, 199), a = d * qn;
      return { q: f(a) + " ÷ " + d + " = ?", o: numOpts(qn, [qn + 1, qn - 1, qn + 10, qn - 10, qn + 2]),
        e: "Sağlama: " + f(qn) + " × " + d + " = " + f(a) + " ✔" };
    },
    basamak: function () {
      for (var t = 0; t < 30; t++) {
        var n = r(10000, 99999), ds = String(n).split("").map(Number);
        var cand = [];
        for (var i = 0; i < 5; i++) {
          if (ds[i] !== 0 && ds.filter(function (x) { return x === ds[i]; }).length === 1) cand.push(i);
        }
        if (!cand.length) continue;
        var p = pick(cand), dig = ds[p], val = dig * Math.pow(10, 4 - p);
        var others = [0, 1, 2, 3, 4].filter(function (k) { return k !== p; }).map(function (k) { return dig * Math.pow(10, 4 - k); });
        return { q: f(n) + " sayısında <b>" + dig + "</b> rakamının basamak değeri kaçtır?", o: numOpts(val, others),
          e: dig + " rakamı " + names[p] + " basamağındadır. Basamak değeri: " + f(val) + "." };
      }
      return G.toplama();
    },
    yuvarlama: function () {
      var n = r(1001, 9989);
      if (Math.random() < 0.5) {
        var ten = Math.round(n / 10) * 10;
        if (ten === n) n += 3, ten = Math.round(n / 10) * 10;
        var lo = Math.floor(n / 10) * 10, hi = lo + 10;
        return { q: f(n) + " sayısı en yakın onluğa yuvarlanırsa hangi sayı elde edilir?", o: numOpts(ten, [ten === lo ? hi : lo, Math.round(n / 100) * 100 === ten ? ten + 100 : Math.round(n / 100) * 100, ten + 10, ten - 10]),
          e: "Birler basamağı " + (n % 10) + (n % 10 >= 5 ? " (5 veya büyük) → yukarı" : " (5'ten küçük) → aşağı") + " yuvarlanır: " + f(ten) + "." };
      }
      var h = Math.round(n / 100) * 100, l2 = Math.floor(n / 100) * 100, h2 = l2 + 100, tens = Math.floor(n / 10) % 10;
      return { q: f(n) + " sayısı en yakın yüzlüğe yuvarlanırsa hangi sayı elde edilir?", o: numOpts(h, [h === l2 ? h2 : l2, Math.round(n / 10) * 10, h + 1000, h - 200]),
        e: "Onlar basamağı " + tens + (tens >= 5 ? " (5 veya büyük) → yukarı" : " (5'ten küçük) → aşağı") + " yuvarlanır: " + f(h) + "." };
    },
    kesir: function () {
      var b = r(2, 10), a = r(1, b - 1), k = r(2, 12), N = b * k, ans = a * k;
      return { q: N + " sayısının [[" + a + "/" + b + "]] kadarı kaçtır?", o: numOpts(ans, [k, N - ans, ans + k, ans + a, N]),
        e: "Önce paydaya böleriz: " + N + " ÷ " + b + " = " + k + ". Sonra payla çarparız: " + k + " × " + a + " = " + ans + "." };
    },
    zaman: function () {
      var t = r(0, 2);
      if (t === 0) {
        var h = r(2, 9), m = h * 60;
        return { q: h + " saat kaç dakikadır?", o: numOpts(m, [h * 100, m + 60, m - 60, h * 10]), e: "1 saat = 60 dakika. " + h + " × 60 = " + m + " dakika." };
      }
      if (t === 1) {
        var mm = r(2, 9), s = mm * 60;
        return { q: mm + " dakika kaç saniyedir?", o: numOpts(s, [mm * 100, s + 60, s - 60, mm * 6]), e: "1 dakika = 60 saniye. " + mm + " × 60 = " + s + " saniye." };
      }
      var tot = r(65, 299); if (tot % 60 === 0) tot += 15;
      var H = Math.floor(tot / 60), M = tot % 60;
      var opt = function (x, y) { return x + " saat " + y + " dakika"; };
      var o = [opt(H, M)], seen = {}; seen[o[0]] = 1;
      [[H - 1, M], [H, (M + 10) % 60], [H + 1, M], [Math.floor(tot / 100), tot % 100]].forEach(function (p) {
        var s2 = opt(p[0], p[1]);
        if (o.length < 4 && p[0] >= 0 && p[1] < 60 && !seen[s2]) { seen[s2] = 1; o.push(s2); }
      });
      while (o.length < 4) { var x = opt(H + o.length, M); if (!seen[x]) { seen[x] = 1; o.push(x); } }
      return { q: tot + " dakika kaç saat kaç dakikadır?", o: o, e: tot + " dakikada " + H + " tane 60 vardır (" + (H * 60) + " dk), " + M + " dakika artar." };
    }
  };

  function make(kind, s, t) {
    var q = (G[kind] || G.toplama)();
    q.id = "g" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    q.s = s || "mat"; q.t = t || ""; q.gen = 1;
    q.d = window.ZORLUK ? ZORLUK.genLevel(kind) : 2; // üretilen sorunun zorluk seviyesi türüne göre
    return q;
  }
  return { make: make, kinds: Object.keys(G) };
})();
