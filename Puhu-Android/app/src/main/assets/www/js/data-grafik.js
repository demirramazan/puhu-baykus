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
  // Metne çevirmeden önce çizimin yerine aria-label'ını koyar
  function oku(s) { return String(s == null ? "" : s).replace(/<svg class="grafik[^>]*? aria-label="([^"]*)"[^>]*>[\s\S]*?<\/svg>/g, " $1 "); }
  window.GRAFIK = { sutun: sutun, cetele: cetele, tablo: tablo, oku: oku };
})();
