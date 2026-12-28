// Baykuşum: çocuğun kendi baykuşunu tasarladığı ekran ve Puhu tüyü.
// Tüy: her yıldız 1 tüy + bonuslar (konu okuma) − harcananlar. Gerçek parayla hiçbir şey satılmaz.
// Parçaların bir kısmı tüyle alınır, bir kısmı yıldız seviyesi yükseldikçe kendiliğinden açılır.
// Kayıt: st.av = { c, g, sh, gz, bo, el, ap, ad }, st.own = { parçaId: tarih }, st.tuyB (bonus), st.tuyS (harcanan)
(function () {
  "use strict";
  var A = window.AB; if (!A) return;
  var h = A.h, COLOR = "#7B2CBF";
  // Tüy simgesi: tüy emojisi eski telefonlarda görünmediği için küçük bir SVG
  var F = '<svg class="tuyi" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 2.5C13 3 7.5 7.5 7 15l-3.8 5.6 1.3.9L8.3 16c7.2-.6 11.6-6 12.2-13.5z" fill="#8E5CF7"/><path d="M8.3 16 16.5 7.2" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/><path d="M10.5 12.2h4.2M12.4 9.6h3.4" stroke="#fff" stroke-width="1.1" stroke-linecap="round" opacity=".8"/></svg>';

  // ---------- renk paletleri ----------
  var COLORS = {
    kahve: { b: "#8D5B3A", d: "#6E4528", k: "#F1D2AE" },
    mor: { b: "#7B61F0", d: "#5B3FD9", k: "#E4DCFF" },
    mavi: { b: "#3A86FF", d: "#2563C9", k: "#D6E6FF" },
    yesil: { b: "#2BA84A", d: "#1E7A35", k: "#D4F5DC" },
    pembe: { b: "#F15BB5", d: "#C9348E", k: "#FFE0F2" },
    turuncu: { b: "#F3722C", d: "#C9531A", k: "#FFE3D1" },
    kar: { b: "#DDE3EA", d: "#AEB8C4", k: "#FFFFFF" },
    gece: { b: "#2B2D42", d: "#1B1C2C", k: "#8D99AE" },
    altin: { b: "#E0A800", d: "#B88600", k: "#FFF1BF" }
  };

  // ---------- çizim parçaları (viewBox 0 0 120 130) ----------
  var BG = {
    gok: '<rect width="120" height="130" fill="#CDEBFF"/><ellipse cx="25" cy="22" rx="14" ry="6" fill="#fff"/><ellipse cx="95" cy="34" rx="12" ry="5" fill="#fff"/><rect y="116" width="120" height="14" fill="#9AD37E"/>',
    orman: '<rect width="120" height="130" fill="#DFF5D8"/><path d="M8 116 L20 70 L32 116Z M92 116 L106 62 L120 116Z" fill="#3E9B57"/><path d="M0 116 L12 84 L24 116Z" fill="#2E7D44"/><rect y="114" width="120" height="16" fill="#7CC36B"/>',
    deniz: '<rect width="120" height="130" fill="#BDE9F7"/><circle cx="98" cy="20" r="10" fill="#FFD166"/><path d="M0 108 Q15 100 30 108 T60 108 T90 108 T120 108 V130 H0Z" fill="#3FA7D6"/><path d="M0 118 Q15 112 30 118 T60 118 T90 118 T120 118 V130 H0Z" fill="#1D7FB0"/>',
    gece: '<rect width="120" height="130" fill="#1E2A4A"/><circle cx="96" cy="22" r="10" fill="#FFF3B0"/><circle cx="101" cy="19" r="9" fill="#1E2A4A"/><circle cx="18" cy="18" r="1.6" fill="#fff"/><circle cx="40" cy="10" r="1.2" fill="#fff"/><circle cx="70" cy="16" r="1.4" fill="#fff"/><circle cx="12" cy="50" r="1.2" fill="#fff"/><circle cx="110" cy="52" r="1.4" fill="#fff"/><rect y="118" width="120" height="12" fill="#2F3E63"/>',
    uzay: '<rect width="120" height="130" fill="#2A1B5C"/><circle cx="20" cy="26" r="11" fill="#F15BB5"/><ellipse cx="20" cy="26" rx="18" ry="4" fill="none" stroke="#FFD166" stroke-width="2"/><circle cx="100" cy="16" r="1.6" fill="#fff"/><circle cx="84" cy="40" r="1.2" fill="#fff"/><circle cx="108" cy="70" r="1.4" fill="#fff"/><circle cx="10" cy="80" r="1.2" fill="#fff"/><path d="M96 96 l4 -10 l4 10 l-4 -3z" fill="#FFD166"/>',
    kutuphane: '<rect width="120" height="130" fill="#F6E7D3"/><rect x="0" y="20" width="120" height="4" fill="#A0703F"/><rect x="0" y="56" width="120" height="4" fill="#A0703F"/><g fill-opacity=".9"><rect x="4" y="4" width="7" height="16" fill="#EF476F"/><rect x="12" y="7" width="6" height="13" fill="#118AB2"/><rect x="19" y="5" width="8" height="15" fill="#06D6A0"/><rect x="92" y="6" width="7" height="14" fill="#FFD166"/><rect x="100" y="4" width="6" height="16" fill="#7B61F0"/><rect x="107" y="8" width="8" height="12" fill="#EF476F"/><rect x="4" y="41" width="8" height="15" fill="#FFD166"/><rect x="13" y="44" width="6" height="12" fill="#7B61F0"/><rect x="100" y="42" width="7" height="14" fill="#118AB2"/><rect x="108" y="40" width="8" height="16" fill="#06D6A0"/></g><rect y="118" width="120" height="12" fill="#C9A27A"/>',
    gokkusagi: '<rect width="120" height="130" fill="#F3EEFF"/><g fill="none" stroke-width="7"><path d="M-6 120 A66 66 0 0 1 126 120" stroke="#EF476F"/><path d="M1 120 A59 59 0 0 1 119 120" stroke="#F3722C"/><path d="M8 120 A52 52 0 0 1 112 120" stroke="#FFD166"/><path d="M15 120 A45 45 0 0 1 105 120" stroke="#06D6A0"/><path d="M22 120 A38 38 0 0 1 98 120" stroke="#118AB2"/><path d="M29 120 A31 31 0 0 1 91 120" stroke="#7B61F0"/></g>'
  };

  function eyes(kind) {
    var w = '<circle cx="46" cy="62" r="13" fill="#fff"/><circle cx="74" cy="62" r="13" fill="#fff"/>';
    if (kind === "mutlu") return w + '<path d="M38 64 Q46 54 54 64 M66 64 Q74 54 82 64" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
    if (kind === "kirp") return w + '<circle cx="47" cy="63" r="6" fill="#222"/><circle cx="49" cy="60.5" r="2" fill="#fff"/><path d="M66 63 Q74 56 82 63" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
    if (kind === "yildiz") return w + star(46, 62, 7, "#FFB703") + star(74, 62, 7, "#FFB703");
    if (kind === "kalp") return w + heart(46, 63, 6, "#EF476F") + heart(74, 63, 6, "#EF476F");
    if (kind === "uykulu") return w + '<path d="M34 58 H58 V62 Q46 70 34 62Z M62 58 H86 V62 Q74 70 62 62Z" fill="currentColor"/><circle cx="46" cy="64" r="4" fill="#222"/><circle cx="74" cy="64" r="4" fill="#222"/>';
    return w + '<circle cx="47" cy="63" r="6" fill="#222"/><circle cx="73" cy="63" r="6" fill="#222"/><circle cx="49" cy="60.5" r="2" fill="#fff"/><circle cx="75" cy="60.5" r="2" fill="#fff"/>';
  }
  function star(x, y, r, c) {
    var p = []; for (var i = 0; i < 10; i++) { var a = Math.PI / 5 * i - Math.PI / 2, rr = i % 2 ? r * 0.45 : r; p.push((x + rr * Math.cos(a)).toFixed(1) + "," + (y + rr * Math.sin(a)).toFixed(1)); }
    return '<polygon points="' + p.join(" ") + '" fill="' + c + '"/>';
  }
  function heart(x, y, s, c) { return '<path d="M' + x + " " + (y + s) + " C" + (x - s * 1.6) + " " + (y - s * 0.2) + " " + (x - s * 0.7) + " " + (y - s * 1.3) + " " + x + " " + (y - s * 0.4) + " C" + (x + s * 0.7) + " " + (y - s * 1.3) + " " + (x + s * 1.6) + " " + (y - s * 0.2) + " " + x + " " + (y + s) + 'Z" fill="' + c + '"/>'; }

  var HATS = {
    bere: '<path d="M36 40 Q60 8 84 40Z" fill="#EF476F"/><rect x="34" y="37" width="52" height="8" rx="4" fill="#C9184A"/><circle cx="60" cy="16" r="6" fill="#fff"/>',
    kasif: '<ellipse cx="60" cy="40" rx="36" ry="7" fill="#C9A27A"/><path d="M40 40 Q42 18 60 18 Q78 18 80 40Z" fill="#DDB892"/><rect x="40" y="33" width="40" height="5" fill="#7F5539"/>',
    kep: '<path d="M60 12 L92 24 L60 36 L28 24Z" fill="#2B2D42"/><rect x="42" y="27" width="36" height="10" rx="3" fill="#2B2D42"/><path d="M88 25 L90 42" stroke="#FFB703" stroke-width="2"/><circle cx="90" cy="43" r="3.5" fill="#FFB703"/>',
    sihirbaz: '<path d="M38 42 L60 0 L82 42Z" fill="#3A0CA3"/><ellipse cx="60" cy="42" rx="28" ry="5" fill="#4361EE"/>' + '<polygon points="60,12 62,17 67,17 63,20 65,25 60,22 55,25 57,20 53,17 58,17" fill="#FFD166"/><circle cx="52" cy="32" r="2" fill="#FFD166"/><circle cx="68" cy="30" r="1.6" fill="#FFD166"/>',
    parti: '<path d="M46 40 L60 6 L74 40Z" fill="#06D6A0"/><path d="M50 30 L70 30 M53 22 L67 22 M56 14 L64 14" stroke="#FFD166" stroke-width="3"/><circle cx="60" cy="6" r="4" fill="#EF476F"/>',
    hasir: '<ellipse cx="60" cy="38" rx="40" ry="8" fill="#E9C46A"/><path d="M42 38 Q44 18 60 18 Q76 18 78 38Z" fill="#F4D58D"/><rect x="42" y="31" width="36" height="5" fill="#E76F51"/>',
    kulaklik: '<path d="M26 66 Q26 14 60 14 Q94 14 94 66" fill="none" stroke="#2B2D42" stroke-width="6"/><rect x="18" y="56" width="14" height="22" rx="6" fill="#EF476F"/><rect x="88" y="56" width="14" height="22" rx="6" fill="#EF476F"/>',
    tac: '<path d="M38 40 L38 18 L49 28 L60 12 L71 28 L82 18 L82 40Z" fill="#FFD166" stroke="#E0A800" stroke-width="2"/><circle cx="60" cy="31" r="3.5" fill="#EF476F"/><circle cx="46" cy="34" r="2.5" fill="#118AB2"/><circle cx="74" cy="34" r="2.5" fill="#06D6A0"/>'
  };
  var GLASSES = {
    yuvarlak: '<g fill="none" stroke="#2B2D42" stroke-width="3"><circle cx="46" cy="62" r="15"/><circle cx="74" cy="62" r="15"/><path d="M57 58 Q60 55 63 58"/></g>',
    gunes: '<g><ellipse cx="46" cy="62" rx="15" ry="12" fill="#1B1C2C"/><ellipse cx="74" cy="62" rx="15" ry="12" fill="#1B1C2C"/><path d="M58 58 H62" stroke="#1B1C2C" stroke-width="4"/><path d="M38 57 L44 55" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".6"/></g>',
    kalp: '<g opacity=".92">' + heart(46, 64, 13, "#F15BB5") + heart(74, 64, 13, "#F15BB5") + '</g><path d="M58 58 H62" stroke="#C9348E" stroke-width="3"/>',
    lab: '<rect x="28" y="50" width="64" height="24" rx="11" fill="#90E0EF" fill-opacity=".55" stroke="#0077B6" stroke-width="3"/><path d="M28 62 H18 M92 62 H102" stroke="#0077B6" stroke-width="4"/>'
  };
  var NECK = {
    atki: '<path d="M32 88 Q60 98 88 88 L88 96 Q60 106 32 96Z" fill="#E63946"/><rect x="72" y="94" width="10" height="20" rx="3" fill="#E63946"/><path d="M72 108 H82" stroke="#fff" stroke-width="2"/>',
    cizgili: '<path d="M32 88 Q60 98 88 88 L88 96 Q60 106 32 96Z" fill="#118AB2"/><path d="M44 92 L46 99 M58 94 L59 101 M72 93 L71 100" stroke="#FFD166" stroke-width="3"/><rect x="72" y="94" width="10" height="20" rx="3" fill="#118AB2"/><path d="M72 104 H82 M72 110 H82" stroke="#FFD166" stroke-width="2"/>',
    papyon: '<path d="M60 88 L46 80 L46 96Z M60 88 L74 80 L74 96Z" fill="#EF476F"/><circle cx="60" cy="88" r="4" fill="#C9184A"/>',
    madalya: '<path d="M52 84 L60 100 L68 84" fill="none" stroke="#118AB2" stroke-width="5"/><circle cx="60" cy="104" r="8" fill="#FFD166" stroke="#E0A800" stroke-width="2"/>' + star(60, 104, 4.5, "#E0A800")
  };
  var HELD = {
    buyutec: '<circle cx="100" cy="92" r="9" fill="#CDEBFF" fill-opacity=".7" stroke="#6C757D" stroke-width="3"/><path d="M93 99 L86 108" stroke="#7F5539" stroke-width="4" stroke-linecap="round"/>',
    kitap: '<path d="M86 96 L100 92 L114 96 L114 114 L100 110 L86 114Z" fill="#118AB2"/><path d="M100 92 V110" stroke="#fff" stroke-width="1.5"/>',
    kalem: '<path d="M90 114 L108 84" stroke="#FFD166" stroke-width="6" stroke-linecap="round"/><path d="M90 114 L88 119 L93 116Z" fill="#2B2D42"/><path d="M106 87 L109 82" stroke="#EF476F" stroke-width="6" stroke-linecap="round"/>',
    kure: '<circle cx="102" cy="96" r="11" fill="#3FA7D6"/><path d="M96 90 q5 3 3 7 q-3 3 2 6 M105 88 q-2 4 3 6" stroke="#2BA84A" stroke-width="3" fill="none"/><path d="M102 107 V114 M95 114 H109" stroke="#7F5539" stroke-width="3"/>',
    kupa: '<path d="M93 86 H111 V94 Q111 104 102 104 Q93 104 93 94Z" fill="#FFD166" stroke="#E0A800" stroke-width="2"/><path d="M93 89 Q86 89 89 96 M111 89 Q118 89 115 96" stroke="#E0A800" stroke-width="2" fill="none"/><rect x="99" y="104" width="6" height="6" fill="#E0A800"/><rect x="94" y="110" width="16" height="4" rx="1" fill="#B88600"/>',
    roket: '<path d="M102 82 Q110 92 106 108 H98 Q94 92 102 82Z" fill="#F1F3F5" stroke="#ADB5BD"/><circle cx="102" cy="94" r="3" fill="#118AB2"/><path d="M98 108 L94 114 L100 110Z M106 108 L110 114 L104 110Z" fill="#EF476F"/><path d="M100 110 L102 118 L104 110Z" fill="#FFB703"/>'
  };

  // ---------- parça kataloğu ----------
  // cat: c renk · g göz · sh şapka · gz gözlük · bo boyun · el elinde · ap arka plan
  // fiyat: p (tüy) · seviye ile açılan: lv (BADGES sırası) · ücretsiz: p = 0
  var CATS = [
    { k: "c", n: "Renk", e: "🎨", opt: false }, { k: "g", n: "Gözler", e: "👀", opt: false },
    { k: "sh", n: "Şapka", e: "🎩", opt: true }, { k: "gz", n: "Gözlük", e: "👓", opt: true },
    { k: "bo", n: "Boyun", e: "🧣", opt: true }, { k: "el", n: "Elinde", e: "📚", opt: true },
    { k: "ap", n: "Arka plan", e: "🖼️", opt: false }
  ];
  var ITEMS = [
    { id: "c_kahve", cat: "c", v: "kahve", n: "Puhu kahvesi", p: 0 },
    { id: "c_mor", cat: "c", v: "mor", n: "Mor", p: 0 },
    { id: "c_mavi", cat: "c", v: "mavi", n: "Mavi", p: 0 },
    { id: "c_yesil", cat: "c", v: "yesil", n: "Yeşil", p: 20 },
    { id: "c_pembe", cat: "c", v: "pembe", n: "Pembe", p: 20 },
    { id: "c_turuncu", cat: "c", v: "turuncu", n: "Turuncu", p: 30 },
    { id: "c_kar", cat: "c", v: "kar", n: "Kar baykuşu", p: 40 },
    { id: "c_gece", cat: "c", v: "gece", n: "Gece", p: 50 },
    { id: "c_altin", cat: "c", v: "altin", n: "Altın", lv: 9 },

    { id: "g_normal", cat: "g", v: "normal", n: "Kocaman", e: "👀", p: 0 },
    { id: "g_mutlu", cat: "g", v: "mutlu", n: "Mutlu", e: "😊", p: 15 },
    { id: "g_kirp", cat: "g", v: "kirp", n: "Göz kırpan", e: "😉", p: 25 },
    { id: "g_uykulu", cat: "g", v: "uykulu", n: "Uykucu", e: "😴", p: 25 },
    { id: "g_kalp", cat: "g", v: "kalp", n: "Kalp göz", e: "😍", p: 35 },
    { id: "g_yildiz", cat: "g", v: "yildiz", n: "Yıldız göz", e: "🤩", p: 40 },

    { id: "sh_bere", cat: "sh", v: "bere", n: "Ponponlu bere", e: "❄️", p: 30 },
    { id: "sh_parti", cat: "sh", v: "parti", n: "Parti şapkası", e: "🎉", p: 25 },
    { id: "sh_hasir", cat: "sh", v: "hasir", n: "Hasır şapka", e: "👒", p: 40 },
    { id: "sh_kulaklik", cat: "sh", v: "kulaklik", n: "Kulaklık", e: "🎧", p: 45 },
    { id: "sh_kasif", cat: "sh", v: "kasif", n: "Kâşif şapkası", e: "🧭", lv: 3 },
    { id: "sh_sihirbaz", cat: "sh", v: "sihirbaz", n: "Sihirbaz şapkası", e: "🔮", lv: 6 },
    { id: "sh_kep", cat: "sh", v: "kep", n: "Mezuniyet kepi", e: "🎓", lv: 8 },
    { id: "sh_tac", cat: "sh", v: "tac", n: "Taç", e: "👑", lv: 10 },

    { id: "gz_gunes", cat: "gz", v: "gunes", n: "Güneş gözlüğü", e: "😎", p: 30 },
    { id: "gz_kalp", cat: "gz", v: "kalp", n: "Kalp gözlük", e: "💗", p: 35 },
    { id: "gz_yuvarlak", cat: "gz", v: "yuvarlak", n: "Kitap kurdu gözlüğü", e: "👓", lv: 2 },
    { id: "gz_lab", cat: "gz", v: "lab", n: "Laboratuvar gözlüğü", e: "🔬", lv: 7 },

    { id: "bo_atki", cat: "bo", v: "atki", n: "Kırmızı atkı", e: "🧣", p: 20 },
    { id: "bo_cizgili", cat: "bo", v: "cizgili", n: "Çizgili atkı", e: "🧣", p: 30 },
    { id: "bo_papyon", cat: "bo", v: "papyon", n: "Papyon", e: "🎀", lv: 4 },
    { id: "bo_madalya", cat: "bo", v: "madalya", n: "Madalya", e: "🏅", p: 60 },

    { id: "el_kitap", cat: "el", v: "kitap", n: "Kitap", e: "📘", p: 15 },
    { id: "el_kalem", cat: "el", v: "kalem", n: "Kalem", e: "✏️", p: 15 },
    { id: "el_kure", cat: "el", v: "kure", n: "Dünya küresi", e: "🌍", p: 40 },
    { id: "el_buyutec", cat: "el", v: "buyutec", n: "Büyüteç", e: "🔍", lv: 1 },
    { id: "el_roket", cat: "el", v: "roket", n: "Roket", e: "🚀", lv: 5 },
    { id: "el_kupa", cat: "el", v: "kupa", n: "Şampiyon kupası", e: "🏆", lv: 11 },

    { id: "ap_gok", cat: "ap", v: "gok", n: "Gökyüzü", e: "☁️", p: 0 },
    { id: "ap_orman", cat: "ap", v: "orman", n: "Orman", e: "🌲", p: 25 },
    { id: "ap_deniz", cat: "ap", v: "deniz", n: "Deniz", e: "🌊", p: 25 },
    { id: "ap_gece", cat: "ap", v: "gece", n: "Yıldızlı gece", e: "🌙", p: 40 },
    { id: "ap_kutuphane", cat: "ap", v: "kutuphane", n: "Kütüphane", e: "📚", p: 50 },
    { id: "ap_uzay", cat: "ap", v: "uzay", n: "Uzay", e: "🌌", lv: 5 },
    { id: "ap_gokkusagi", cat: "ap", v: "gokkusagi", n: "Gökkuşağı", e: "🌈", lv: 11 }
  ];
  var BYID = {}; ITEMS.forEach(function (x) { BYID[x.id] = x; });

  // ---------- durum ----------
  function st() { return A.st(); }
  function av() { var s = st(); return s.av || { c: "kahve", g: "normal", ap: "gok" }; }
  function tuy() { var s = st(); return Math.max(0, (s.stars || 0) + (s.tuyB || 0) - (s.tuyS || 0)); }
  function lvlIndex() { var s = st(), i = 0; A.BADGES.forEach(function (b, j) { if ((s.stars || 0) >= b.min) i = j; }); return i; }
  function owned(it) { if (!it) return false; if (it.p === 0) return true; if (it.lv != null) return lvlIndex() >= it.lv; return !!(st().own || {})[it.id]; }
  function ownCount() { return ITEMS.filter(function (x) { return x.p !== 0 && owned(x); }).length; }

  // ---------- baykuş çizimi ----------
  function svg(size, a, cls) {
    a = a || av();
    var C = COLORS[a.c] || COLORS.kahve;
    return '<svg class="myowl ' + (cls || "") + '" width="' + size + '" height="' + Math.round(size * 130 / 120) + '" viewBox="0 0 120 130" aria-hidden="true" style="color:' + C.b + '">' +
      '<defs><clipPath id="avc' + size + '"><rect width="120" height="130" rx="18"/></clipPath></defs><g clip-path="url(#avc' + size + ')">' +
      (BG[a.ap] || BG.gok) +
      '<ellipse cx="60" cy="120" rx="30" ry="4" fill="#000" opacity=".12"/>' +
      '<path d="M30 46 L26 22 L46 38Z M90 46 L94 22 L74 38Z" fill="' + C.d + '"/>' +
      '<ellipse cx="60" cy="78" rx="36" ry="40" fill="' + C.b + '"/>' +
      '<ellipse cx="25" cy="84" rx="9" ry="22" fill="' + C.d + '" transform="rotate(12 25 84)"/><ellipse cx="95" cy="84" rx="9" ry="22" fill="' + C.d + '" transform="rotate(-12 95 84)"/>' +
      '<ellipse cx="60" cy="90" rx="24" ry="25" fill="' + C.k + '"/>' +
      '<path d="M52 86 l3 4 l3 -4 M62 86 l3 4 l3 -4 M57 96 l3 4 l3 -4" stroke="' + C.d + '" stroke-width="1.6" fill="none" opacity=".55"/>' +
      eyes(a.g) +
      '<path d="M55 72 L65 72 L60 81Z" fill="#FFB703"/>' +
      '<ellipse cx="51" cy="117" rx="6" ry="3" fill="#FFB703"/><ellipse cx="69" cy="117" rx="6" ry="3" fill="#FFB703"/>' +
      (NECK[a.bo] || "") + (GLASSES[a.gz] || "") + (HATS[a.sh] || "") + (HELD[a.el] || "") +
      "</g></svg>";
  }

  // ---------- ekran ----------
  function vAvatar(c) {
    var s = st(), a = av(), cat = c.cat || "c", tr = c.tr ? BYID[c.tr] : null, pv = {}, k;
    for (k in a) pv[k] = a[k];
    if (tr) pv[tr.cat] = tr.v;
    var T = tuy(), first = !s.av;
    var chips = '<div class="chips filt av-cats">' + CATS.map(function (x) {
      return '<button class="chip' + (x.k === cat ? " on" : "") + '" style="--c:' + COLOR + '" data-act="avCat" data-k="' + x.k + '">' + x.e + " " + x.n + "</button>";
    }).join("") + "</div>";
    var cDef = CATS.filter(function (x) { return x.k === cat; })[0];
    var list = ITEMS.filter(function (x) { return x.cat === cat; });
    var grid = '<div class="av-grid">' +
      (cDef.opt ? '<button class="av-it' + (!a[cat] ? " on" : "") + '" data-act="avPick" data-id="">' + '<span class="e">🚫</span><b>Hiçbiri</b><small>' + (!a[cat] ? "Takılı ✓" : "Çıkar") + "</small></button>" : "") +
      list.map(function (it) {
        var own = owned(it), on = a[cat] === it.v, lab;
        if (on) lab = "Takılı ✓";
        else if (own) lab = "Senin · tak";
        else if (it.lv != null) lab = "🔒 " + A.BADGES[it.lv].e + " " + A.BADGES[it.lv].name;
        else lab = F + " " + it.p;
        return '<button class="av-it' + (on ? " on" : "") + (own ? "" : " lock") + (tr && tr.id === it.id ? " try" : "") + '" data-act="avPick" data-id="' + it.id + '">' +
          '<span class="e">' + (it.cat === "c" ? '<i class="sw" style="background:' + COLORS[it.v].b + ";border-color:" + COLORS[it.v].d + '"></i>' : it.e) + "</span><b>" + h(it.n) + "</b><small>" + lab + "</small></button>";
      }).join("") + "</div>";
    var bar = "";
    if (tr) {
      if (tr.lv != null) bar = '<div class="av-buy"><span>🔒 <b>' + h(tr.n) + "</b> " + A.BADGES[tr.lv].e + " " + h(A.BADGES[tr.lv].name) + " seviyesinde (" + A.BADGES[tr.lv].min + " ⭐) kendiliğinden açılır.</span>" +
        '<button class="wide-btn ghost" data-act="avTry" data-id="">Tamam</button></div>';
      else if (T >= tr.p) bar = '<div class="av-buy"><span>Denemeye taktın! <b>' + h(tr.n) + "</b> · " + F + " " + tr.p + "</span>" +
        '<button class="wide-btn" style="--c:' + COLOR + '" data-act="avBuy" data-id="' + tr.id + '">Al ve tak</button><button class="wide-btn ghost" data-act="avTry" data-id="">Vazgeç</button></div>';
      else bar = '<div class="av-buy"><span><b>' + h(tr.n) + "</b> için " + (tr.p - T) + " tüy daha lazım. Soru çözdükçe tüy kazanırsın! 💪</span>" +
        '<button class="wide-btn ghost" data-act="avTry" data-id="">Tamam</button></div>';
    }
    return A.header("🦉 Baykuşum", COLOR, '<span class="pill">' + F + " " + T + "</span>") +
      '<main class="wrap av-wrap">' +
      '<div class="av-stage">' + svg(190, pv, tr ? "trying" : "pop") +
      '<div class="av-side"><label class="av-name"><small>Baykuşunun adı</small><input id="avname" maxlength="14" placeholder="Örn. Pıtır" value="' + h(a.ad || "") + '"></label>' +
      '<div class="av-tuy"><b>' + F + " " + T + "</b><small>Puhu tüyü</small></div>" +
      '<div class="av-cnt">🎁 ' + ownCount() + " / " + ITEMS.filter(function (x) { return x.p !== 0; }).length + " parça</div></div></div>" +
      (first ? '<div class="info">🎨 Kendi baykuşunu tasarla! İlk renkler ücretsiz. Diğer parçaları <b>Puhu tüyüyle</b> alırsın ya da seviye atladıkça açılır.</div>' : "") +
      bar + chips + grid +
      '<div class="info">' + F + " <b>Tüy nasıl kazanılır?</b><br>⭐ Her yıldız = 1 tüy (soru çöz, test bitir, oyun oyna)<br>📖 Bir konu anlatımını ilk kez okuyunca +3 tüy<br>🔓 Seviye atladıkça yeni parçalar kendiliğinden açılır</div>" +
      "</main>";
  }

  function wear(cat, v) { var s = st(), a = av(); a[cat] = v; s.av = a; A.save(); }

  A.register({ avatar: vAvatar }, {
    avatar: function () { A.go({ name: "avatar", cat: "c" }); },
    avCat: function (d) { var c = A.cur(); c.cat = d.k; c.tr = null; A.render(); },
    avTry: function () { A.cur().tr = null; A.render(); },
    avPick: function (d) {
      var c = A.cur(), cat = c.cat || "c";
      if (!d.id) { wear(cat, null); c.tr = null; A.render(); return; }
      var it = BYID[d.id]; if (!it) return;
      if (owned(it)) { wear(it.cat, it.v); c.tr = null; A.sfx && A.sfx.tap && A.sfx.tap(); A.render(); return; }
      c.tr = c.tr === it.id ? null : it.id; A.render();
    },
    avBuy: function (d) {
      var it = BYID[d.id], s = st(); if (!it || owned(it) || it.lv != null) return;
      if (tuy() < it.p) { A.toast("Biraz daha tüy topla! 💪"); return; }
      s.tuyS = (s.tuyS || 0) + it.p; s.own = s.own || {}; s.own[it.id] = Date.now();
      wear(it.cat, it.v); A.cur().tr = null; A.save();
      A.confetti(); A.toast("🎉 " + it.e + " " + it.n + " artık senin!"); A.checkAch(); A.render();
    }
  });
  // Baykuş adı: yazarken kaydedilir (ekran yenilenmez, klavye kapanmaz)
  document.addEventListener("input", function (ev) {
    if (!ev.target || ev.target.id !== "avname") return;
    var s = st(), a = av(); a.ad = ev.target.value.slice(0, 14); s.av = a; A.save();
  });

  window.AV = {
    svg: svg, tuy: tuy, ic: F, ownCount: ownCount, has: function () { return !!st().av; },
    palette: function () { var a = av(); return COLORS[a.c] || COLORS.kahve; },
    // Seviye atlayınca açılan parçalar (rozet bildirimi için)
    gifts: function (lv) { return ITEMS.filter(function (x) { return x.lv === lv; }); }
  };
})();
