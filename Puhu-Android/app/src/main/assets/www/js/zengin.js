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
  var KAT_SEL = "kabuk";
  var KAT_INFO = {
    kabuk: {
      n: "Yer Kabuğu", e: "🌍", c: "#2FA866", meta: "En ince katman · ~35 km",
      d: "Üzerinde yaşadığımız en dış katmandır. Kara, dağ, okyanus ve tüm canlılar buradadır.",
      p: "🍑 Şeftalinin ince kabuğu gibi!",
      say: "Yer kabuğu, üzerinde yaşadığımız en dış ve en ince katmandır. Kıtalar, denizler ve tüm canlılar buradadır. Şeftalinin ince kabuğu gibidir."
    },
    manto: {
      n: "Manto", e: "🌋", c: "#F3722C", meta: "Çok sıcak magma · ~2.900 km",
      d: "Yer kabuğunun altındaki çok sıcak, erimiş kayaçlardan (magma) oluşan kalın katmandır.",
      p: "🍑 Şeftalinin sulu meyve kısmı gibi!",
      say: "Manto, yer kabuğunun altındaki çok sıcak ve erimiş kayaçlardan, yani magmadan oluşan kalın katmandır. Şeftalinin meyve kısmı gibidir."
    },
    cekirdek: {
      n: "Çekirdek", e: "☀️", c: "#FFB703", meta: "En iç ve en sıcak · ~5.000 °C",
      d: "Dünya'nın tam merkezindeki en iç ve en sıcak katmandır. Demir ve nikelden oluşur.",
      p: "🍑 Şeftalinin en içteki çekirdeği gibi!",
      say: "Çekirdek, Dünya'nın tam merkezindeki en iç ve en sıcak katmandır. Sıcaklığı yaklaşık beş bin dereceyi bulur. Şeftalinin çekirdeği gibidir."
    }
  };
  function katman(mode) {
    var k = KAT_INFO[KAT_SEL] ? KAT_SEL : "kabuk", cur = KAT_INFO[k], isB = mode === "board";
    function cls(id) { return "kt-l" + (k === id ? " on" : ""); }
    var svg = '<svg class="kt-svg" viewBox="0 0 260 190" role="img" aria-label="Dünya\'nın katmanları etkileşimli kesit">' +
      '<defs><radialGradient id="kt-bg" cx="50%" cy="50%" r="55%"><stop offset="0%" stop-color="#1E3A5F"/><stop offset="100%" stop-color="#0B192C"/></radialGradient>' +
      '<radialGradient id="kt-core" cx="45%" cy="45%" r="55%"><stop offset="0%" stop-color="#FFF5B8"/><stop offset="60%" stop-color="#FFD166"/><stop offset="100%" stop-color="#F77F00"/></radialGradient>' +
      '<radialGradient id="kt-mantle" cx="45%" cy="45%" r="60%"><stop offset="0%" stop-color="#F77F00"/><stop offset="70%" stop-color="#D62828"/><stop offset="100%" stop-color="#9B1B1B"/></radialGradient></defs>' +
      '<rect width="260" height="190" rx="16" fill="url(#kt-bg)"/>' +
      '<circle cx="24" cy="24" r="1.4" fill="#fff" opacity=".8"/><circle cx="234" cy="30" r="1.8" fill="#FFD166" opacity=".8"/><circle cx="42" cy="162" r="1.2" fill="#fff" opacity=".6"/><circle cx="222" cy="156" r="1.5" fill="#fff" opacity=".7"/>' +
      // Dış halka: Yer Kabuğu (mavi okyanus + yeşil kıtalar)
      '<g class="' + cls("kabuk") + '" data-act="katPick" data-id="kabuk">' +
      '<circle cx="130" cy="95" r="76" fill="#1D7FB0" stroke="' + (k === "kabuk" ? "#7BF1A8" : "#5BC0EB") + '" stroke-width="' + (k === "kabuk" ? "4.5" : "2.5") + '"/>' +
      '<path d="M74 62 Q92 42 118 52 Q112 72 95 78 Q78 82 74 62Z" fill="#38B000"/>' +
      '<path d="M70 112 Q86 102 102 118 Q106 142 86 148 Q66 135 70 112Z" fill="#2FA866"/>' +
      '<path d="M130 22 A73 73 0 0 1 198 66 L186 72 A60 60 0 0 0 130 35Z" fill="#38B000" opacity=".9"/>' +
      '</g>' +
      // Kesit: Manto (sağ alt 110 derece kesit)
      '<g class="' + cls("manto") + '" data-act="katPick" data-id="manto">' +
      '<path d="M130 95 L130 28 A67 67 0 1 1 73 130 Z" fill="url(#kt-mantle)" stroke="' + (k === "manto" ? "#FFD166" : "#FF9F1C") + '" stroke-width="' + (k === "manto" ? "3.5" : "1.5") + '"/>' +
      '</g>' +
      // Kesit: Çekirdek (merkez)
      '<g class="' + cls("cekirdek") + '" data-act="katPick" data-id="cekirdek">' +
      '<circle cx="130" cy="95" r="30" fill="url(#kt-core)" stroke="' + (k === "cekirdek" ? "#FFFFFF" : "#FFE699") + '" stroke-width="' + (k === "cekirdek" ? "3.5" : "1.5") + '"/>' +
      '<circle cx="130" cy="95" r="14" fill="#FFF9DB" opacity=".85"/>' +
      '</g>' +
      // Etiket çizgileri
      '<text x="12" y="48" fill="#A8F5C2" font-size="11" font-weight="800">Yer Kabuğu</text><line x1="66" y1="45" x2="84" y2="54" stroke="#A8F5C2" stroke-width="1.4"/>' +
      '<text x="200" y="64" fill="#FFB870" font-size="11" font-weight="800">Manto</text><line x1="196" y1="61" x2="176" y2="70" stroke="#FFB870" stroke-width="1.4"/>' +
      '<text x="186" y="138" fill="#FFF1A8" font-size="11" font-weight="800">Çekirdek</text><line x1="183" y1="134" x2="152" y2="108" stroke="#FFF1A8" stroke-width="1.4"/>' +
      '</svg>';
    var tabs = ["kabuk", "manto", "cekirdek"].map(function (id) {
      var it = KAT_INFO[id];
      return '<button type="button" class="kt-tab' + (k === id ? " on" : "") + '" style="--kc:' + it.c + '" data-act="katPick" data-id="' + id + '">' + it.e + " " + it.n + "</button>";
    }).join("");
    var card = '<div class="kt-card" style="--kc:' + cur.c + '">' +
      '<div class="kt-head"><b>' + cur.e + " " + cur.n + '</b><span>' + cur.meta + '</span>' +
      (isB ? '<button type="button" class="kt-spk" data-act="katSpeak" data-id="' + k + '" aria-label="Dinle">🔊</button>' : "") + '</div>' +
      '<p>' + cur.d + '</p><div class="kt-peach">' + cur.p + '</div></div>';
    return '<figure class="zg-fig col kt-wrap' + (isB ? " board-fig" : "") + '">' + svg +
      '<div class="kt-tabs">' + tabs + '</div>' + card +
      (isB ? "" : '<figcaption>👆 Katmanlara dokun, özelliklerini keşfet!</figcaption>') + '</figure>';
  }
  function hareket(mode) {
    var isB = mode === "board";
    return '<figure class="zg-fig col kt-wrap' + (isB ? " board-fig" : "") + '">' +
      '<div class="hr-grid">' +
      '<div class="hr-box"><svg viewBox="0 0 120 90" width="110" height="82" aria-hidden="true">' +
      '<circle cx="60" cy="46" r="24" fill="#1D7FB0"/><path d="M60 22 A24 24 0 0 0 60 70 Z" fill="#0B192C" opacity=".55"/>' +
      '<circle cx="48" cy="40" r="7" fill="#38B000" opacity=".85"/><circle cx="71" cy="52" r="5" fill="#38B000" opacity=".85"/>' +
      '<line x1="60" y1="12" x2="60" y2="80" stroke="#FFD166" stroke-width="2" stroke-dasharray="3 3"/>' +
      '<path d="M40 20 Q60 8 80 20" fill="none" stroke="#FFD166" stroke-width="2.4" stroke-linecap="round"/><path d="M76 15 L82 21 L74 22" fill="#FFD166"/>' +
      '</svg><b>🔄 Dönme</b><small>Kendi ekseni · <b>24 saat</b><br>☀️ Gece ve gündüz</small></div>' +
      '<div class="hr-box"><svg viewBox="0 0 120 90" width="110" height="82" aria-hidden="true">' +
      '<ellipse cx="60" cy="46" rx="46" ry="26" fill="none" stroke="#FFD166" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<circle cx="60" cy="46" r="14" fill="#FFB703"/><circle cx="60" cy="46" r="18" fill="#FFD166" opacity=".25"/>' +
      '<circle cx="104" cy="42" r="8" fill="#1D7FB0"/><circle cx="102" cy="40" r="3" fill="#38B000"/>' +
      '<path d="M98 28 L106 32 L100 37" fill="#FFD166"/>' +
      '</svg><b>☀️ Dolanma</b><small>Güneş etrafında · <b>365 gün 6 sa</b><br>📅 1 yıl (4 yılda +1 gün)</small></div>' +
      '</div>' +
      (isB ? "" : '<figcaption><b>Dönme → gün</b> (gece-gündüz) · <b>Dolanma → yıl</b></figcaption>') + '</figure>';
  }
  // ---------- etkileşimli fen & matematik & genel şekiller ----------
  var UI = { mik: "cek", mad: "kati", gd: "kagit", dev: 1, aci: "dik" };

  function miknatis(mode) {
    var isB = mode === "board", cek = UI.mik !== "it";
    var gap = cek ? 16 : 54, lx = 130 - gap / 2 - 74, rx = 130 + gap / 2;
    var svg = '<svg class="kt-svg" viewBox="0 0 260 110" role="img" aria-label="Mıknatıs kutupları etkileşimi">' +
      '<rect width="260" height="110" rx="14" fill="#0F243F"/>' +
      // Sol mıknatıs (S - N)
      '<rect x="' + lx + '" y="36" width="37" height="38" rx="6" fill="#1F5FD0"/><rect x="' + (lx + 37) + '" y="36" width="37" height="38" rx="6" fill="#C92A38"/>' +
      '<text x="' + (lx + 18) + '" y="61" text-anchor="middle" fill="#fff" font-size="16" font-weight="900">S</text>' +
      '<text x="' + (lx + 55) + '" y="61" text-anchor="middle" fill="#fff" font-size="16" font-weight="900">N</text>' +
      // Sağ mıknatıs (cek: S-N, it: N-S)
      '<rect x="' + rx + '" y="36" width="37" height="38" rx="6" fill="' + (cek ? "#1F5FD0" : "#C92A38") + '"/><rect x="' + (rx + 37) + '" y="36" width="37" height="38" rx="6" fill="' + (cek ? "#C92A38" : "#1F5FD0") + '"/>' +
      '<text x="' + (rx + 18) + '" y="61" text-anchor="middle" fill="#fff" font-size="16" font-weight="900">' + (cek ? "S" : "N") + '</text>' +
      '<text x="' + (rx + 55) + '" y="61" text-anchor="middle" fill="#fff" font-size="16" font-weight="900">' + (cek ? "N" : "S") + '</text>' +
      // Oklar
      (cek
        ? '<text x="130" y="25" text-anchor="middle" fill="#7BF1A8" font-size="12" font-weight="900">→ ← Zıt kutuplar ÇEKER!</text>'
        : '<text x="130" y="25" text-anchor="middle" fill="#FFD166" font-size="12" font-weight="900">←  → Aynı kutuplar İTER!</text>') +
      '<text x="130" y="90" text-anchor="middle" fill="#DCE7F5" font-size="10.5" font-weight="700">Demir, nikel ve kobaltı çeker</text><text x="130" y="103" text-anchor="middle" fill="#DCE7F5" font-size="10.5" font-weight="700">Tahta, cam ve alüminyumu çekmez</text></svg>';
    return '<figure class="zg-fig col kt-wrap' + (isB ? " board-fig" : "") + '">' + svg +
      '<div class="kt-tabs">' +
      '<button type="button" class="kt-tab' + (cek ? " on" : "") + '" style="--kc:#2FA866" data-act="zgUi" data-k="mik" data-v="cek">🧲 N – S (Zıt)</button>' +
      '<button type="button" class="kt-tab' + (!cek ? " on" : "") + '" style="--kc:#E63946" data-act="zgUi" data-k="mik" data-v="it">⚡ N – N (Aynı)</button>' +
      '</div>' + (isB ? "" : '<figcaption>👆 Kutupları değiştirip itme-çekmeyi dene!</figcaption>') + '</figure>';
  }

  var MAD_INFO = {
    kati: { e: "🧊", n: "Katı", c: "#3A86FF", d: "Belirli bir <b>şekli ve hacmi</b> vardır. Tanecikleri birbirine çok sıkıdır.", ex: "Taş, buz, kalem, masa" },
    sivi: { e: "💧", n: "Sıvı", c: "#06A77D", d: "Belirli bir şekli yoktur, <b>konulduğu kabın şeklini alır</b>; hacmi bellidir.", ex: "Su, süt, zeytinyağı, meyve suyu" },
    gaz: { e: "💨", n: "Gaz", c: "#F3722C", d: "Belirli şekli ve hacmi yoktur, <b>bulunduğu ortama yayılır</b>.", ex: "Oksijen, su buharı, hava" }
  };
  function madde(mode) {
    var isB = mode === "board", k = MAD_INFO[UI.mad] ? UI.mad : "kati", cur = MAD_INFO[k];
    var dots = k === "kati"
      ? '<g fill="#7CC6FE">' + [0,1,2,3].map(function(r){ return [0,1,2,3].map(function(c){ return '<circle cx="'+(98+c*20)+'" cy="'+(24+r*18)+'" r="7"/>'; }).join(""); }).join("") + '</g>'
      : k === "sivi"
      ? '<g fill="#5EEAD4"><circle cx="94" cy="78" r="7"/><circle cx="114" cy="74" r="7"/><circle cx="134" cy="79" r="7"/><circle cx="154" cy="74" r="7"/><circle cx="104" cy="58" r="7"/><circle cx="126" cy="55" r="7"/><circle cx="148" cy="58" r="7"/><circle cx="116" cy="40" r="7"/><circle cx="140" cy="42" r="7"/></g>'
      : '<g fill="#FDBA74"><circle cx="88" cy="24" r="6"/><circle cx="156" cy="28" r="6"/><circle cx="122" cy="44" r="6"/><circle cx="96" cy="68" r="6"/><circle cx="164" cy="74" r="6"/><circle cx="136" cy="78" r="6"/></g>';
    var svg = '<svg class="kt-svg" viewBox="0 0 260 102" role="img" aria-label="Maddenin hâlleri">' +
      '<rect width="260" height="102" rx="14" fill="#0F243F"/>' +
      '<rect x="76" y="10" width="108" height="82" rx="10" fill="rgba(255,255,255,.06)" stroke="#7CC6FE" stroke-width="2" stroke-dasharray="' + (k === "gaz" ? "5 4" : "none") + '"/>' +
      dots + '</svg>';
    var tabs = ["kati", "sivi", "gaz"].map(function (id) {
      var it = MAD_INFO[id];
      return '<button type="button" class="kt-tab' + (k === id ? " on" : "") + '" style="--kc:' + it.c + '" data-act="zgUi" data-k="mad" data-v="' + id + '">' + it.e + " " + it.n + "</button>";
    }).join("");
    return '<figure class="zg-fig col kt-wrap' + (isB ? " board-fig" : "") + '">' + svg +
      '<div class="kt-tabs">' + tabs + '</div>' +
      '<div class="kt-card" style="--kc:' + cur.c + '"><div class="kt-head"><b>' + cur.e + " " + cur.n + '</b></div><p>' + cur.d + '</p><div class="kt-peach">Örnek: ' + cur.ex + '</div></div></figure>';
  }

  function isik(mode) {
    var isB = mode === "board";
    return '<figure class="zg-fig col kt-wrap' + (isB ? " board-fig" : "") + '">' +
      '<div class="hr-grid">' +
      '<div class="hr-box"><span style="font-size:1.7rem">☀️</span><b>Doğal Işık</b><small>Güneş, yıldızlar,<br>ateş böceği, şimşek</small></div>' +
      '<div class="hr-box"><span style="font-size:1.7rem">💡</span><b>Yapay Işık</b><small>Ampul, LED, mum,<br>el feneri, gaz lambası</small></div></div>' +
      '<div class="kt-card" style="--kc:#FFB703"><p>⚠️ <b>Sınav Tuzağı:</b> 🌙 <b>Ay ışık kaynağı değildir!</b> Güneş\'ten aldığı ışığı yansıtır.</p></div></figure>';
  }

  var GD_INFO = {
    kagit: { e: "📄", n: "Kâğıt", c: "#3A86FF", d: "Gazete, defter, karton kutu → geri dönüşünce <b>ağaçlar kesilmez!</b>" },
    cam: { e: "🫙", n: "Cam", c: "#2FA866", d: "Cam şişe ve kavanozlar → sonsuz kez eritilip yeniden kullanılabilir." },
    plastik: { e: "🧴", n: "Plastik", c: "#F59E0B", d: "Su şişesi, plastik kap → doğada yüzlerce yıl yok olmaz, mutlaka ayrı at!" },
    metal: { e: "🥫", n: "Metal", c: "#64748B", d: "İçecek kutusu, konserve → büyük enerji tasarrufu sağlar." },
    pil: { e: "🔋", n: "Atık Pil", c: "#E63946", d: "<b>Çöpe atılmaz!</b> Toprağı ve suyu zehirler; mutlaka <b>atık pil kutusuna</b> atılır." }
  };
  function geridonusum(mode) {
    var isB = mode === "board", k = GD_INFO[UI.gd] ? UI.gd : "kagit", cur = GD_INFO[k];
    var tabs = ["kagit", "cam", "plastik", "metal", "pil"].map(function (id) {
      var it = GD_INFO[id];
      return '<button type="button" class="kt-tab' + (k === id ? " on" : "") + '" style="--kc:' + it.c + '" data-act="zgUi" data-k="gd" data-v="' + id + '">' + it.e + " " + it.n + "</button>";
    }).join("");
    return '<figure class="zg-fig col kt-wrap' + (isB ? " board-fig" : "") + '">' +
      '<div class="kt-tabs">' + tabs + '</div>' +
      '<div class="kt-card" style="--kc:' + cur.c + '"><div class="kt-head"><b>' + cur.e + " " + cur.n + '</b></div><p>' + cur.d + '</p></div></figure>';
  }

  function devre(mode) {
    var isB = mode === "board", on = !!UI.dev;
    var svg = '<svg class="kt-svg" viewBox="0 0 260 144" role="img" aria-label="Basit elektrik devresi">' +
      '<rect width="260" height="144" rx="14" fill="#0F243F"/>' +
      // Kablolar
      '<path d="M52 92 H30 V34 H105 M155 34 H230 V92 H155 M105 92 H78" fill="none" stroke="' + (on ? "#FFD166" : "#64748B") + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
      // Pil (sol alt)
      '<rect x="52" y="78" width="26" height="28" rx="4" fill="#2FA866"/><rect x="78" y="86" width="5" height="12" rx="1" fill="#FFD166"/>' +
      '<text x="65" y="96" text-anchor="middle" fill="#06281A" font-size="11" font-weight="900">PİL</text>' +
      '<text x="45" y="84" fill="#94A3B8" font-size="12" font-weight="900">−</text><text x="86" y="84" fill="#FFD166" font-size="12" font-weight="900">+</text>' +
      // Ampul (üst orta)
      (on ? '<circle cx="130" cy="34" r="24" fill="#FFD166" opacity=".28"/><circle cx="130" cy="34" r="16" fill="#FFF3B0"/>' : '<circle cx="130" cy="34" r="15" fill="#334155" stroke="#94A3B8" stroke-width="2"/>') +
      '<text x="130" y="40" text-anchor="middle" font-size="16">' + (on ? "💡" : "⚫") + '</text>' +
      // Anahtar (sağ alt)
      '<circle cx="105" cy="92" r="4.5" fill="#FFD166"/><circle cx="155" cy="92" r="4.5" fill="#FFD166"/>' +
      (on
        ? '<line x1="105" y1="92" x2="155" y2="92" stroke="#7BF1A8" stroke-width="4.5" stroke-linecap="round"/>'
        : '<line x1="105" y1="92" x2="150" y2="70" stroke="#EF476F" stroke-width="4.5" stroke-linecap="round"/>') +
      '<g text-anchor="middle" fill="' + (on ? "#7BF1A8" : "#FCA5A5") + '" font-size="11.5" font-weight="900"><text x="130" y="122">' +
      (on ? "✅ Anahtar KAPALI: devre tamamlandı" : "⛔ Anahtar AÇIK: devre kesildi") + '</text><text x="130" y="137">' + (on ? "Ampul YANAR!" : "Ampul SÖNER!") + '</text></g></svg>';
    return '<figure class="zg-fig col kt-wrap' + (isB ? " board-fig" : "") + '">' + svg +
      '<div class="kt-tabs"><button type="button" class="kt-tab on" style="--kc:' + (on ? "#E63946" : "#2FA866") + '" data-act="zgUi" data-k="dev" data-v="' + (on ? "0" : "1") + '">' +
      (on ? "🔓 Anahtarı Aç (Söndür)" : "🔒 Anahtarı Kapat (Yak 💡)") + '</button></div></figure>';
  }

  var ACI_INFO = {
    dar: { n: "Dar Açı", deg: 45, c: "#06A77D", d: "90°'den <b>küçük</b> açılardır (1° – 89°). Makasın az açık hâli gibi!" },
    dik: { n: "Dik Açı", deg: 90, c: "#3A86FF", d: "Tam <b>90°</b> olan açıdır. Kitap ve defter köşeleri dik açıdır!" },
    genis: { n: "Geniş Açı", deg: 130, c: "#F3722C", d: "90°'den <b>büyük</b>, 180°'den küçük açılardır (91° – 179°)." },
    dogru: { n: "Doğru Açı", deg: 180, c: "#7B61F0", d: "Tam <b>180°</b> olan, dümdüz çizgi oluşturan açıdır." }
  };
  function aci(mode) {
    var isB = mode === "board", k = ACI_INFO[UI.aci] ? UI.aci : "dik", cur = ACI_INFO[k];
    var rad = cur.deg * Math.PI / 180, cx = 130, cy = 92, r = 68;
    var x2 = (cx + r * Math.cos(rad)).toFixed(1), y2 = (cy - r * Math.sin(rad)).toFixed(1);
    var ar = 24, ax2 = (cx + ar * Math.cos(rad)).toFixed(1), ay2 = (cy - ar * Math.sin(rad)).toFixed(1);
    var arc = cur.deg === 90
      ? '<path d="M148 92 V74 H130" fill="none" stroke="#FFD166" stroke-width="2.2"/><circle cx="139" cy="83" r="2" fill="#FFD166"/>'
      : '<path d="M' + (cx + ar) + ' ' + cy + ' A' + ar + ' ' + ar + ' 0 0 0 ' + ax2 + ' ' + ay2 + '" fill="none" stroke="#FFD166" stroke-width="2.5"/>';
    var svg = '<svg class="kt-svg" viewBox="0 0 260 112" role="img" aria-label="Açı çeşitleri">' +
      '<rect width="260" height="112" rx="14" fill="#0F243F"/>' +
      '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + r) + '" y2="' + cy + '" stroke="#7CC6FE" stroke-width="4" stroke-linecap="round"/>' +
      '<line x1="' + cx + '" y1="' + cy + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + cur.c + '" stroke-width="4" stroke-linecap="round"/>' +
      arc + '<circle cx="' + cx + '" cy="' + cy + '" r="4.5" fill="#fff"/>' +
      '<text x="20" y="28" fill="#FFD166" font-size="14" font-weight="900">' + cur.deg + '°</text></svg>';
    var tabs = ["dar", "dik", "genis", "dogru"].map(function (id) {
      var it = ACI_INFO[id];
      return '<button type="button" class="kt-tab' + (k === id ? " on" : "") + '" style="--kc:' + it.c + '" data-act="zgUi" data-k="aci" data-v="' + id + '">' + it.n + "</button>";
    }).join("");
    return '<figure class="zg-fig col kt-wrap' + (isB ? " board-fig" : "") + '">' + svg +
      '<div class="kt-tabs">' + tabs + '</div>' +
      '<div class="kt-card" style="--kc:' + cur.c + '"><div class="kt-head"><b>📐 ' + cur.n + '</b><span>' + cur.deg + '°</span></div><p>' + cur.d + '</p></div></figure>';
  }

  function saat(mode) {
    var isB = mode === "board";
    var svg = '<svg class="kt-svg" viewBox="0 0 260 105" role="img" aria-label="Zaman ölçme saati">' +
      '<rect width="260" height="105" rx="14" fill="#0F243F"/>' +
      '<circle cx="56" cy="52" r="38" fill="#FFFDF7" stroke="#FFD166" stroke-width="4"/>' +
      '<text x="56" y="25" text-anchor="middle" fill="#1E293B" font-size="10" font-weight="900">12</text>' +
      '<text x="84" y="56" text-anchor="middle" fill="#1E293B" font-size="10" font-weight="900">3</text>' +
      '<text x="56" y="85" text-anchor="middle" fill="#1E293B" font-size="10" font-weight="900">6</text>' +
      '<text x="28" y="56" text-anchor="middle" fill="#1E293B" font-size="10" font-weight="900">9</text>' +
      '<line x1="56" y1="52" x2="56" y2="30" stroke="#3A86FF" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="56" y1="52" x2="74" y2="52" stroke="#E63946" stroke-width="3.5" stroke-linecap="round"/>' +
      '<circle cx="56" cy="52" r="3.5" fill="#1E293B"/>' +
      '<text x="112" y="28" fill="#FFD166" font-size="11.5" font-weight="900">⏱️ 1 saat = 60 dakika</text>' +
      '<text x="112" y="48" fill="#7BF1A8" font-size="11" font-weight="800">• 1 dakika = 60 saniye</text>' +
      '<text x="112" y="66" fill="#DCE7F5" font-size="10.5" font-weight="700">• Yarım: 30 dk · Çeyrek: 15 dk</text>' +
      '<text x="112" y="84" fill="#FDBA74" font-size="10.5" font-weight="700">• Öğleden sonra: +12 saat</text></svg>';
    return '<figure class="zg-fig col kt-wrap' + (isB ? " board-fig" : "") + '">' + svg + '</figure>';
  }

  function toplama(mode) {
    var isB = mode === "board";
    return '<figure class="zg-fig col kt-wrap' + (isB ? " board-fig" : "") + '">' +
      '<div class="hr-grid">' +
      '<div class="hr-box"><b>➕ Eldeli Toplama</b><small>Birler basamağından başla!<br>10 ve üstü çıkarsa <b>eldeyi</b> sol basamağa ekle.</small></div>' +
      '<div class="hr-box"><b>➖ Onluk Bozma</b><small>Üstteki rakam küçükse komşudan <b>1 onluk</b> al (+10 ekle, komşu 1 azalır).</small></div></div></figure>';
  }

  function carpma(mode) {
    var isB = mode === "board";
    return '<figure class="zg-fig col kt-wrap' + (isB ? " board-fig" : "") + '">' +
      '<div class="zg-grid">' +
      '<div><span>🔟</span><b>× 10</b><small>Sağına <b>1 sıfır</b> ekle</small><i>24 × 10 = 240</i></div>' +
      '<div><span>💯</span><b>× 100</b><small>Sağına <b>2 sıfır</b> ekle</small><i>24 × 100 = 2 400</i></div>' +
      '<div><span>🚀</span><b>× 1000</b><small>Sağına <b>3 sıfır</b> ekle</small><i>24 × 1000 = 24 000</i></div></div></figure>';
  }

  function bolme(mode) {
    var isB = mode === "board";
    return '<figure class="zg-fig col kt-wrap' + (isB ? " board-fig" : "") + '">' +
      '<div class="kt-card" style="--kc:#7B61F0"><div class="kt-head"><b>➗ Bölmenin Altın Kuralları</b></div>' +
      '<p>1️⃣ <b>Bölünen</b> = (Bölen × Bölüm) + Kalan<br>2️⃣ <b>Kalan her zaman bölenden KÜÇÜKTÜR!</b> (Kalan &lt; Bölen)</p>' +
      '<div class="kt-peach">Örnek: 27 ÷ 4 → Bölüm 6, Kalan 3 (3 &lt; 4 ✓ · 4 × 6 + 3 = 27)</div></div></figure>';
  }

  function anlam(mode) {
    var isB = mode === "board";
    return '<figure class="zg-fig col kt-wrap' + (isB ? " board-fig" : "") + '">' +
      '<div class="zg-grid">' +
      '<div><span>🤝</span><b>Eş Anlamlı</b><small>Yazılışı farklı, anlamı aynı</small><i>okul = mektep</i></div>' +
      '<div><span>↔️</span><b>Zıt Anlamlı</b><small>Anlamca birbirinin tersi</small><i>sıcak ↔ soğuk</i></div>' +
      '<div><span>🎭</span><b>Eş Sesli</b><small>Yazılışı aynı, anlamı farklı</small><i>yüz (99+1 / çehre)</i></div></div></figure>';
  }

  function nokta(mode) {
    var isB = mode === "board";
    return '<figure class="zg-fig col kt-wrap' + (isB ? " board-fig" : "") + '">' +
      '<div class="zg-grid">' +
      '<div><span>.</span><b>Nokta</b><small>Biten cümle sonu</small><i>Okula gittim.</i></div>' +
      '<div><span>?</span><b>Soru</b><small>Soru cümlesi</small><i>Geliyor musun?</i></div>' +
      '<div><span>!</span><b>Ünlem</b><small>Sevinç, korku, şaşma</small><i>Yaşasın!</i></div></div></figure>';
  }

  function pusula(mode) {
    var isB = mode === "board";
    var svg = '<svg class="kt-svg" viewBox="0 0 260 130" role="img" aria-label="Pusula ve yönler">' +
      '<rect width="260" height="130" rx="14" fill="#0F243F"/>' +
      '<circle cx="75" cy="65" r="46" fill="rgba(255,255,255,.06)" stroke="#FFD166" stroke-width="2"/>' +
      '<polygon points="75,24 83,65 75,58 67,65" fill="#E63946"/><polygon points="75,106 83,65 75,72 67,65" fill="#94A3B8"/>' +
      '<polygon points="116,65 75,57 82,65 75,73" fill="#FFD166"/><polygon points="34,65 75,57 68,65 75,73" fill="#7CC6FE"/>' +
      '<text x="75" y="16" text-anchor="middle" fill="#FCA5A5" font-size="11" font-weight="900">KUZEY (K)</text>' +
      '<text x="75" y="122" text-anchor="middle" fill="#CBD5E1" font-size="11" font-weight="900">GÜNEY (G)</text>' +
      '<text x="128" y="69" fill="#FFD166" font-size="11" font-weight="900">D</text>' +
      '<text x="16" y="69" fill="#7CC6FE" font-size="11" font-weight="900">B</text>' +
      '<text x="150" y="34" fill="#FFD166" font-size="11" font-weight="900">🧭 Yön Bulma İpucu</text>' +
      '<text x="150" y="52" fill="#F4F1E8" font-size="10">• Sağ kol: Güneş\'in</text>' +
      '<text x="157" y="65" fill="#7BF1A8" font-size="9.6" font-weight="800">doğduğu yer: DOĞU</text>' +
      '<text x="150" y="81" fill="#F4F1E8" font-size="10">• Sol kol → BATI</text>' +
      '<text x="150" y="97" fill="#F4F1E8" font-size="10">• Önün → KUZEY</text>' +
      '<text x="150" y="113" fill="#F4F1E8" font-size="10">• Arkan → GÜNEY</text></svg>';
    return '<figure class="zg-fig col kt-wrap' + (isB ? " board-fig" : "") + '">' + svg + '</figure>';
  }

  function ingSinif(mode) {
    var isB = mode === "board";
    return '<figure class="zg-fig col kt-wrap' + (isB ? " board-fig" : "") + '">' +
      '<div class="zg-grid">' +
      '<div><span>🙋</span><b>Stand up</b><small>Ayağa kalk</small></div>' +
      '<div><span>🪑</span><b>Sit down</b><small>Otur</small></div>' +
      '<div><span>🤫</span><b>Be quiet</b><small>Sessiz ol</small></div></div></figure>';
  }

  function selam(mode) {
    var isB = mode === "board";
    return '<figure class="zg-fig col kt-wrap' + (isB ? " board-fig" : "") + '">' +
      '<div class="zg-grid">' +
      '<div><span>✨</span><b>Besmele</b><small>İşe başlarken</small><i>Bismillahir&shy;rahmanir&shy;rahim</i></div>' +
      '<div><span>🤝</span><b>Selam</b><small>Karşılaşınca</small><i>Selamünaleyküm</i></div>' +
      '<div><span>🤲</span><b>Şükür</b><small>Nimetler için</small><i>Elhamdülillah</i></div></div></figure>';
  }

  function oruntu(mode) {
    var isB = mode === "board";
    return '<figure class="zg-fig col kt-wrap' + (isB ? " board-fig" : "") + '">' +
      '<div class="kt-card" style="--kc:#2FA866"><div class="kt-head"><b>🧩 Örüntü Kuralı Nasıl Bulunur?</b></div>' +
      '<p>Ardışık iki sayı arasındaki farka bak:<br><b>4 → 9 → 14 → 19 → ?</b> (Her adımda <b>+5</b> artıyor → Cevap: <b>24</b>!)</p></div></figure>';
  }

  var FIG = {
    pizza: pizza, serit: serit, basamak: basamak, besin: besin, "5n1k": n5k1, zaman: zaman,
    katman: katman, hareket: hareket, miknatis: miknatis, madde: madde, isik: isik,
    geridonusum: geridonusum, devre: devre, aci: aci, saat: saat, toplama: toplama,
    carpma: carpma, bolme: bolme, anlam: anlam, nokta: nokta, pusula: pusula,
    ing_sinif: ingSinif, selam: selam, oruntu: oruntu
  };

  // ---------- soru kartı (mini kontrol ve sınav örneği) ----------
  function qCard(cls, title, Q, key, c) {
    var ans = (c.zg || {})[key], done = ans != null;
    return '<div class="zg-q ' + cls + '"><div class="zg-qt">' + title + "</div>" + (Q.p ? '<div class="zg-p">' + fmt(Q.p) + "</div>" : "") +
      "<p><b>" + fmt(Q.q) + "</b></p>" + (window.KG ? KG.kart(key, { ders: (/(?:^|\.)(mat|man)\./.exec(key) || [])[1], p: Q.p, q: Q.q, o: Q.o, act: "zgAns", cevap: done, ses: 1 }) : "") + "<div class=\"zg-opts\">" +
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
    figOf: function (s, t, i) { var D = data(s, t); return D && D.fig && D.fig[i] ? D.fig[i] : null; },
    figHtml: function (fid, mode) { return FIG[fid] ? FIG[fid](mode) : ""; },
    chatFig: function (s, t, i, hint) {
      var D = data(s, t); if (!D || !D.fig) return "";
      var fid = (i != null && D.fig[i]) ? D.fig[i] : null;
      if (!fid && hint) {
        var hl = String(hint).toLocaleLowerCase("tr");
        if (s === "fen" && t === "f1" && /dönme|dolanma|gece|gündüz|artık|yıl|24 saat|365/.test(hl)) fid = "hareket";
        if (s === "mat" && t === "m5" && /çokluk|kadar|şerit|böl/.test(hl)) fid = "serit";
      }
      if (!fid) { var ks = Object.keys(D.fig); fid = ks.length ? D.fig[ks[0]] : null; }
      return fid && FIG[fid] ? '<div class="chat-zg-fig">' + FIG[fid]() + "</div>" : "";
    },
    chatFact: function (s, t) {
      var D = data(s, t); if (!D) return "";
      if (D.fact) return '<div class="chat-fact"><b>💡 Biliyor muydun?</b> ' + fmt(D.fact) + "</div>";
      if (D.life) return '<div class="chat-fact life"><b>🏠 Günlük hayatta</b> ' + fmt(D.life) + "</div>";
      return "";
    },
    chatFull: function (s, t, c, mi) {
      var D = data(s, t); if (!D) return "";
      var out = '<div class="chat-rich-body">';
      if (D.life) out += '<div class="zg-box life"><b>🏠 Günlük hayatta</b><p>' + fmt(D.life) + "</p></div>";
      if (D.oops) out += '<div class="zg-box oops"><b>⚠️ Sık yapılan hatalar</b>' + D.oops.map(function (o) {
        return '<div class="zg-oop"><div class="x">❌ ' + fmt(o[0]) + '</div><div class="v">✅ ' + fmt(o[1]) + "</div></div>";
      }).join("") + "</div>";
      if (D.fact) out += '<div class="zg-box fact"><b>💡 Biliyor muydun?</b><p>' + fmt(D.fact) + "</p></div>";
      if (D.exam) { var k = "ch" + mi + "." + s + "." + t + ".ex"; QS[k] = mix(D.exam, s + "." + t + ".ex"); out += qCard("exam", "📝 Sınavda nasıl sorulur?", QS[k], k, c); }
      if (D.sum) out += '<div class="zg-box sum"><b>🗂️ Özet kartı</b><ul>' + D.sum.map(function (x) { return "<li>" + fmt(x) + "</li>"; }).join("") + "</ul></div>";
      return out + "</div>";
    },
    setKat: function (id) { if (KAT_INFO[id]) KAT_SEL = id; },
    setUi: function (k, v) { if (k) UI[k] = k === "dev" ? (+v ? 1 : 0) : v; },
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
      A.renderSoft();
    },
    zgReset: function (d) { var c = A.cur(); if (c.zg) delete c.zg[d.k]; A.renderSoft(); },
    zgGo: function (d) { A.go({ name: "topic", s: d.s, t: d.t, tab: "ders" }); },
    katPick: function (d) {
      if (!KAT_INFO[d.id]) return;
      KAT_SEL = d.id;
      if (A.sfx && A.sfx.tap) A.sfx.tap();
      A.renderSoft();
    },
    katSpeak: function (d) {
      var it = KAT_INFO[d.id]; if (!it) return;
      KAT_SEL = d.id;
      A.speak(it.say, false);
    },
    zgUi: function (d) {
      if (!d.k) return;
      UI[d.k] = d.k === "dev" ? (+d.v ? 1 : 0) : d.v;
      if (A.sfx && A.sfx.tap) A.sfx.tap();
      A.renderSoft();
    }
  });
})();
