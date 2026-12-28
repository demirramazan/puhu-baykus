// Puhu'ya Sor: internetsiz çalışan sohbet asistanı.
// Cevapları uygulamanın kendi konu anlatımlarından, sorularından ve hesaplama kurallarından üretir (dışarıya veri göndermez).
(function () {
  "use strict";
  var A = window.AB; if (!A) return;
  var h = A.h, fmt = A.fmt, COLOR = "#5B3FD9";
  var LOG = [];

  // ---------- metin araçları ----------
  function low(s) { return String(s).toLocaleLowerCase("tr"); }
  function plain(s) { return (window.GRAFIK ? GRAFIK.oku(s) : String(s)).replace(/\[\[(\d+)\/(\d+)\]\]/g, "$1/$2").replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, " "); }
  var STOP = {};
  ("ve veya ile bir bu şu o ne neler nedir nelerdir neden niçin nasıl hangi hangisi hangileri kaç kaçtır mı mi mu mü mıdır midir mudur müdür dır dir dur dür tır tir " +
    "ise de da ki için gibi olan olur olarak çok daha en her bana bize beni bizi sen ben biz siz onu bunu şunu anlat anlatır anlatırmısın anlatır mısın açıkla açıklar açıklarmısın " +
    "söyle söyler söylermisin bilgi ver verir misin hakkında var yok peki ya ama acaba lütfen yani şey şeyler demek nedemek yapılır yaparız ederiz eder edilir olmak sorusu soru cevap cevabı " +
    "konu konusu konusunu puhu puhuya merhaba selam bilir misin biliyor musun öğrenmek istiyorum istiyorum öğret öğretir misin anlamadım " +
    "yapmalıyım yapmalıyız yapmalı yapılmalı yapmalıdır olunca olursa gerekir gerekiyor hesaplanır hesaplarız hesaplanması bulunur buluruz bulurum bulunması ediyor oluyor neye denir denir ne işe yarar örnek ver").split(" ").forEach(function (w) { STOP[w] = 1; });
  function words(s) {
    return low(plain(s)).replace(/['’][a-zçğıöşü]+/g, "").replace(/[^a-zçğıöşüâîû0-9]+/g, " ").trim().split(" ").filter(function (w) { return w.length > 1 && !STOP[w]; });
  }
  function uniq(a) { var o = {}, r = []; a.forEach(function (x) { if (!o[x]) { o[x] = 1; r.push(x); } }); return r; }
  function sim(a, b) {
    if (a === b) return 1;
    if (/^noktala/.test(a) !== /^noktala/.test(b)) return 0;   // noktalama işaretleri ≠ geometrideki nokta
    var n = Math.min(a.length, b.length); if (n < 3) return 0;
    var i = 0; while (i < n && a[i] === b[i]) i++;
    if (i === n) return n >= 4 ? 0.9 : Math.max(a.length, b.length) <= 6 ? 0.7 : 0;
    if (i >= 5 && i >= n - 2) return 0.7;
    return 0;
  }
  var LT = "a-zçğıöşüâîû";
  function W(list, flags) { return new RegExp("(^|[^" + LT + "])(" + list + ")(?=[^" + LT + "]|$)", flags == null ? "g" : flags); }
  function N(n) { var s = String(Math.abs(n)).split("."), i = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, "."); return (n < 0 ? "−" : "") + i + (s[1] ? "," + s[1] : ""); }
  function dec(x) { return N(Math.round(x * 1000) / 1000); }

  // ---------- sayıları yazıyla ----------
  var ONES = ["", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz"], TENS = ["", "on", "yirmi", "otuz", "kırk", "elli", "altmış", "yetmiş", "seksen", "doksan"];
  function three(n) { var y = Math.floor(n / 100), t = Math.floor(n / 10) % 10, o = n % 10; return ((y ? (y > 1 ? ONES[y] + " " : "") + "yüz " : "") + (t ? TENS[t] + " " : "") + (o ? ONES[o] : "")).trim(); }
  function toWords(n) {
    if (n === 0) return "sıfır";
    var parts = [], groups = [[1e9, "milyar"], [1e6, "milyon"], [1e3, "bin"]];
    groups.forEach(function (g) { var k = Math.floor(n / g[0]); if (k) { parts.push(g[1] === "bin" && k === 1 ? "bin" : three(k) + " " + g[1]); n -= k * g[0]; } });
    if (n) parts.push(three(n));
    return parts.join(" ");
  }
  var WNUM = { sıfır: 0, bir: 1, iki: 2, üç: 3, dört: 4, beş: 5, altı: 6, yedi: 7, sekiz: 8, dokuz: 9, on: 10, yirmi: 20, otuz: 30, kırk: 40, elli: 50, altmış: 60, yetmiş: 70, seksen: 80, doksan: 90 };
  function fromWords(ws) {
    var total = 0, cur = 0, any = false;
    for (var i = 0; i < ws.length; i++) {
      var w = ws[i];
      if (WNUM[w] != null) { cur += WNUM[w]; any = true; }
      else if (w === "yüz") { cur = (cur || 1) * 100; any = true; }
      else if (w === "bin") { total += (cur || 1) * 1000; cur = 0; any = true; }
      else if (w === "milyon") { total += (cur || 1) * 1e6; cur = 0; any = true; }
      else return null;
    }
    return any ? total + cur : null;
  }
  var PLACES = ["birler", "onlar", "yüzler", "binler", "on binler", "yüz binler", "milyonlar", "on milyonlar", "yüz milyonlar"];

  // ---------- sözlükler ----------
  function pairs(str) { return str.split("|").map(function (p) { return p.split("="); }); }
  var ES = pairs("siyah=kara|cevap=yanıt|okul=mektep|konuk=misafir|öğrenci=talebe|yaşlı=ihtiyar|beyaz=ak|zeki=akıllı|kırmızı=al|soru=sual|hediye=armağan|sınav=imtihan|ülke=yurt|millet=ulus|doğa=tabiat|cümle=tümce|ömür=hayat|yıl=sene|anı=hatıra|uzak=ırak|kelime=sözcük|isim=ad|sıfat=ön ad|zamir=adıl|fiil=eylem|hızlı=süratli|çabuk=tez|ilim=bilim|şehir=kent|kalp=yürek|güç=kuvvet|vatan=yurt|hekim=doktor|deneme=tecrübe|esir=tutsak|misal=örnek|baba=peder|anne=ana|akıl=us|cesur=yürekli|rüya=düş|sorun=problem|neden=sebep|son=nihayet|hür=özgür|barış=sulh|kırık=kırgın|ödül=mükafat|onur=şeref|amaç=gaye|fakir=yoksul|zengin=varlıklı|ihtiyaç=gereksinim|beceri=yetenek|istek=arzu|sevinç=neşe|kural=kaide|ilgi=alaka|yanlış=hata|ceza=yaptırım|ünlü=meşhur|gelenek=anane|eser=yapıt");
  var ZIT = pairs("uzun=kısa|cesur=korkak|ağır=hafif|kalabalık=tenha|sevinç=üzüntü|yüksek=alçak|sıcak=soğuk|hızlı=yavaş|açık=kapalı|büyük=küçük|zengin=fakir|eski=yeni|genç=yaşlı|iyi=kötü|güzel=çirkin|kolay=zor|doğru=yanlış|dolu=boş|ıslak=kuru|uzak=yakın|aydınlık=karanlık|gece=gündüz|erken=geç|ileri=geri|alt=üst|ön=arka|iç=dış|tatlı=acı|kalın=ince|şişman=zayıf|temiz=kirli|çalışkan=tembel|savaş=barış|giriş=çıkış|var=yok|az=çok|ucuz=pahalı|geniş=dar|derin=sığ|sert=yumuşak|neşeli=üzgün|cömert=cimri|dost=düşman|sabah=akşam|kazanmak=kaybetmek|gelmek=gitmek|almak=vermek|ağlamak=gülmek|başlamak=bitirmek|olumlu=olumsuz|somut=soyut|tekil=çoğul|doğal=yapay|ak=kara|yukarı=aşağı|kış=yaz");
  var EN = pairs("apple=elma|water=su|teacher=öğretmen|gloves=eldiven|trousers=pantolon|monday=pazartesi|tuesday=salı|wednesday=çarşamba|thursday=perşembe|friday=cuma|saturday=cumartesi|sunday=pazar|strong=güçlü|weak=zayıf|hungry=aç|thirsty=susamış|brave=cesur|fast=hızlı|slow=yavaş|tall=uzun boylu|short=kısa|big=büyük|small=küçük|happy=mutlu|sad=üzgün|doctor=doktor|nurse=hemşire|pilot=pilot|farmer=çiftçi|cook=aşçı|vet=veteriner|dentist=diş hekimi|police officer=polis|firefighter=itfaiyeci|engineer=mühendis|jacket=ceket|coat=palto|scarf=atkı|hat=şapka|boots=bot, çizme|shirt=gömlek|dress=elbise|skirt=etek|shoes=ayakkabı|socks=çorap|sunny=güneşli|rainy=yağmurlu|snowy=karlı|windy=rüzgârlı|cloudy=bulutlu|cold=soğuk|hot=sıcak|bread=ekmek|milk=süt|cheese=peynir|egg=yumurta|orange=portakal; turuncu|banana=muz|cake=pasta|juice=meyve suyu|tea=çay|soup=çorba|meat=et|chicken=tavuk|fish=balık|rice=pilav, pirinç|red=kırmızı|blue=mavi|green=yeşil|yellow=sarı|black=siyah|white=beyaz|purple=mor|pink=pembe|brown=kahverengi|grey=gri|one=bir|two=iki|three=üç|four=dört|five=beş|six=altı|seven=yedi|eight=sekiz|nine=dokuz|ten=on|twenty=yirmi|hundred=yüz|book=kitap|pencil=kurşun kalem|pen=tükenmez kalem|eraser=silgi|ruler=cetvel|bag=çanta|desk=sıra|board=tahta|classroom=sınıf|school=okul|friend=arkadaş|family=aile|mother=anne|father=baba|sister=kız kardeş|brother=erkek kardeş|cat=kedi|dog=köpek|bird=kuş|horse=at|cow=inek|swim=yüzmek|run=koşmak|jump=zıplamak|dance=dans etmek|sing=şarkı söylemek|read=okumak|write=yazmak|draw=çizmek|play=oynamak|ride=sürmek|climb=tırmanmak|fly=uçmak|cook=yemek pişirmek|sleep=uyumak|wake up=uyanmak|breakfast=kahvaltı|lunch=öğle yemeği|dinner=akşam yemeği|morning=sabah|afternoon=öğleden sonra|evening=akşam|night=gece|turkey=türkiye|germany=almanya|france=fransa|italy=italya|spain=ispanya|japan=japonya|russia=rusya|england=ingiltere|china=çin|turkish=türk|german=alman|french=fransız|japanese=japon|italian=italyan|english=ingiliz|can=-ebilmek|cannot=-emez|yes=evet|no=hayır|please=lütfen|thank you=teşekkürler|hello=merhaba|goodbye=hoşça kal|science=fen|experiment=deney|magnet=mıknatıs|light=ışık|sound=ses|house=ev|city=şehir|country=ülke|world=dünya|sun=güneş|moon=ay|star=yıldız|sea=deniz|tree=ağaç|flower=çiçek");
  function addSets() {
    (A.MATCH_SETS || []).forEach(function (m) {
      if (m.key === "es") m.pairs.forEach(function (p) { ES.push([low(p[0]), low(p[1])]); });
      if (m.key === "zit") m.pairs.forEach(function (p) { ZIT.push([low(p[0]), low(p[1])]); });
    });
  }
  var GLOSS = null;
  function gloss() {
    if (GLOSS) return GLOSS; GLOSS = {};
    var C = A.CW_SETS || {};
    Object.keys(C).forEach(function (k) { if (C[k].en) return; C[k].words.forEach(function (w) { if (!/kelimesinin/.test(w[1])) GLOSS[low(w[0])] = { w: w[0], c: w[1], s: C[k].name }; }); });
    var D = (A.MATCH_SETS || []).filter(function (m) { return m.key === "deyim"; })[0];
    if (D) D.pairs.forEach(function (p) { GLOSS[low(p[0])] = { w: p[0], c: p[1], s: "Deyim" }; });
    return GLOSS;
  }
  function lookup(list, w) {
    var out = [];
    list.forEach(function (p) { if (p[0] === w) out.push(p[1]); else if (p[1] === w) out.push(p[0]); });
    return uniq(out);
  }

  // ---------- konu anlatımı dizini ----------
  var DOCS = null;
  function index() {
    if (DOCS) return DOCS; DOCS = [];
    (window.KAVRAMLAR || []).forEach(function (k) {
      var S = A.subj(k[0]), T = S && A.topic(k[0], k[1]); if (!S || !T) return;
      DOCS.push({ k: "L", s: S, t: T, i: -1, L: { h: "📒 " + k[2], x: k[4], ex: k[5] }, tw: uniq(words(k[2] + " " + (k[3] || "").replace(/\|/g, " "))), nw: uniq(words(T.name)), bw: uniq(words(k[4] + " " + (k[5] || ""))) });
    });
    A.SUBJ.forEach(function (S) {
      S.topics.forEach(function (T) {
        (T.lesson || []).forEach(function (L, i) {
          DOCS.push({ k: "L", s: S, t: T, i: i, L: L, tw: uniq(words(L.h)), nw: uniq(words(T.name)), bw: uniq(words(L.x + " " + (L.ex || "") + " " + (L.tip || ""))) });
        });
        (T.qs || []).forEach(function (q) {
          DOCS.push({ k: "Q", s: S, t: T, q: q, tw: [], nw: uniq(words(T.name)), bw: uniq(words(q.q + " " + q.o[0] + " " + (q.e || ""))) });
        });
      });
    });
    return DOCS;
  }
  function best(ws, list) { var m = 0; for (var i = 0; i < list.length && m < 1; i++) { var v = sim(ws, list[i]); if (v > m) m = v; } return m; }
  var SUBJ_WORDS = { mat: ["matematik", "mat"], fen: ["fen"], tr: ["türkçe"], sos: ["sosyal"], ing: ["ingilizce"], din: ["din"], man: ["mantık"] };
  function search(q) {
    var D = index(), qw = uniq(words(q));
    var subjHint = null; Object.keys(SUBJ_WORDS).forEach(function (k) { if (SUBJ_WORDS[k].some(function (w) { return qw.indexOf(w) >= 0; })) subjHint = k; });
    qw = qw.filter(function (w) { return !Object.keys(SUBJ_WORDS).some(function (k) { return SUBJ_WORDS[k].indexOf(w) >= 0; }); });
    if (!qw.length) return { qw: qw, res: [] };
    var M = D.map(function () { return []; }), df = qw.map(function () { return 0; });
    D.forEach(function (d, di) {
      qw.forEach(function (w, wi) {
        var t = best(w, d.tw), n = best(w, d.nw), b = best(w, d.bw), m = Math.max(t * 3, n * 1.6) + b;
        M[di][wi] = m; if (m > 0) df[wi]++;
      });
    });
    var idf = df.map(function (f) { return Math.log(1 + D.length / (1 + f)); }), totIdf = idf.reduce(function (a, b) { return a + b; }, 0);
    var res = D.map(function (d, di) {
      var sc = 0, cov = 0;
      qw.forEach(function (w, wi) { if (M[di][wi] > 0) { sc += idf[wi] * M[di][wi]; cov += idf[wi]; } });
      if (subjHint && d.s.key === subjHint) sc *= 1.3;
      var tm = qw.some(function (w, wi) { return M[di][wi] >= 2.1; });
      return { d: d, sc: sc, cov: totIdf ? cov / totIdf : 0, tm: tm };
    }).filter(function (r) { return r.sc > 0; }).sort(function (a, b) { return b.sc - a.sc; });
    return { qw: qw, res: res };
  }

  // ---------- cevap üreticiler ----------
  function src(S, T) {
    var ic = window.IC && IC.has(S.key) ? IC.svg(S.key, 18) : S.emoji;
    return '<span class="src" style="--c:' + S.color + '">' + ic + "<span>" + h(S.name) + " › " + h(T.name) + "</span></span>";
  }
  function lessonMsg(d, intro, hint) {
    var L = d.L;
    var msg = {
      html: (intro ? "<p>" + intro + "</p>" : "") + src(d.s, d.t) + "<h4>" + L.h + "</h4><div>" + fmt(L.x) + "</div>" + (L.ex ? '<div class="ex"><b>Örnek:</b> ' + fmt(L.ex) + "</div>" : "") + (L.tip ? '<span class="tip">💡 ' + fmt(L.tip) + "</span>" : ""),
      say: plain(L.h + ". " + L.x + (L.ex ? ". Örnek: " + L.ex : "") + (L.tip ? ". " + L.tip : "")),
      acts: topicActs(d.s, d.t)
    };
    if (window.ZG && ZG.has(d.s.key, d.t.key)) msg.rich = { s: d.s.key, t: d.t.key, i: d.i >= 0 ? d.i : null, hint: hint || L.h };
    return msg;
  }
  function topicActs(S, T) {
    var a = [{ l: "📖 Konuyu aç", act: "topic", d: { s: S.key, t: T.key } }];
    if (((window.TOPIC_VIDEOS || {})[T.key] || []).length) a.push({ l: "🎬 Video izle", act: "topicVideo", d: { s: S.key, t: T.key } });
    if ((T.qs || []).length) a.push({ l: "📝 Bana soru sor", act: "chatQuiz", d: { s: S.key, t: T.key } });
    return a;
  }
  function quizMsg(S, T, q) {
    if (!q) {
      var pool = [];
      if (T) pool = T.qs.map(function (x) { return { s: S, t: T, q: x }; });
      else A.SUBJ.forEach(function (s) { if (S && s !== S) return; s.topics.forEach(function (t) { t.qs.forEach(function (x) { if (!x.p) pool.push({ s: s, t: t, q: x }); }); }); });
      if (!pool.length) return { html: "Bu konuda soru bulamadım 😕" };
      var pick = A.rnd(pool); S = pick.s; T = pick.t; q = pick.q;
    }
    var P = A.prep(q);
    return { quiz: { P: P, S: S, T: T, ans: null }, say: plain((q.p ? q.p + ". " : "") + q.q + ". " + P.opts.map(function (o, j) { return "ABCD"[j] + ") " + o.x; }).join(". ")) };
  }
  function calcMsg(title, result, steps, tip, rich) {
    var m = { html: "<div>" + title + '</div><div class="calc">' + result + "</div>" + (steps ? '<div class="steps">' + steps + "</div>" : "") + (tip ? '<span class="tip">💡 ' + tip + "</span>" : ""), say: plain(title + " " + result + ". " + (steps || "")) };
    if (rich && window.ZG && ZG.has(rich.s, rich.t)) m.rich = rich;
    return m;
  }

  // Matematik işlemi
  function parseExpr(s) {
    var i = 0;
    function num() { var m = /^\d+/.exec(s.slice(i)); if (!m) throw 0; i += m[0].length; return +m[0]; }
    function factor() { if (s[i] === "(") { i++; var v = expr(); if (s[i] !== ")") throw 0; i++; return v; } if (s[i] === "-") { i++; return -factor(); } return num(); }
    function term() { var v = factor(); while (s[i] === "*" || s[i] === "/") { var op = s[i++], r = factor(); if (op === "*") v *= r; else { if (r === 0) throw "zero"; v /= r; } } return v; }
    function expr() { var v = term(); while (s[i] === "+" || s[i] === "-") { var op = s[i++], r = term(); v = op === "+" ? v + r : v - r; } return v; }
    var v = expr(); if (i !== s.length) throw 0; return v;
  }
  function places(a) { var s = String(a), out = []; for (var i = 0; i < s.length; i++) { var d = +s[i]; if (d) out.push(d * Math.pow(10, s.length - 1 - i)); } return out; }
  function mathIntent(raw) {
    var s = low(raw).replace(/(\d)\.(?=\d{3}(?!\d))/g, "$1");
    s = s.replace(/(\d)\s*[x×]\s*(?=\d)/g, "$1*").replace(W("çarpı|kere|defa"), "$1*").replace(/÷/g, "/").replace(W("bölü"), "$1/").replace(W("artı"), "$1+").replace(W("eksi"), "$1-").replace(/[−–]/g, "-");
    s = s.replace(W("kaç eder|kaçtır|kaç|nedir|eder|sonucu|sonuç|işleminin|işlemini|işlemi|hesapla|bul|yap|çöz|lütfen|puhu"), "$1 ").replace(/[=?!.,]/g, " ");
    var e = s.replace(/\s+/g, "");
    if (!/^[\d+\-*/()]+$/.test(e) || !/\d/.test(e) || !/\d[+\-*/(]|\)/.test(e)) return null;
    // kesirlerle toplama/çıkarma: 3/4+1/4
    var fm = /^(\d+)\/(\d+)([+\-])(\d+)\/(\d+)$/.exec(e);
    if (fm) {
      var a = +fm[1], b = +fm[2], op = fm[3], c = +fm[4], d = +fm[5];
      if (!b || !d) return calcMsg("Payda sıfır olamaz! 🙂", "—");
      var gcd = function (x, y) { return y ? gcd(y, x % y) : x; }, L = b * d / gcd(b, d), na = a * L / b, nc = c * L / d, r = op === "+" ? na + nc : na - nc;
      var steps = b === d ? "Paydalar eşit olduğu için <b>paylar " + (op === "+" ? "toplanır" : "çıkarılır") + "</b>, payda aynen yazılır: " + fmt("[[" + a + "/" + b + "]]") + " " + op + " " + fmt("[[" + c + "/" + d + "]]") + " = " + fmt("[[" + r + "/" + b + "]]") :
        "Paydalar farklı. Önce paydaları eşitleriz (" + L + "): " + fmt("[[" + na + "/" + L + "]]") + " " + op + " " + fmt("[[" + nc + "/" + L + "]]") + " = " + fmt("[[" + r + "/" + L + "]]");
      var g = gcd(Math.abs(r), L), res = r === 0 ? "0" : fmt("[[" + r + "/" + L + "]]") + (g > 1 && r % L !== 0 ? " = " + fmt("[[" + r / g + "/" + L / g + "]]") : "") + (r % L === 0 ? " = " + r / L + " bütün" : "");
      return calcMsg("Kesir işlemi: " + fmt("[[" + a + "/" + b + "]]") + " " + op + " " + fmt("[[" + c + "/" + d + "]]"), res, steps, b === d ? "4. sınıfta paydaları eşit kesirlerle toplama ve çıkarma yaparız." : "Paydaları farklı kesirlerle işlem 5. sınıfta ayrıntılı işlenir.", { s: "mat", t: "m5", i: 0 });
    }
    var v;
    try { v = parseExpr(e); } catch (err) { if (err === "zero") return calcMsg("Bir sayı <b>sıfıra bölünemez</b>! 🙅", "Tanımsız", "", "0'ı herhangi bir sayıya bölersek sonuç 0'dır; ama bir sayıyı 0'a bölemeyiz."); return null; }
    var bm = /^(\d+)([+\-*/])(\d+)$/.exec(e);
    if (!bm) return calcMsg("İşlemin sonucu:", dec(v), "", "<b>İşlem önceliği:</b> önce parantez içi, sonra çarpma ve bölme, en son toplama ve çıkarma yapılır.");
    var x = +bm[1], y = +bm[3], o = bm[2];
    if (o === "+") return calcMsg(N(x) + " + " + N(y) + " =", N(v), "Sağlama: " + N(v) + " − " + N(y) + " = " + N(x) + " ✔", "Toplarken birler basamağından başla; 10'u geçince <b>elde</b> bir sonraki basamağa eklenir.", { s: "mat", t: "m2", i: 0 });
    if (o === "-") return calcMsg(N(x) + " − " + N(y) + " =", N(v), v >= 0 ? "Sağlama: " + N(v) + " + " + N(y) + " = " + N(x) + " ✔" : "Küçük sayıdan büyük sayıyı çıkarınca sonuç sıfırdan küçük (eksi) olur. Bunu ileriki sınıflarda öğreneceksin.", "Üstteki rakam küçükse yanındaki basamaktan <b>onluk bozarız</b>.", { s: "mat", t: "m2", i: 0 });
    if (o === "*") {
      var st;
      if (y === 10 || y === 100 || y === 1000 || x === 10 || x === 100 || x === 1000) { var z = Math.max(x, y) >= 10 && [10, 100, 1000].indexOf(y) >= 0 ? y : x, other = z === y ? x : y; st = N(other) + " sayısının sağına " + (String(z).length - 1) + " tane sıfır ekleriz → " + N(v); }
      else {
        var a1 = x, b1 = y; if (b1 >= 10 && a1 < 10) { a1 = y; b1 = x; }
        if (b1 < 10 && a1 >= 10) { var ps = places(a1); st = N(a1) + " × " + b1 + " = " + ps.map(function (p) { return "(" + N(p) + " × " + b1 + ")"; }).join(" + ") + " = " + ps.map(function (p) { return N(p * b1); }).join(" + ") + " = " + N(v); }
        else if (b1 >= 10) { var t = b1 - b1 % 10, u = b1 % 10; st = N(a1) + " × " + N(b1) + " = (" + N(a1) + " × " + N(t) + ")" + (u ? " + (" + N(a1) + " × " + u + ")" : "") + " = " + N(a1 * t) + (u ? " + " + N(a1 * u) : "") + " = " + N(v); }
        else st = x + " tane " + y + " = " + Array(x + 1).join(y + " + ").replace(/ \+ $/, "") + " = " + v;
      }
      return calcMsg(N(x) + " × " + N(y) + " =", N(v), st, "Çarpmada sayıların yeri değişse de sonuç değişmez: " + N(x) + " × " + N(y) + " = " + N(y) + " × " + N(x), { s: "mat", t: "m3", i: 0 });
    }
    var q = Math.floor(x / y), r = x % y;
    return calcMsg(N(x) + " ÷ " + N(y) + " =", N(q) + (r ? ' <small>(kalan ' + N(r) + ")</small>" : ""),
      "Bölünen: " + N(x) + " · Bölen: " + N(y) + " · Bölüm: " + N(q) + " · Kalan: " + N(r) + "<br>Sağlama: " + N(y) + " × " + N(q) + (r ? " + " + N(r) : "") + " = " + N(x) + " ✔",
      r ? "Kalan her zaman bölenden küçük olmalıdır (" + N(r) + " < " + N(y) + ")." : [10, 100, 1000].indexOf(y) >= 0 ? "10, 100, 1000'e bölerken sondan o kadar sıfır sileriz." : "Kalan 0 olduğu için " + N(x) + ", " + N(y) + "'e tam bölünür.", { s: "mat", t: "m4", i: 0 });
  }

  // Birim çevirme
  var UNITS = [
    { f: "uzunluk", u: { mm: 1, cm: 10, m: 1000, km: 1e6 }, n: { mm: ["mm", "milimetre"], cm: ["cm", "santimetre", "santim"], m: ["m", "metre"], km: ["km", "kilometre"] } },
    { f: "kütle", u: { g: 1, kg: 1000, ton: 1e6 }, n: { g: ["g", "gr", "gram"], kg: ["kg", "kilogram", "kilo"], ton: ["ton"] } },
    { f: "sıvı", u: { mL: 1, L: 1000 }, n: { mL: ["ml", "mililitre"], L: ["l", "lt", "litre"] } },
    { f: "zaman", u: { saniye: 1, dakika: 60, saat: 3600, gün: 86400, hafta: 604800 }, n: { saniye: ["sn", "saniye"], dakika: ["dk", "dakika"], saat: ["saat"], gün: ["gün"], hafta: ["hafta"] } },
    { f: "takvim", u: { ay: 1, yıl: 12 }, n: { ay: ["ay"], yıl: ["yıl", "sene"] } }
  ];
  var UNAMES = [];
  UNITS.forEach(function (F) { Object.keys(F.n).forEach(function (u) { F.n[u].forEach(function (nm) { UNAMES.push({ nm: nm, u: u, F: F }); }); }); });
  UNAMES.sort(function (a, b) { return b.nm.length - a.nm.length; });
  function unitOf(tok) { for (var i = 0; i < UNAMES.length; i++) { var x = UNAMES[i]; if (x.nm.length <= 3 ? tok === x.nm : tok.indexOf(x.nm) === 0) return x; } return null; }
  var SPECIAL = { "yıl>gün": [365, "1 yıl = 365 gün (artık yıllarda 366 gün)"], "yıl>hafta": [52, "1 yıl yaklaşık 52 haftadır"], "ay>gün": [30, "Ayların çoğu 30 ya da 31 gündür (şubat 28 veya 29)"], "ay>hafta": [4, "1 ay yaklaşık 4 haftadır"] };
  function unitIntent(raw) {
    var toks = low(raw).replace(/(\d)[.](?=\d{3}(?!\d))/g, "$1").replace(/(\d),(\d)/g, "$1.$2").replace(/(\d)([a-zçğıöşü])/g, "$1 $2").replace(/['’][a-zçğıöşü]+/g, "").replace(/[^a-zçğıöşü0-9.\s]/g, " ").split(/\s+/).filter(Boolean);
    var pairsU = [], target = null;
    for (var i = 0; i < toks.length; i++) {
      var U = unitOf(toks[i]); if (!U) continue;
      var prev = toks[i - 1];
      if (prev && /^\d+(\.\d+)?$/.test(prev)) pairsU.push({ v: +prev, U: U });
      else if (prev && fromWords([prev]) != null) pairsU.push({ v: fromWords([prev]), U: U });
      else target = U;
    }
    if (!pairsU.length || !target) return null;
    var F = pairsU[0].U.F, sp = null;
    if (pairsU.some(function (p) { return p.U.F !== F; })) return null;
    if (target.F !== F) { sp = SPECIAL[pairsU[0].U.u + ">" + target.u]; if (!sp || pairsU.length > 1) return null; }
    var from = pairsU.map(function (p) { return N(p.v) + " " + p.U.u; }).join(" ");
    if (sp) { var r0 = pairsU[0].v * sp[0]; return calcMsg(from + " kaç " + target.u + "?", "≈ " + dec(r0) + " " + target.u, pairsU[0].v + " × " + sp[0] + " = " + dec(r0), sp[1]); }
    var base = 0; pairsU.forEach(function (p) { base += p.v * F.u[p.U.u]; });
    var res = base / F.u[target.u], steps = pairsU.map(function (p) {
      var ratio = F.u[p.U.u] / F.u[target.u];
      if (p.U.u === target.u) return N(p.v) + " " + target.u;
      return ratio >= 1 ? "1 " + p.U.u + " = " + N(ratio) + " " + target.u + " → " + N(p.v) + " × " + N(ratio) + " = " + dec(p.v * ratio) + " " + target.u
        : "1 " + target.u + " = " + N(1 / ratio) + " " + p.U.u + " → " + N(p.v) + " ÷ " + N(1 / ratio) + " = " + dec(p.v * ratio) + " " + target.u;
    }).join("<br>");
    if (pairsU.length > 1) steps += "<br>Toplam: " + dec(res) + " " + target.u;
    var tip = { uzunluk: "km → m → cm → mm: büyük birimden küçüğe giderken çarparız, küçükten büyüğe giderken böleriz.", kütle: "1 kg = 1000 g, 1 ton = 1000 kg. Yarım kilogram = 500 g.", sıvı: "1 litre = 1000 mililitre. Yarım litre = 500 mL.", zaman: "1 saat = 60 dakika, 1 dakika = 60 saniye, 1 gün = 24 saat, 1 hafta = 7 gün.", takvim: "1 yıl = 12 ay = 52 hafta = 365 gün." }[F.f];
    return calcMsg(from + " kaç " + target.u + "?", dec(res) + " " + target.u, steps, tip, F.f === "zaman" || F.f === "takvim" ? { s: "mat", t: "m6", i: 0 } : null);
  }

  // "352 847" gibi boşluklu yazılan sayıyı birleştirir
  function birlesik(s) { return String(s).replace(/(^|[^\d.,])(\d{1,3}(?: \d{3})+)(?![\d.,])/g, function (_, a, b) { return a + b.replace(/ /g, ""); }); }
  function numIn(s) { var m = /(\d[\d.]*)/.exec(birlesik(s).replace(/(\d)\.(?=\d{3}(?!\d))/g, "$1")); return m ? +m[1].replace(/\./g, "") : null; }
  function roundIntent(t) {
    var m = /(onluğ|yüzlüğ|binliğ|onluk|yüzlük|binlik)/.exec(t); if (!m || !/yuvarla|yakın/.test(t)) return null;
    var n = numIn(t); if (n == null) return null;
    var p = /^on/.test(m[1]) ? 10 : /^yüz/.test(m[1]) ? 100 : 1000, nm = p === 10 ? "onluğa" : p === 100 ? "yüzlüğe" : "binliğe";
    var look = Math.floor(n / (p / 10)) % 10, r = Math.round(n / p) * p, pn = p === 10 ? "birler" : p === 100 ? "onlar" : "yüzler";
    return calcMsg(N(n) + " en yakın " + nm + " yuvarlanınca:", N(r), "Bakacağımız basamak <b>" + pn + "</b> basamağı: <b>" + look + "</b>. " + (look >= 5 ? "5 veya daha büyük olduğu için <b>yukarı</b> yuvarlarız." : "5'ten küçük olduğu için <b>aşağı</b> yuvarlarız."), "0, 1, 2, 3, 4 → aşağı; 5, 6, 7, 8, 9 → yukarı yuvarlanır.");
  }
  function readIntent(t) {
    if (/okunuş|okunur|yazıyla|oku\b|nasıl yazılır/.test(t)) { var n = numIn(t); if (n != null && n < 1e12) return calcMsg(N(n) + " sayısının okunuşu:", toWords(n), "", "Sayıları okurken sağdan sola üçerli bölüklere ayırırız: birler, binler, milyonlar bölüğü."); }
    if (/rakamla|sayıyla|rakam ile/.test(t)) {
      var ws = low(t).replace(/[^a-zçğıöşü\s]/g, " ").split(/\s+/).filter(function (w) { return WNUM[w] != null || /^(yüz|bin|milyon)$/.test(w); });
      var v = fromWords(ws); if (v != null) return calcMsg('"' + h(ws.join(" ")) + '" rakamla:', N(v));
    }
    return null;
  }
  function placeIntent(t) {
    if (!/basamak|sayı değeri/.test(t)) return null;
    var nums = (birlesik(t).replace(/(\d)\.(?=\d{3}(?!\d))/g, "$1").match(/\d+/g) || []).map(Number);
    if (!nums.length) return null;
    var n = nums[0], s = String(n), dig = nums.length > 1 && nums[1] < 10 ? nums[1] : null, rows = [];
    for (var i = 0; i < s.length; i++) { var d = +s[i], pos = s.length - 1 - i; if (dig == null || d === dig) rows.push("<b>" + d + "</b> → " + PLACES[pos] + " basamağı · basamak değeri: <b>" + N(d * Math.pow(10, pos)) + "</b>"); }
    if (!rows.length) return calcMsg(N(n) + " sayısında " + dig + " rakamı yok 🙂", "—");
    return calcMsg(N(n) + " sayısının basamakları:", rows.length === 1 ? rows[0].replace(/.*: /, "") : N(n), rows.join("<br>"), "<b>Sayı değeri</b> rakamın kendisidir; <b>basamak değeri</b> ise bulunduğu basamağa göre değeridir.", { s: "mat", t: "m1", i: 1 });
  }
  function oddIntent(t) {
    if (!W("tek|çift", "").test(t)) return null; var n = numIn(t); if (n == null) return null;
    var even = n % 2 === 0;
    return calcMsg(N(n) + " sayısı:", even ? "Çift sayı" : "Tek sayı", "Birler basamağındaki rakam <b>" + (n % 10) + "</b>. " + (even ? "0, 2, 4, 6, 8 ile biten sayılar çifttir." : "1, 3, 5, 7, 9 ile biten sayılar tektir."));
  }
  var FRW = { yarı: [1, 2], çeyre: [1, 4] };
  function fracOfIntent(raw) {
    var t = low(raw).replace(/(\d)\.(?=\d{3}(?!\d))/g, "$1"), n, a, b, m;
    if ((m = /(\d+)\s*['’]?\s*[a-zçğıöşü]*\s+(\d+)\s*\/\s*(\d+)/.exec(t))) { n = +m[1]; a = +m[2]; b = +m[3]; }
    else if ((m = /(\d+)\s*['’]?\s*[a-zçğıöşü]*\s+(yarı|çeyre)/.exec(t))) { n = +m[1]; a = FRW[m[2]][0]; b = FRW[m[2]][1]; }
    else if ((m = /(\d+)\s*['’]?\s*[a-zçğıöşü]*\s+(iki|üç|dört|beş|altı|yedi|sekiz|dokuz|on)(?:te|ta|de|da)\s+(bir|iki|üç|dört|beş|altı|yedi|sekiz|dokuz)/.exec(t))) { n = +m[1]; b = WNUM[m[2]]; a = WNUM[m[3]]; }
    else return null;
    if (!b) return null;
    var part = n / b, res = part * a;
    return calcMsg(N(n) + " sayısının " + fmt("[[" + a + "/" + b + "]]") + " kadarı:", dec(res), "1) Bütünü paydaya böleriz: " + N(n) + " ÷ " + b + " = " + dec(part) + (a > 1 ? "<br>2) Sonucu payla çarparız: " + dec(part) + " × " + a + " = " + dec(res) : ""), n % b ? "Bu sayı " + b + "'e tam bölünmüyor; 4. sınıf sorularında genelde tam bölünen sayılar seçilir." : "Bir çokluğun kesrini bulmak için önce paydaya böl, sonra payla çarp.", { s: "mat", t: "m5", i: 3, hint: "şerit" });
  }
  function dictIntent(raw) {
    var t = low(raw).replace(/[?!.]/g, " ").replace(/\s+/g, " ").trim();
    var m, w;
    if ((m = /^(.+?)\s*(?:kelimesinin|sözcüğünün)?\s*eş ?anlam/.exec(t)) || (m = /eş ?anlamlısı\s+(.+)/.exec(t))) {
      w = m[1].replace(/['’][a-zçğıöşü]*$/, "").replace(/\b(kelimesinin|sözcüğünün)\b/g, "").trim(); var r = lookup(ES, w);
      return { html: r.length ? "<b>" + h(w) + "</b> kelimesinin eş anlamlısı: <b>" + h(r.join(", ")) + "</b> 🟰" : "<b>" + h(w) + "</b> için sözlüğümde eş anlamlı bulamadım 😕 Eş anlamlı kelimeler <b>yazılışı farklı, anlamı aynı</b> olan kelimelerdir. Örnek: siyah – kara.", acts: [{ l: "📖 Eş ve Zıt Anlam konusu", act: "topic", d: { s: "tr", t: "t2" } }] };
    }
    if ((m = /^(.+?)\s*(?:kelimesinin|sözcüğünün)?\s*(zıt|karşıt) ?anlam/.exec(t))) {
      w = m[1].replace(/['’][a-zçğıöşü]*$/, "").replace(/\b(kelimesinin|sözcüğünün)\b/g, "").trim(); var z = lookup(ZIT, w);
      return { html: z.length ? "<b>" + h(w) + "</b> kelimesinin zıt anlamlısı: <b>" + h(z.join(", ")) + "</b> ↔️" : "<b>" + h(w) + "</b> için sözlüğümde zıt anlamlı bulamadım 😕 Zıt anlamlı kelimeler <b>anlamca birbirinin karşıtı</b> olan kelimelerdir. Örnek: uzun – kısa.", acts: [{ l: "📖 Eş ve Zıt Anlam konusu", act: "topic", d: { s: "tr", t: "t2" } }] };
    }
    if ((m = /^(.+?)['’]?\s*(?:nın|nin|nun|nün|ın|in|un|ün)?\s*ingilizce(?:si)?/.exec(t)) || (m = /ingilizce(?:de)?\s+(.+?)\s+(?:ne|nasıl)/.exec(t))) {
      w = m[1].replace(/['’].*$/, "").trim(); var e = lookup(EN.map(function (p) { return [p[1], p[0]]; }), w);
      if (!e.length) EN.forEach(function (p) { p[1].split(/[,;]\s*/).forEach(function (x) { if (x === w) e.push(p[0]); }); });
      if (e.length) return { html: "<b>" + h(w) + "</b> İngilizcede: <b>" + h(uniq(e).join(", ")) + "</b> 🇬🇧", say: uniq(e).join(", "), acts: [{ l: "📖 İngilizce konuları", act: "subject", d: { s: "ing" } }] };
    }
    if ((m = /^([a-z ]+?)\s*(?:ne demek|türkçesi|türkçe|anlamı|nedir)/.exec(t))) {
      w = m[1].trim(); var tr = EN.filter(function (p) { return p[0] === w; }).map(function (p) { return p[1]; });
      if (tr.length) return { html: "🇬🇧 <b>" + h(w) + "</b> = <b>" + h(tr.join("; ")) + "</b>", acts: [{ l: "📖 İngilizce konuları", act: "subject", d: { s: "ing" } }] };
    }
    return null;
  }
  var RIDDLES = [["Ben bir sayıyım. Beni 5 ile çarparsan 40 olurum. Ben kaçım?", "8 (çünkü 8 × 5 = 40)"], ["Hangi sayıyı 7'ye bölersen bölüm 6, kalan 3 olur?", "45 (7 × 6 + 3 = 45)"], ["Bir kutuda 3 düzine kalem var. Kaç kalem eder?", "36 (1 düzine = 12)"], ["Saat 9:00'da başlayan 45 dakikalık ders saat kaçta biter?", "9:45"], ["En küçük üç basamaklı çift sayı hangisidir?", "100"], ["Rakamları birbirinden farklı en büyük üç basamaklı sayı kaçtır?", "987"], ["Bir haftada kaç saat vardır?", "168 (7 × 24)"], ["Dört kenarı eşit, dört açısı dik olan şekil hangisidir?", "Kare"]];

  function smallTalk(t) {
    var nm = A.st().name ? ", " + h(A.st().name) : "";
    if (/^(merhaba|selam|günaydın|iyi akşamlar|iyi günler|hey|naber|nasılsın|selamlar|hi|hello)\b/.test(t) && t.split(" ").length <= 4) return { html: "Merhaba" + nm + "! 👋 Ben Puhu 🦉 Derslerle ilgili ne merak ediyorsan sor; konu anlatayım, işlem çözeyim ya da sana soru sorayım!" };
    if (/(teşekkür|sağ ?ol|eyvallah|çok iyi|harikasın|süpersin|tşk)/.test(t)) return { html: "Rica ederim" + nm + "! 🦉💜 Merak ettiğin başka bir şey olursa buradayım." };
    if (/(sen kimsin|adın ne|kimsin|sen nesin)/.test(t)) return { html: "Ben <b>Puhu</b>, bilge bir baykuşum 🦉 Uygulamadaki tüm konu anlatımlarını biliyorum. İnternete bağlanmadan; uygulamanın içindeki bilgilerden cevap veririm. Matematik işlemlerini adım adım çözer, birim çevirir, sayıları yuvarlar ve sana soru sorarım!" };
    if (/(sıkıldım|canım sıkıl|oyun oyna)/.test(t)) return { html: "O zaman biraz oyun oynayalım mı? 🎮 Oynarken de öğrenirsin!", acts: [{ l: "🎮 Oyunlara git", act: "games", d: {} }, { l: "🍕 Kesir Pizzacısı", act: "pzStart", d: {} }] };
    if (/(yoruldum|uykum|çok çalıştım)/.test(t)) return { html: "Aferin, çok çalışmışsın! 🌟 Beyin de dinlenmeye ihtiyaç duyar: 10 dakika mola ver, su iç, biraz hareket et. Sonra kaldığın yerden devam edersin. 💧🤸" };
    if (/(bilmece|bulmaca sor|şaka|fıkra)/.test(t)) { var r = A.rnd(RIDDLES); return { html: "🧩 <b>Matematik bilmecesi:</b> " + h(r[0]), reveal: r[1], say: r[0] }; }
    if (/(ne çalış|ne öğren|konu öner|nereden başla|ne yapayım)/.test(t)) {
      var st = A.st(), cand = [];
      A.SUBJ.forEach(function (S) { S.topics.forEach(function (T) { if (T.qs.length && !st.topics[S.key + "." + T.key]) cand.push({ S: S, T: T }); }); });
      var pick = A.shuffle(cand).slice(0, 3), wn = st.wrong.length;
      return { html: (wn ? "🔁 <b>" + wn + "</b> yanlış sorun tekrar bekliyor; önce onlara bakmak çok faydalı olur! " : "") + (pick.length ? "Henüz test çözmediğin konulardan önerilerim:" : "Tüm konularda test çözmüşsün, harika! 🏆 Bir deneme sınavına ne dersin?"), acts: (wn ? [{ l: "🔁 Yanlışlarım", act: "wrong", d: {} }] : []).concat(pick.map(function (p) { return { l: p.S.emoji + " " + p.T.name, act: "topic", d: { s: p.S.key, t: p.T.key } }; })).concat(pick.length ? [] : [{ l: "🏆 Deneme Sınavı", act: "exams", d: {} }]) };
    }
    if (/(sorusu sor|soru sor|soruları sor|soru ver|beni dene|test et|bana soru|sınav yap|soru çöz)/.test(t)) {
      var sk = null; Object.keys(SUBJ_WORDS).forEach(function (k) { if (SUBJ_WORDS[k].some(function (w) { return t.indexOf(w) >= 0; })) sk = k; });
      return quizMsg(sk ? A.subj(sk) : null, null);
    }
    return null;
  }

  // ---------- kavram sözlüğü ----------
  function deacc(x) { return low(x).replace(/â/g, "a").replace(/î/g, "i").replace(/û/g, "u"); }
  function rawToks(x) { return deacc(plain(x)).replace(/['’]/g, " ").replace(/[^a-zçğıöşü0-9]+/g, " ").trim().split(" ").filter(Boolean); }
  var KAV = null;
  function kavramlar() {
    if (KAV) return KAV; KAV = [];
    (window.KAVRAMLAR || []).forEach(function (k) {
      var S = A.subj(k[0]), T = S && A.topic(k[0], k[1]); if (!S || !T) return;
      var names = [k[2]].concat(k[3] ? k[3].split("|") : []).map(function (n) { return rawToks(n); }).filter(function (a) { return a.length && a.join("").length >= 3; });
      KAV.push({ S: S, T: T, name: k[2], d: k[4], ex: k[5], names: names });
    });
    return KAV;
  }
  function wordHit(qw, aw) { return qw === aw || (aw.length >= 3 && qw.indexOf(aw) === 0 && qw.length - aw.length <= 5 && !(aw === "nokta" && qw.indexOf("noktala") === 0)); }
  function findKavram(q) {
    var qt = rawToks(q), best = null, bestLen = 0;
    kavramlar().forEach(function (K) {
      K.names.forEach(function (aw) {
        for (var i = 0; i + aw.length <= qt.length; i++) {
          var ok = true; for (var j = 0; j < aw.length && ok; j++) ok = wordHit(qt[i + j], aw[j]);
          var len = aw.join(" ").length;
          if (ok && len > bestLen) { best = K; bestLen = len; }
        }
      });
    });
    return best;
  }
  // iki metin aynı şeyi mi söylüyor? (ortak kelime oranı)
  function overlap(a, b) {
    var A = {}, n = 0, m = 0;
    rawToks(a).forEach(function (w) { if (w.length > 2) A[w] = 1; });
    rawToks(b).forEach(function (w) { if (w.length > 2) { m++; if (A[w]) n++; } });
    var k = Object.keys(A).length; return k && m ? n / Math.min(k, m) : 0;
  }
  function findKavrams(q) {
    var qt = rawToks(q), hits = [];
    kavramlar().forEach(function (K) {
      var best = 0;
      K.names.forEach(function (aw) {
        for (var i = 0; i + aw.length <= qt.length; i++) {
          var ok = true; for (var j = 0; j < aw.length && ok; j++) ok = wordHit(qt[i + j], aw[j]);
          if (ok) best = Math.max(best, aw.join(" ").length);
        }
      });
      if (best) hits.push({ K: K, n: best });
    });
    return hits.sort(function (a, b) { return b.n - a.n; }).map(function (x) { return x.K; });
  }
  // "X ile Y farkı" → iki kavramı (ya da iki anlatım bölümünü) yan yana göster
  function farkIntent(q, t) {
    if (!/fark/.test(t) || !/\s(ile|ve|arasındaki|arasında)\s/.test(t)) return null;
    var qf = q.replace(/fark\S*/gi, " "), Ks = findKavrams(qf);
    if (Ks[0] && /fark/i.test(Ks[0].name)) return kavramMsg(Ks[0], q);
    var K2 = Ks[0] && Ks.filter(function (x) { return x !== Ks[0] && x.S === Ks[0].S; })[0];
    if (K2) return farkMsg(Ks[0], K2);
    var L = search(qf).res.filter(function (x) { return x.d.k === "L" && x.d.i >= 0 && x.cov >= 0.3; });
    var a = L[0], b = a && L.filter(function (x) { return x.d.t === a.d.t && x.d.i !== a.d.i; })[0];
    if (!b) return null;
    var asK = function (x) { return { name: plain(x.d.L.h).replace(/^[^A-Za-zÇĞİÖŞÜçğıöşü]+/, ""), d: x.d.L.x, ex: x.d.L.ex, S: x.d.s, T: x.d.t }; };
    return farkMsg(asK(a), asK(b));
  }
  function farkMsg(K1, K2) {
    var one = function (K) { return '<div class="ex"><b>📒 ' + h(K.name) + ":</b> " + fmt(K.d) + (K.ex ? "<br><i>Örnek: " + fmt(K.ex) + "</i>" : "") + "</div>"; };
    var m = {
      html: "İkisini yan yana koyalım 🦉" + src(K1.S, K1.T) + one(K1) + one(K2),
      say: plain(K1.name + ". " + K1.d + " " + K2.name + ". " + K2.d),
      acts: topicActs(K1.S, K1.T)
    };
    if (window.ZG && ZG.has(K1.S.key, K1.T.key)) m.rich = { s: K1.S.key, t: K1.T.key, i: null, hint: K1.name + " " + K2.name };
    return m;
  }
  function kavramMsg(K, q) {
    var refs = bookRefs(K.name + " " + q, K.S.key);
    var lesson = search(K.name).res.filter(function (x) { return x.d.k === "L" && x.d.i >= 0 && x.d.t === K.T; })[0];
    var tip = lesson && lesson.d.L.tip && overlap(K.d, lesson.d.L.tip) < 0.6 ? lesson.d.L.tip : "";
    var m = {
      html: src(K.S, K.T) + "<h4>📒 " + h(K.name) + "</h4><div>" + fmt(K.d) + "</div>" + (K.ex ? '<div class="ex"><b>Örnek:</b> ' + fmt(K.ex) + "</div>" : "") + (tip ? '<span class="tip">💡 ' + fmt(tip) + "</span>" : ""),
      say: K.name + ". " + K.d + (K.ex ? " Örnek: " + K.ex : "") + (tip ? " " + plain(tip) : ""),
      acts: topicActs(K.S, K.T),
      more: (lesson ? [{ l: "📖 Konu anlatımı: " + plain(lesson.d.L.h), act: "chatDoc", d: { s: lesson.d.s.key, t: lesson.d.t.key, i: lesson.d.i } }] : []).concat(refs)
    };
    if (window.ZG && ZG.has(K.S.key, K.T.key)) m.rich = { s: K.S.key, t: K.T.key, i: lesson ? lesson.d.i : null, hint: K.name + " " + q };
    return m;
  }

  // ---------- MEB kitaplarında sayfa bulma (dizin yalnızca sayfa numarası içerir) ----------
  function bstem(w) { return w.length >= 8 ? w.slice(0, 7) : w.slice(0, 6); }
  function candStems(w) {
    var c = [bstem(w), w.slice(0, 6)], soft = { "ğ": "k", "b": "p", "c": "ç", "d": "t" }, l = w.length > 4 ? w.charAt(w.length - 2) : "";
    if (w.length >= 5 && soft[w.charAt(w.length - 1)]) c.push(w.slice(0, -1) + soft[w.charAt(w.length - 1)]);
    for (var i = 4; i < Math.min(w.length, 7); i++) if (soft[w.charAt(i)]) c.push(w.slice(0, i) + soft[w.charAt(i)]);
    return uniq(c.filter(function (x) { return x.length >= 4; }));
  }
  function bookRefs(q, sk) {
    var IX = window.MEB_INDEX, BK = window.MEB_WORKBOOKS;
    if (!IX && A.need) A.need("mebdizin"); // henüz yüklenmediyse yükle; bu cevapta kitap önerisi çıkmaz
    if (!IX || !BK) return [];
    var ws = uniq(words(q)).filter(function (w) { return w.length >= 4; }); if (!ws.length) return [];
    var out = [];
    BK.forEach(function (b) {
      if (sk && b.s !== sk) return;
      var I = IX[b.id]; if (!I) return;
      var score = {}, hits = {}, lists = [];
      ws.forEach(function (w) {
        var pages = {};
        candStems(w).forEach(function (st) { if (I[st]) I[st].split(",").forEach(function (p) { pages[p] = 1; }); });
        var keys = Object.keys(pages); if (!keys.length) return;
        var wt = 1 / Math.log(2 + keys.length); lists.push(pages);
        keys.forEach(function (p) { score[p] = (score[p] || 0) + wt; hits[p] = (hits[p] || 0) + 1; });
      });
      var need = Math.max(1, Math.ceil(ws.length * 0.6)), bestP = null, bestS = 0, bestRun = 0;
      Object.keys(score).forEach(function (p) {
        if (hits[p] < need || +p < (b.units[0] ? b.units[0].start : 1)) return;
        var run = 1, n = +p; while (lists.every(function (L) { return L[n + run]; })) run++;
        var back = 0; while (lists.every(function (L) { return L[n - back - 1]; })) back++;
        var sc = score[p] + 0.05 * (run + back);
        if (sc > bestS || (sc === bestS && +p < +bestP)) { bestS = sc; bestP = String(n - back); bestRun = run + back; }
      });
      if (bestP) out.push({ b: b, p: +bestP, sc: bestS });
    });
    return out.sort(function (a, b) { return b.sc - a.sc; }).slice(0, 2).map(function (r) {
      return { l: "📚 MEB " + r.b.t.split(" (")[0] + " kitabı · s. " + r.p, act: "chatBook", d: { b: r.b.id, p: r.p } };
    });
  }

  function answer(q) {
    var t = low(q).trim();
    if (!t) return null;
    var r = smallTalk(t) || mathIntent(q) || unitIntent(q) || roundIntent(t) || readIntent(t) || placeIntent(t) || oddIntent(t) || fracOfIntent(q) || farkIntent(q, t) || dictIntent(q);
    if (r) return r;
    var K = findKavram(q);
    if (K) return kavramMsg(K, q);
    var G = gloss(), qw = uniq(words(q)), gl = null;
    qw.forEach(function (w) { if (gl) return; Object.keys(G).forEach(function (k) { if (!gl && (k === w || (k.indexOf(" ") < 0 && sim(k, w) >= 0.9))) gl = G[k]; }); });
    var S = search(q), L = S.res.filter(function (x) { return x.d.k === "L"; }), Q = S.res.filter(function (x) { return x.d.k === "Q"; });
    var bl = L[0], bq = Q[0];
    // sözlük cümlesi konu anlatımıyla aynı şeyi söylüyorsa tekrar etme
    if (gl && bl && overlap(gl.c, plain(bl.d.L.x)) >= 0.6) gl = null;
    var glHtml = gl ? '<span class="tip">📌 <b>' + h(gl.w) + "</b>: " + h(gl.c) + "</span>" : "";
    if (bq && bq.cov >= 0.7 && (!bl || bq.sc > bl.sc * 1.25 || bl.cov < 0.5)) {
      var qq = bq.d.q;
      return { more: bookRefs(q, bq.d.s.key), html: "Bununla ilgili bir soru biliyorum! 🦉" + src(bq.d.s, bq.d.t) + (qq.p ? '<div class="ex">' + fmt(qq.p) + "</div>" : "") + "<p><b>" + fmt(qq.q) + "</b></p><p>✅ Cevap: <b>" + fmt(qq.o[0]) + "</b></p>" + (qq.e ? '<span class="tip">💡 ' + fmt(qq.e) + "</span>" : "") + glHtml, say: plain(qq.q + ". Cevap: " + qq.o[0] + ". " + (qq.e || "")), acts: topicActs(bq.d.s, bq.d.t) };
    }
    if (bl && (bl.cov >= 0.5 || (bl.tm && bl.cov >= 0.3))) {
      var msg = lessonMsg(bl.d, gl ? "" : null, q);
      if (glHtml) msg.html = glHtml + msg.html;
      var more = L.slice(1).filter(function (x) { return x.d.i >= 0 && x.sc >= bl.sc * 0.7 && x.cov >= 0.5 && !(x.d.t === bl.d.t && x.d.i === bl.d.i); }).slice(0, 2);
      msg.more = more.map(function (x) { return { l: "👉 " + plain(x.d.L.h), act: "chatDoc", d: { s: x.d.s.key, t: x.d.t.key, i: x.d.i } }; }).concat(bookRefs(q, bl.d.s.key));
      return msg;
    }
    if (gl) return { html: glHtml.replace('class="tip"', 'class="ex"') + "<p>Bu kelime <b>" + h(gl.s) + "</b> dersiyle ilgili.</p>" };
    var refs = bookRefs(q);
    if (refs.length) return { html: "Bu konuyu uygulamadaki anlatımlarda bulamadım ama <b>MEB çalışma kitabında</b> geçiyor 📚 Aşağıdaki sayfayı açıp birlikte okuyabiliriz:", acts: refs };
    var sug = L.filter(function (x) { return x.d.i >= 0; }).slice(0, 3).map(function (x) { return { l: "🤔 " + plain(x.d.L.h), act: "chatDoc", d: { s: x.d.s.key, t: x.d.t.key, i: x.d.i } }; });
    return {
      html: "Hmm, bunu tam anlayamadım 🤔 " + (sug.length ? "Şunlardan birini mi soruyorsun?" : "Soruyu biraz farklı yazar mısın? Örneğin bir konu adı (<i>fosil nedir?</i>) ya da bir işlem (<i>125 × 4</i>) yazabilirsin."),
      acts: sug.length ? sug : [{ l: "📚 Dersler", act: "back", d: {} }]
    };
  }

  // ---------- görünüm ----------
  var SUGG = ["Dünya'nın katmanları", "Mıknatıs nedir?", "Basit elektrik devresi", "Kesir nedir?", "Maddenin hâlleri", "Açılar nelerdir?", "125 × 4", "456 ÷ 7", "3 km kaç metre?", "2 saat 15 dakika kaç dakika?", "3/8 + 2/8", "Besinler nelerdir?", "Ana fikir nasıl bulunur?", "Eş anlamlı kelimeler", "Millî Mücadele", "Elma İngilizcesi", "Bana fen sorusu sor", "Bir bilmece sor"];
  var CATS = [
    {
      k: "pop", l: "🌟 Popüler", items: [
        { q: "Dünya'nın katmanları", ic: "fen", r: 1 },
        { q: "Mıknatıs nedir?", ic: "fen", r: 1 },
        { q: "Kesir nedir?", ic: "mat", r: 1 },
        { q: "Basit elektrik devresi", ic: "fen", r: 1 },
        { q: "Açılar nelerdir?", ic: "mat", r: 1 },
        { q: "Bana fen sorusu sor", ic: "oyunlar", r: 0 }
      ]
    },
    {
      k: "fen", l: "🔬 Fen", items: [
        { q: "Dünya'nın katmanları", ic: "fen", r: 1 },
        { q: "Mıknatıs nedir?", ic: "fen", r: 1 },
        { q: "Maddenin hâlleri", ic: "fen", r: 1 },
        { q: "Basit elektrik devresi", ic: "fen", r: 1 },
        { q: "Besinler nelerdir?", ic: "fen", r: 1 },
        { q: "Işık kirliliği nedir?", ic: "fen", r: 1 }
      ]
    },
    {
      k: "mat", l: "🔢 Matematik", items: [
        { q: "Kesir nedir?", ic: "mat", r: 1 },
        { q: "Açılar nelerdir?", ic: "mat", r: 1 },
        { q: "352 847 basamak değeri", ic: "mat", r: 1 },
        { q: "125 × 4", ic: "mat", r: 1 },
        { q: "3/8 + 2/8", ic: "mat", r: 1 },
        { q: "2 saat 15 dakika kaç dakika?", ic: "mat", r: 1 }
      ]
    },
    {
      k: "dig", l: "📖 Diğer", items: [
        { q: "Ana fikir nasıl bulunur?", ic: "tr", r: 1 },
        { q: "Eş anlamlı kelimeler", ic: "tr", r: 1 },
        { q: "Noktalama işaretleri", ic: "tr", r: 1 },
        { q: "Millî Mücadele", ic: "sos", r: 0 },
        { q: "Pusula ile yön bulma", ic: "sos", r: 1 },
        { q: "Elma İngilizcesi", ic: "ing", r: 0 }
      ]
    },
    {
      k: "oyn", l: "🎲 Test & Bilmece", items: [
        { q: "Bana fen sorusu sor", ic: "fen", r: 0 },
        { q: "Bana matematik sorusu sor", ic: "mat", r: 0 },
        { q: "Bana Türkçe sorusu sor", ic: "tr", r: 0 },
        { q: "Bir bilmece sor", ic: "man", r: 0 },
        { q: "Ne çalışmalıyım?", ic: "takip", r: 0 },
        { q: "3 km kaç metre?", ic: "mat", r: 0 }
      ]
    }
  ];
  var curCat = "pop";
  function botAvatar(mood) {
    if (!mood && window.AV && AV.has()) return AV.svg(38);
    return A.owl(38, "", mood || "");
  }
  function actsHtml(acts, mi) {
    if (!acts || !acts.length) return "";
    return '<div class="msg-acts">' + acts.map(function (a) {
      var ds = Object.keys(a.d || {}).map(function (k) { return " data-" + k + '="' + h(a.d[k]) + '"'; }).join("");
      return '<button data-act="' + a.act + '"' + ds + ' data-m="' + mi + '">' + h(a.l) + "</button>";
    }).join("") + "</div>";
  }
  function msgHtml(m, i) {
    if (m.me) return '<div class="msg me">' + h(m.me) + "</div>";
    if (m.typing) return '<div class="bot-row">' + botAvatar() + '<div class="msg bot typing"><span></span><span></span><span></span></div></div>';
    var body = m.html || "", mood = "";
    if (m.quiz) {
      var Z = m.quiz, raw = Z.P.raw;
      if (Z.ans !== null) mood = Z.P.opts[Z.ans].c ? "happy" : "encourage";
      body = src(Z.S, Z.T) + (raw.p ? '<div class="ex">' + fmt(raw.p) + "</div>" : "") + "<p><b>" + fmt(raw.q) + "</b></p>" +
        '<div class="opts">' + Z.P.opts.map(function (o, j) {
          var cls = Z.ans === null ? "" : o.c ? "ok" : Z.ans === j ? "bad" : "dim";
          return '<button class="opt ' + cls + '" data-act="chatAns" data-m="' + i + '" data-j="' + j + '"' + (Z.ans !== null ? " disabled" : "") + '><span class="L">' + "ABCD"[j] + '</span><span class="ot">' + fmt(o.x) + "</span></button>";
        }).join("") + "</div>" +
        (Z.ans !== null ? '<div class="fb ' + (Z.P.opts[Z.ans].c ? "ok" : "bad") + '"><div><b>' + (Z.P.opts[Z.ans].c ? "Doğru! ⭐ +1" : "Olmadı, doğrusu işaretli 💚") + "</b>" + (raw.e ? "<p>" + fmt(raw.e) + "</p>" : "") + "</div></div>" : "");
      m.acts = Z.ans !== null ? [{ l: "➡️ Bir soru daha", act: "chatQuiz", d: { s: Z.S.key, t: Z.T.key } }, { l: "📖 Konuyu aç", act: "topic", d: { s: Z.S.key, t: Z.T.key } }] : null;
    }
    if (m.rich && window.ZG && ZG.has(m.rich.s, m.rich.t)) {
      var R = m.rich;
      body += ZG.chatFig(R.s, R.t, R.i, R.hint);
      if (m.richOpen) {
        body += '<button class="rich-tg on" data-act="chatRich" data-m="' + i + '">✨ Zengin anlatımı gizle ▴</button>' + ZG.chatFull(R.s, R.t, A.cur(), i);
      } else {
        body += ZG.chatFact(R.s, R.t) + '<button class="rich-tg" data-act="chatRich" data-m="' + i + '">✨ Zengin Anlatım: Özet, Sık Hatalar &amp; Sınav Sorusu ▾</button>';
      }
    }
    if (m.reveal) body += m.shown ? '<span class="tip">✅ Cevap: <b>' + h(m.reveal) + "</b></span>" : "";
    var acts = (m.acts || []).slice();
    if (m.reveal && !m.shown) acts.unshift({ l: "👀 Cevabı göster", act: "chatReveal", d: {} });
    if (m.say) acts.push({ l: "🔊 Dinle", act: "chatSpeak", d: {} });
    if (!m.quiz && m.html && A.talk) acts.push({ l: "🎬 Tahtada anlat", act: "chatTalk", d: {} });
    return '<div class="bot-row">' + botAvatar(mood) + '<div class="msg bot">' + body + actsHtml(acts, i) + actsHtml(m.more, i) + "</div></div>";
  }
  function sugIcon(s) {
    if (/[×÷+]|\d\/\d|yuvarla|kaç (metre|dakika)|Kesir|Açı|basamak/.test(s)) return "mat";
    if (/İngilizce/.test(s)) return "ing";
    if (/bilmece|soru sor/i.test(s)) return "oyunlar";
    if (/Millî|Atatürk|Pusula|yön/.test(s)) return "sos";
    if (/Sıfat|Ana fikir|zıt|Eş anlam|Noktalama|kelime/i.test(s)) return "tr";
    return "fen";
  }
  var PICKS = null;
  function vChat() {
    var nm = A.st().name, empty = !LOG.length;
    var catObj = CATS.filter(function (x) { return x.k === curCat; })[0] || CATS[0];
    var heroOwl = window.AV && AV.has() ? AV.svg(86, null, "bounce") : A.owl(86, "bounce", "happy");
    var welcome = '<div class="chat-hero chat-hero2"><div class="ch-glow">' + heroOwl + "</div>" +
      "<h2>Merhaba" + (nm ? " " + h(nm) : "") + "! 👋</h2>" +
      "<p>Ben <b>Puhu</b>! Konuları <b>etkileşimli şekillerle</b> anlatırım, işlemleri adım adım çözerim, istersen sana mini test de yaparım.</p>" +
      '<div class="ch-badges"><span class="chat-safe">🔒 İnternetsiz &amp; Güvenli</span><span class="chat-safe hi">✨ Şekilli Zengin Anlatım</span></div></div>' +
      '<button class="talk-cta talk-cta2" data-act="talk"><span class="tc-ic">' + (window.IC ? IC.svg("video", 42) : "🎬") + '</span><span><b>Puhu tahtada anlatsın</b><small>Sesli sor, Puhu yeşil tahtada çizerek anlatsın</small></span><i>▶</i></button>';
    var catTabs = '<div class="chat-cats">' + CATS.map(function (x) {
      return '<button class="' + (x.k === curCat ? "on" : "") + '" data-act="chatCat" data-k="' + x.k + '">' + x.l + "</button>";
    }).join("") + "</div>";
    var grid = '<div class="sug-h">Merak ettiğin bir konuya dokun</div>' + catTabs + '<div class="sug-grid sug-grid2">' + catObj.items.map(function (it) {
      var ic = window.IC && IC.has(it.ic) ? IC.svg(it.ic, 34) : "💡";
      return '<button data-act="chatAsk" data-q="' + h(it.q) + '"><span class="sg-top">' + ic + (it.r ? '<em class="sg-rich">✨ Şekilli</em>' : "") + "</span><b>" + h(it.q) + "</b></button>";
    }).join("") + "</div>";
    // Öneriler yalnızca yeni soru sorulunca değişir, her dokunuşta değil
    var nq = LOG.filter(function (m) { return m.me; }).length;
    if (!PICKS || PICKS.n !== nq) PICKS = { n: nq, l: A.shuffle(SUGG.slice()).slice(0, 5) };
    var picks = PICKS.l;
    var row = empty ? "" : '<div class="sug-row">' + picks.map(function (s) {
      var k = sugIcon(s), ic = window.IC && IC.has(k) ? IC.svg(k, 18) : "💡";
      return '<button data-act="chatAsk" data-q="' + h(s) + '">' + ic + "<span>" + h(s) + "</span></button>";
    }).join("") + "</div>";
    return A.header("💬 Puhu'ya Sor", COLOR, LOG.length ? '<button class="icon-btn emo" data-act="chatClear" aria-label="Sohbeti temizle">🧹</button>' : "") +
      '<main class="wrap chat2"><div class="chat" id="chat">' + (empty ? welcome + grid : LOG.map(msgHtml).join("")) + "</div></main>" +
      '<div class="chat-bar">' + row + "<div>" + (canMic() ? '<button class="mic' + (LISTENING ? " on" : "") + '" data-act="chatMic" aria-label="Sesli sor">🎤</button>' : "") +
      '<input id="chatIn" maxlength="200" placeholder="' + (canMic() ? "Yaz ya da 🎤 ile sor…" : "Sorunu yaz… (ör. Dünya'nın katmanları)") + '" autocomplete="off" enterkeyhint="send"><button class="send" data-act="chatSend" aria-label="Gönder">➤</button></div></div>';
  }
  function toBottom() { setTimeout(function () { window.scrollTo(0, document.body.scrollHeight); }, 30); }
  // Uzun (şekilli) cevapta sayfa sona değil sorunun başına gelir: çocuk cevabı baştan okusun
  function toAnswer() {
    setTimeout(function () {
      var q = document.querySelectorAll("#chat .msg.me"), b = q[q.length - 1], top = document.querySelector(".top"), y = b ? b.getBoundingClientRect().top + window.scrollY - (top ? top.getBoundingClientRect().bottom : 0) - 10 : 1e9;
      window.scrollTo(0, Math.min(y, document.body.scrollHeight));
    }, 30);
  }
  // Kaydırmalı kategori şeridinde seçili olan görünsün
  function catShow() { var b = document.querySelector(".chat-cats .on"), s = b && b.parentNode; if (s) s.scrollLeft = b.offsetLeft - s.offsetLeft - (s.clientWidth - b.offsetWidth) / 2; }
  function push(m) { LOG.push(m); if (LOG.length > 60) LOG.splice(0, LOG.length - 60); }
  var LISTENING = false, webRec = null;
  function canMic() {
    try { if (window.Android && Android.canListen) return !!Android.canListen(); } catch (e) { }
    return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  }
  function micState(on) { LISTENING = on; [].forEach.call(document.querySelectorAll(".chat-bar .mic, .talk-bar .mic"), function (b) { b.classList.toggle("on", on); }); }
  window.onSpeechState = function (s) { micState(s === "listening"); };
  window.onSpeech = function (t) { micState(false); if (A.talk && A.talk.active()) { A.talk.ask(t); return; } if (A.cur().name !== "chat") A.go({ name: "chat" }); ask(t, false, true); };
  window.onSpeechError = function (c) { micState(false); if (c === "izin") A.toast("🎤 Mikrofon izni gerekiyor"); else if (c === "yok") A.toast("Bu cihazda sesli soru desteklenmiyor 😕"); };
  function startMic() {
    A.stopSpeak();
    if (window.Android && Android.listen) { micState(true); Android.listen(); return; }
    var R = window.SpeechRecognition || window.webkitSpeechRecognition; if (!R) return;
    if (webRec) { webRec.stop(); return; }
    webRec = new R(); webRec.lang = "tr-TR"; webRec.interimResults = false; webRec.maxAlternatives = 1;
    webRec.onresult = function (e) { var t = e.results[0][0].transcript; webRec = null; window.onSpeech(t); };
    webRec.onerror = function (e) { webRec = null; window.onSpeechError(e.error === "not-allowed" ? "izin" : "iptal"); };
    webRec.onend = function () { webRec = null; micState(false); };
    micState(true); webRec.start();
  }
  function sayOf(r) { return r.say || (r.quiz ? null : plain(r.html || "")); }
  function ask(q, keepFocus, voice) {
    q = String(q || "").trim(); if (!q) return;
    push({ me: (voice ? "🎤 " : "") + q }); var typing = { typing: true }; push(typing);
    A.renderSoft(); toBottom();
    setTimeout(function () {
      var r; try { r = answer(q); } catch (e) { r = { html: "Ups, bir şeyler karıştı 🙈 Soruyu başka şekilde yazar mısın?" }; }
      var i = LOG.indexOf(typing); if (i >= 0) LOG[i] = r || { html: "🤔" };
      if (A.cur().name !== "chat") return;
      A.renderSoft(); toAnswer();
      if (voice && r) { var sp = r.quiz ? r.say : sayOf(r); if (sp) A.speak(sp); }
      if (keepFocus) { var inp = document.getElementById("chatIn"); if (inp) inp.focus(); }
    }, 420);
  }
  function lessonDoc(s, t, i) { var S = A.subj(s), T = A.topic(s, t); return { s: S, t: T, i: +i, L: T.lesson[+i] }; }

  A.register({ chat: vChat }, {
    chat: function () { A.go({ name: "chat" }); toBottom(); },
    chatSend: function () { var inp = document.getElementById("chatIn"); if (!inp) return; var v = inp.value; inp.value = ""; ask(v, true); },
    chatAsk: function (d) { ask(d.q); },
    chatCat: function (d) { curCat = d.k || "pop"; A.sfx.tap(); A.renderSoft(); catShow(); },
    chatRich: function (d) { var m = LOG[+d.m]; if (m) {
      // Düğme parmağın altında kalsın
      var sel = '.rich-tg[data-m="' + d.m + '"]', b = document.querySelector(sel), y = b ? b.getBoundingClientRect().top : 0;
      m.richOpen = !m.richOpen; A.sfx.tap(); A.renderSoft();
      var n = document.querySelector(sel); if (n) window.scrollBy(0, n.getBoundingClientRect().top - y);
    } },
    chatClear: function () { LOG = []; A.render(true); },
    chatMic: function () { startMic(); },
    chatBook: function (d) {
      var b = (window.MEB_WORKBOOKS || []).filter(function (x) { return x.id === d.b; })[0]; if (!b) return;
      var p = +d.p, u = b.units.filter(function (x) { return p >= x.start && p <= x.end; })[0], end = u ? u.end : b.pages;
      A.go({ name: "pdfView", vid: b.id, url: b.url, range: [p, Math.min(end, p + 1)], title: "MEB " + b.t.split(" (")[0] + " · s. " + p });
    },
    chatTalk: function (d) { var m = LOG[+d.m], q = null; for (var k = +d.m - 1; k >= 0; k--) if (LOG[k].me) { q = LOG[k].me.replace(/^🎤 /, ""); break; } if (m && m.html && A.talk) A.talk.fromHtml(m.html, q); },
    chatSpeak: function (d) { var m = LOG[+d.m]; if (m && m.say) A.speak(m.say); },
    chatReveal: function (d) { var m = LOG[+d.m]; if (m) { m.shown = true; A.renderSoft(); } },
    chatDoc: function (d) { push(lessonMsg(lessonDoc(d.s, d.t, d.i))); A.renderSoft(); toBottom(); },
    chatQuiz: function (d) { var S = d.s ? A.subj(d.s) : null, T = d.t ? A.topic(d.s, d.t) : null; push(quizMsg(S, T)); A.renderSoft(); toBottom(); },
    chatAns: function (d) {
      var m = LOG[+d.m]; if (!m || !m.quiz || m.quiz.ans !== null) return;
      var j = +d.j, ok = m.quiz.P.opts[j].c, st = A.st(); m.quiz.ans = j; st.answered++;
      if (ok) { st.correct++; st.stars++; A.touchStreak(); A.sfx.ok(); } else { A.sfx.bad(); A.addWrong(m.quiz.P.raw, { k: "chat", t: "💬 Puhu'ya Sor" }); }
      A.logAct(m.quiz.P.raw.s, 1, ok ? 1 : 0, ok ? 1 : 0);
      A.save(); A.renderSoft();
    }
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Enter" && ev.target && ev.target.id === "chatIn") { ev.preventDefault(); var v = ev.target.value; ev.target.value = ""; ask(v, true); }
  });
  addSets();
  A.chatAnswer = answer; A.chatMic = startMic; A.chatCanMic = canMic; A.chatSugg = SUGG; // Puhu Anlatıyor ekranı da kullanır
})();
