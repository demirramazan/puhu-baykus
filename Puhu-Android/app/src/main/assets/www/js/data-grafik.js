// Soru ve konu anlatımı için grafik çizimi: sütun grafiği, çetele ve tablo.
// Çizimler düz metin (SVG/HTML) olarak üretilir; soru metninin "p" ya da anlatımın "ex" alanına yazılır.
// Sesli okumada eksen sayıları tek tek okunmasın diye her çizimin aria-label'ı vardır (bkz. oku).
(function () {
  "use strict";
  function T(x, y, s, o) {
    o = o || {};
    return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" font-size="' + (o.f || 11) + '" text-anchor="' + (o.a || "middle") + '" fill="#33334D"' +
      (o.b ? ' font-weight="800"' : "") + (o.r ? ' transform="rotate(-90 ' + x.toFixed(1) + " " + y.toFixed(1) + ')"' : "") + ">" + s + "</text>";
  }
  // v: [["Ad", sayı], …] (sayı null ise sütun yerine "?" çizilir) · adim: eksendeki artış · ad: başlık · y: dikey eksenin adı
  // kucuk: yan yana dört grafik için dar çizim · no: küçük grafiğin numarası
  function sutun(o) {
    var v = o.v, k = !!o.kucuk, W = k ? 150 : 300, H = k ? 112 : 196;
    var L = k ? 22 : 42, R = 6, U = k ? 18 : 28, B = k ? 18 : 24, ph = H - U - B, pw = W - L - R;
    var en = Math.max.apply(null, v.map(function (x) { return x[1] || 0; }).concat([o.enCok || 0]));
    var n = Math.ceil(en / o.adim), ust = n * o.adim, s = "", i;
    function Y(d) { return U + ph - (d / ust) * ph; }
    for (i = 0; i <= n; i++) {
      s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(i * o.adim).toFixed(1) + '" y2="' + Y(i * o.adim).toFixed(1) + '" stroke="' + (i ? "#DCD8EE" : "#33334D") + '" stroke-width="' + (i ? 1 : 1.6) + '"/>' +
        T(L - 5, Y(i * o.adim) + (k ? 3 : 4), i * o.adim, { a: "end", f: k ? 9 : 11 });
    }
    s += '<line x1="' + L + '" x2="' + L + '" y1="' + U + '" y2="' + (U + ph) + '" stroke="#33334D" stroke-width="1.6"/>';
    var ara = pw / v.length, g = Math.min(ara * 0.56, 40);
    v.forEach(function (x, j) {
      var cx = L + ara * (j + 0.5);
      if (x[1] == null) s += T(cx, U + ph - 10, "?", { f: 24, b: 1 });
      else s += '<rect x="' + (cx - g / 2).toFixed(1) + '" y="' + Y(x[1]).toFixed(1) + '" width="' + g.toFixed(1) + '" height="' + (U + ph - Y(x[1])).toFixed(1) + '" fill="#118AB2"/>';
      s += T(cx, H - (k ? 6 : 8), x[0], { f: k ? 9 : 10.4, b: 1 });
    });
    if (o.y) s += T(11, U + ph / 2, o.y, { r: 1, f: 10.5 });
    s += T(k ? W / 2 : (L + W - R) / 2, k ? 11 : 15, o.no ? o.no + ". grafik" : o.ad, { f: k ? 10.5 : 12.5, b: 1 });
    var say = o.no ? o.no + ". grafik" : "Ekrandaki sütun grafiğini incele: " + o.ad + (o.y ? ", " + o.y.toLowerCase() : "");
    return '<svg class="grafik' + (k ? " kucuk" : "") + '" role="img" aria-label="' + say + '. " viewBox="0 0 ' + W + " " + H + '">' + '<rect width="' + W + '" height="' + H + '" rx="8" fill="#fff"/>' + s + "</svg>";
  }
  // Çetele: dört dik çizgi, beşincisi üstünden çapraz
  function cetele(n) {
    var s = "", x = 3, i;
    for (i = 1; i <= n; i++) {
      if (i % 5) { s += '<line x1="' + x + '" x2="' + x + '" y1="3" y2="19"/>'; x += 5; }
      else { s += '<line x1="' + (x - 22) + '" x2="' + (x - 1) + '" y1="16" y2="6"/>'; x += 6; }
    }
    return '<svg class="grafik cetele" role="img" aria-label="çetele çizgileri" viewBox="0 0 ' + x + ' 22" width="' + x * 1.15 + '" height="25"><g stroke="#33334D" stroke-width="1.8" stroke-linecap="round">' + s + "</g></svg>";
  }
  function tablo(bas, satir) {
    return "<table class='dt'><tr>" + bas.map(function (x) { return "<th>" + x + "</th>"; }).join("") + "</tr>" +
      satir.map(function (r) { return "<tr>" + r.map(function (x) { return "<td>" + x + "</td>"; }).join("") + "</tr>"; }).join("") + "</table>";
  }
  // Yer şekilleri kesiti. no: true ise adların yerine 1–4 numaraları yazılır (soru için)
  function yerSekli(no) {
    var ad = no ? ["1", "2", "3", "4"] : ["Dağ", "Plato", "Vadi", "Ova"], f = no ? 15 : 12.5;
    return '<svg class="grafik" role="img" aria-label="' + (no ? "Ekrandaki şekilde yerler soldan sağa numaralanmıştır. 1 çok yüksek ve sivri, 2 yüksekte bir düzlük, 3 içinden akarsu geçen çukurluk, 4 alçakta geniş bir düzlük" : "Ekrandaki şekilde soldan sağa dağ, plato, vadi ve ova çizilmiştir") + '. " viewBox="0 0 320 170">' +
      '<rect width="320" height="170" rx="8" fill="#EAF6FF"/>' +
      '<path d="M0 170V120L52 30L98 92H158L172 140H190L202 118Q214 128 226 130H320V170Z" fill="#C89B6C"/>' +
      '<path d="M0 120L52 30L98 92" fill="none" stroke="#8A5A33" stroke-width="3"/><path d="M39 52L52 30L67 51L58 47L52 54L46 47Z" fill="#fff"/>' +
      '<path d="M98 92H158" stroke="#D9A514" stroke-width="5"/><path d="M172 141H190" stroke="#118AB2" stroke-width="7"/><path d="M220 130H320" stroke="#4C9A2A" stroke-width="5"/>' +
      T(52, 88, ad[0], { f: f, b: 1 }) + T(128, 82, ad[1], { f: f, b: 1 }) + T(182, 108, ad[2], { f: f, b: 1 }) + T(272, 120, ad[3], { f: f, b: 1 }) + "</svg>";
  }
  // Kareli zemin. satir: her satır bir metin; "#" mavi, "o" turuncu, "/" sağ altı dolu yarım, "\" sol altı dolu yarım, "." boş,
  // harf ya da rakam o karenin içine yazılır (rakamlı kare boyalıdır). eksen: kaçıncı sütundan sonra simetri doğrusu çizilsin
  function izgara(o) {
    var r = o.satir, n = r[0].length, k = o.kare || 30, W = 300, x0 = (W - n * k) / 2, y0 = 8, H = r.length * k + 16, s = "";
    r.forEach(function (t, i) {
      t.split("").forEach(function (c, j) {
        var x = x0 + j * k, y = y0 + i * k, dolu = c === "#" || /[0-9]/.test(c);
        if (o.acinim && c === ".") return;
        s += '<rect x="' + x + '" y="' + y + '" width="' + k + '" height="' + k + '" fill="' + (/[0-9]/.test(c) ? "#BFE3F2" : dolu ? "#118AB2" : c === "o" ? "#F4A259" : "#fff") + '" stroke="' + (o.acinim ? "#33334D" : "#B9B4D6") + '" stroke-width="' + (o.acinim ? 1.8 : 1) + '"/>';
        if (c === "/") s += '<path d="M' + x + " " + (y + k) + "H" + (x + k) + "V" + y + 'Z" fill="#118AB2"/>';
        if (c === "\\") s += '<path d="M' + x + " " + y + "V" + (y + k) + "H" + (x + k) + 'Z" fill="#118AB2"/>';
        if (/[A-Z0-9]/.test(c)) s += T(x + k / 2, y + k / 2 + 6, c === "R" ? "🤖" : c, { f: 17, b: 1 });
      });
    });
    if (o.eksen) s += '<line x1="' + (x0 + o.eksen * k) + '" x2="' + (x0 + o.eksen * k) + '" y1="1" y2="' + (H - 1) + '" stroke="#C8321E" stroke-width="3" stroke-dasharray="7 4"/>';
    return '<svg class="grafik" role="img" aria-label="' + (o.oku || "Ekrandaki kareli şekli incele") + '. " viewBox="0 0 ' + W + " " + H + '"><rect width="' + W + '" height="' + H + '" rx="8" fill="#F7F5FF"/>' + s + "</svg>";
  }
  // Nokta grafiği. v: [["Ad", sayı], …] — her nokta bir kişiyi ya da nesneyi gösterir
  function nokta(o) {
    var v = o.v, en = Math.max.apply(null, v.map(function (x) { return x[1]; })), W = 300, ara = 17, H = 30 + en * ara + 44, y = H - 38, w = (W - 30) / v.length, s = T(W / 2, 17, o.ad, { f: 12.5, b: 1 }), i;
    s += '<line x1="12" x2="' + (W - 12) + '" y1="' + y + '" y2="' + y + '" stroke="#33334D" stroke-width="1.8"/>';
    v.forEach(function (x, j) {
      var cx = 15 + w * (j + 0.5);
      for (i = 0; i < x[1]; i++) s += '<circle cx="' + cx.toFixed(1) + '" cy="' + (y - 10 - i * ara) + '" r="6" fill="#118AB2"/>';
      s += T(cx, y + 15, x[0], { f: 12, b: 1 });
    });
    if (o.x) s += T(W / 2, H - 6, o.x, { f: 11 });
    return '<svg class="grafik" role="img" aria-label="Ekrandaki nokta grafiğini incele: ' + o.ad + '. " viewBox="0 0 ' + W + " " + H + '"><rect width="' + W + '" height="' + H + '" rx="8" fill="#fff"/>' + s + "</svg>";
  }
  // Yan yana açılar. a: [{ d: derece, k: kol uzunluğu }, …] · numara 1'den başlar
  function acilar(a) {
    var W = 300, H = 112, w = W / a.length, s = "";
    a.forEach(function (x, j) {
      var rad = x.d * Math.PI / 180, k = Math.min(x.k || 62, (w - 16) / (1 + Math.max(0, -Math.cos(rad)))), ex = k * Math.cos(rad), sol = Math.min(0, ex), cx = w * j + (w - (k - sol)) / 2 - sol, cy = 88;
      s += '<path d="M' + (cx + k).toFixed(1) + " " + cy + "H" + cx.toFixed(1) + "L" + (cx + ex).toFixed(1) + " " + (cy - k * Math.sin(rad)).toFixed(1) + '" fill="none" stroke="#33334D" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
      if (x.d === 90) s += '<path d="M' + (cx + 12).toFixed(1) + " " + cy + "v-12h-12" + '" fill="none" stroke="#C8321E" stroke-width="2"/>';
      else s += '<path d="M' + (cx + 17).toFixed(1) + " " + cy + "A17 17 0 0 0 " + (cx + 17 * Math.cos(rad)).toFixed(1) + " " + (cy - 17 * Math.sin(rad)).toFixed(1) + '" fill="none" stroke="#C8321E" stroke-width="2"/>';
      s += T(w * (j + 0.5), 107, String(j + 1), { f: 13, b: 1 });
    });
    return '<svg class="grafik" role="img" aria-label="Ekrandaki numaralı açıları incele. " viewBox="0 0 ' + W + " " + H + '"><rect width="' + W + '" height="' + H + '" rx="8" fill="#fff"/>' + s + "</svg>";
  }
  // Alt alta kesir şeritleri. v: [[toplam parça, boyalı parça], …]
  function serit(v) {
    var W = 300, L = 14, w = W - 28, H = v.length * 38 + 10, s = "", i;
    v.forEach(function (x, j) {
      for (i = 0; i < x[0]; i++) s += '<rect x="' + (L + (w / x[0]) * i).toFixed(1) + '" y="' + (10 + j * 38) + '" width="' + (w / x[0]).toFixed(1) + '" height="28" fill="' + (i < x[1] ? "#F4A259" : "#fff") + '" stroke="#33334D" stroke-width="1.6"/>';
    });
    return '<svg class="grafik" role="img" aria-label="Ekrandaki kesir şeritlerini incele. ' + v.map(function (x, j) { return (j + 1) + ". şerit " + x[0] + " eş parça, " + x[1] + " tanesi boyalı"; }).join(", ") + '. " viewBox="0 0 ' + W + " " + H + '"><rect width="' + W + '" height="' + H + '" rx="8" fill="#F7F5FF"/>' + s + "</svg>";
  }
  // Metne çevirmeden önce çizimin yerine aria-label'ını koyar
  function oku(s) { return String(s == null ? "" : s).replace(/<svg class="grafik[^>]*? aria-label="([^"]*)"[^>]*>[\s\S]*?<\/svg>/g, " $1 ").replace(/<table class="kz">[\s\S]*?<\/table>|<div class="kz-p">(<div>(?:<i>[^<]*<\/i>)*<\/div>)*<\/div>/g, " Şekle bakalım. "); }
  window.GRAFIK = { sutun: sutun, cetele: cetele, tablo: tablo, yerSekli: yerSekli, izgara: izgara, nokta: nokta, acilar: acilar, serit: serit, oku: oku };
})();
