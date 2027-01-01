// Puhu Anlatıyor: Puhu'nun kara tahtada konuşarak anlattığı "video ders" ekranı.
// İnternetsiz çalışır; cevaplar Puhu'ya Sor ile aynı kaynaktan (uygulamanın kendi konu anlatımları) gelir.
// Akış: Puhu bir cümleyi söyler ve tahtaya yazar → konuşma bitince sonrakine geçer → sonunda soru sorar.
(function () {
  "use strict";
  var A = window.AB; if (!A) return;
  var h = A.h, fmt = A.fmt, COLOR = "#2E7D5B";
  var T = null, timer = null, warned = false, aud = null;

  // ---------- S0 Karma Doğal Ses (23 Zengin Konu Diyalog + Diğer Bölümler Aydın) ----------
  function useNatural() { return A.st().natV !== 0; }
  function stopAud() {
    if (!aud) return;
    try { aud.onended = null; aud.onerror = null; aud.onplaying = null; aud.ontimeupdate = null; aud.pause(); aud.src = ""; } catch (e) { }
    aud = null;
  }
  function audRate() {
    var r = +(A.st().rate || 0.95);
    return r < 0.85 ? 0.8 : r < 1.05 ? 1.0 : r < 1.25 ? 1.18 : 1.35;
  }

  // ---------- metin araçları ----------
  function plain(s) { return (window.GRAFIK ? GRAFIK.oku(s) : String(s)).replace(/\[\[(\d+)\/(\d+)\]\]/g, "$1/$2").replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&[a-z]+;/g, " ").replace(/\s+/g, " ").trim(); }
  function unfrac(s) { return String(s).replace(/<span class="frac"><span class="n">([^<]*)<\/span><span class="d">([^<]*)<\/span><\/span>/g, "[[$1/$2]]"); }
  function nm() { return A.st().name || ""; }
  function emojiOf(t) { var f = plain(t).split(" ")[0] || ""; return f && !/[a-zA-ZçğıöşüÇĞİÖŞÜâîû0-9]/.test(f) ? f : ""; }
  function noEmoji(t) { var e = emojiOf(t); return e ? String(t).replace(e, "").trim() : t; }
  // Cümlelere böl; çok kısa parçalar bir sonrakiyle birleşir (eski iOS için lookbehind kullanılmaz)
  function sentences(raw) {
    var out = [];
    String(raw).split(/<br\s*\/?>/i).forEach(function (part) {
      part = part.trim(); if (!plain(part)) return;
      var ps = part.replace(/([.!?…])\s+(?=[A-ZÇĞİÖŞÜ0-9“"(<])/g, "$1\u0001").split("\u0001"), buf = "";
      // "Hz. Nuh", "vb. ", "T.C. " gibi kısaltmalarda cümle bölünmez
      ps.forEach(function (p) { buf = buf ? buf + " " + p : p; if (plain(buf).length >= 30 && !/(^|[\s(>])(Hz|vb|örn|Örn|Dr|No|Prof|Av|St|bkz|yy|M\.Ö|M\.S|T\.C|s|S)\.$/.test(plain(buf))) { out.push(buf); buf = ""; } });
      if (buf) out.push(buf);
    });
    return out;
  }

  // ---------- sahneler ----------
  function lessonScene(S, Tp, L, first, secIdx) {
    var PS = window.PUHU_SES || {}, secKey = secIdx != null ? (S.key + "." + Tp.key + "." + secIdx) : "";
    var dlg = secKey && PS.dlg && PS.dlg[secKey], ayd = secKey && PS.aydin && PS.aydin[secKey];
    // Kısa biçim: her satır "E Elif'in sözü" ya da "P Puhu'nun sözü"; ses adı sırasından bulunur
    if (typeof dlg === "string") dlg = dlg.split("\n").map(function (x, i) {
      return { who: x.charAt(0) === "E" ? "elif" : "puhu", raw: x.slice(2), vis: L.h, aud: "audio/dlg/" + secKey.replace(/\./g, "-") + "-" + i + ".ogg" };
    });
    var hasNat = !!(dlg || ayd), nat = hasNat && useNatural();
    var segs;
    if (nat && dlg) {
      segs = dlg.map(function (d) {
        return { k: "dlg", who: d.who, kat: d.kat, ui: d.ui, vis: d.vis, raw: d.raw, say: d.raw, aud: d.aud };
      });
    } else if (nat && ayd) {
      var body = L.x + (L.ex ? '<div class="bex"><b>Örnek</b> ' + L.ex + "</div>" : "") + (L.tip ? '<div class="btip">💡 ' + L.tip + "</div>" : "");
      // Kayıtta örnek ve ipucu da okunur
      segs = [{ k: "aydin", head: noEmoji(L.h), raw: body, say: noEmoji(L.h) + ". " + L.x + (L.ex ? "<br>Örnek: " + L.ex : "") + (L.tip ? "<br>İpucu: " + L.tip : ""), aud: ayd }];
    } else {
      segs = [{ k: "title", raw: noEmoji(L.h), say: (first ? (nm() ? nm() + ", " : "") + "hadi birlikte öğrenelim! " : "") + plain(noEmoji(L.h)) + "." }];
      sentences(L.x).forEach(function (x) { segs.push({ k: "line", raw: x }); });
      if (L.ex) segs.push({ k: "ex", raw: L.ex, say: A.rnd(["Bir örnek verelim.", "Mesela şöyle:", "Gel, bir örnekle bakalım."]) + " " + L.ex });
      if (L.tip) segs.push({ k: "tip", raw: L.tip, say: A.rnd(["Küçük bir ipucu:", "Sana bir sır vereyim:", "Bunu sakın unutma:"]) + " " + L.tip });
    }
    var fid = window.ZG && ZG.figOf && secIdx != null ? ZG.figOf(S.key, Tp.key, secIdx) : null;
    return { emoji: emojiOf(L.h), title: noEmoji(L.h), src: S.emoji + " " + h(S.name) + " › " + h(Tp.name), S: S, fig: fid, hasNat: hasNat, isDlg: !!(nat && dlg), segs: segs };
  }
  // Puhu'ya Sor cevabının HTML'inden sahne çıkarır (başlık, cümleler, örnek, ipucu, işlem adımları)
  function htmlScene(html, q) {
    var box = document.createElement("div"); box.innerHTML = html;
    var segs = [], sc = { q: q, segs: segs }, inline = "";
    function lines(raw, k) { sentences(unfrac(raw)).forEach(function (x) { segs.push({ k: k, raw: x }); }); }
    function flush(k) { if (plain(inline)) lines(inline, k || "line"); inline = ""; }
    function walk(node, k) {
      [].slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) { inline += h(n.textContent); return; }
        if (n.nodeType !== 1) return;
        var tag = n.tagName.toLowerCase(), cls = " " + (n.className || "") + " ";
        if (/ src /.test(cls)) { sc.src = n.innerHTML; return; }
        if (/ frac /.test(cls) || /^(b|i|u|small|em|strong|br|sup|sub)$/.test(tag) || (tag === "span" && !/ tip /.test(cls))) { inline += n.outerHTML; return; }
        flush(k);
        var inner = unfrac(n.innerHTML);
        if (tag === "h4" || tag === "h3") segs.push({ k: "title", raw: inner });
        else if (/ ex /.test(cls)) segs.push({ k: "ex", raw: inner.replace(/^\s*<b>Örnek:<\/b>\s*/, ""), say: "Bir örnek verelim. " + inner.replace(/^\s*<b>Örnek:<\/b>\s*/, "") });
        else if (/ tip /.test(cls)) segs.push({ k: "tip", raw: inner.replace(/^\s*💡\s*/, ""), say: "Küçük bir ipucu: " + inner.replace(/^\s*💡\s*/, "") });
        else if (/ calc /.test(cls)) segs.push({ k: "calc", raw: inner });
        else if (/ steps /.test(cls)) { walk(n, "step"); flush("step"); }
        else if (n.querySelector("div,p,li,h4,ul,ol")) { walk(n, k); flush(k); }
        else lines(inner, k || "line");
      });
    }
    walk(box); flush();
    if (!segs.length) segs.push({ k: "line", raw: h(plain(html)) || "🤔" });
    if (segs[0].k === "title") sc.emoji = emojiOf(segs[0].raw);
    return sc;
  }
  function quizScene(S, Tp, P, intro) {
    if (!P) {
      var pool = [];
      if (Tp) pool = Tp.qs.map(function (x) { return { s: S, t: Tp, q: x }; });
      else A.SUBJ.forEach(function (s) { s.topics.forEach(function (t) { t.qs.forEach(function (x) { if (!x.p) pool.push({ s: s, t: t, q: x }); }); }); });
      if (!pool.length) return null;
      var pick = A.rnd(pool); S = pick.s; Tp = pick.t; P = A.prep(pick.q);
    }
    var raw = P.raw;
    return {
      src: S.emoji + " " + h(S.name) + " › " + h(Tp.name), S: S, T: Tp,
      segs: [{ k: "quiz", P: P, ans: null, say: (intro || "Anladın mı? Hadi bir soru soralım!") + " " + (raw.p ? raw.p + ". " : "") + raw.q + ". " + P.opts.map(function (o, j) { return "ABCD"[j] + ") " + o.x; }).join(". ") }]
    };
  }
  // Soru bekleme / sohbet sahnesi: Puhu ile çocuk arasında kısa bir konuşma akışı (log) tutulur
  function askScene(text, chips, noConv) {
    return { segs: [{ k: "ask", raw: text, say: text, chips: chips || null, conv: !chips && !noConv, log: [{ p: 1, t: text }], opts: null }] };
  }
  function endText(lesson) {
    var n = nm() ? ", " + nm() : "";
    return lesson ? "Bu konu bu kadar! Nasıldı" + (nm() ? " " + nm() : "") + ", anladın mı?" : A.rnd(["Nasıl, anlaşıldı mı" + n + "?", "Anlatabildim mi" + n + "?", "Nasıl, anladın mı" + n + "?"]);
  }
  // Sohbetteki hazır cevaplar ve Puhu'nun karşılıkları
  function hasVideo(top) { return !!(top && ((window.TOPIC_VIDEOS || {})[top.t] || []).length); }
  function replies(top) {
    var r = [{ l: "😊 Anladım!", act: "talkReply", d: { r: "ok" } }];
    if (T && (T.flat.length > 1 || top)) r.push({ l: "🤔 Tam anlamadım", act: "talkReply", d: { r: "no" } });
    if (top) r.push({ l: "📝 Sınavda nasıl çözerim?", act: "talkTips", d: top });
    if (hasVideo(top)) r.push({ l: "🎬 Konu videosu", act: "topicVideo", d: top });
    r.push({ l: "💜 Teşekkürler", act: "talkReply", d: { r: "thx" } });
    return r;
  }
  // Ders ders sınav taktikleri (4. sınıf diliyle)
  var SUBJ_TIPS = {
    tr: ["Önce soruyu oku, sonra metni oku. Böylece metinde neyi arayacağını bilirsin.", "Önemli kelimelerin altını çiz.", "Soruda değildir ya da yanlıştır kelimesi varsa dikkat et, ters soruyor!"],
    mat: ["Soruyu iki kez oku ve verilen sayıları kâğıda yaz.", "Ne istendiğini bul: toplam mı, fark mı, kalan mı?", "İşlem bitince sonucu kontrol et. Mantıklı bir sayı mı diye düşün."],
    fen: ["Konudaki anahtar kelimeleri hatırla, şıklarda onları ara.", "Deney sorularında neyin değiştiğine, neyin aynı kaldığına bak.", "Resim ya da tablo varsa önce onu dikkatle incele."],
    sos: ["Tarih sorularında olayların sırasını düşün: önce ne oldu, sonra ne oldu?", "Haritalı sorularda yönlere ve işaretlere bak.", "Konuyla ilgisi olmayan şıkları önce ele."],
    ing: ["Bildiğin kelimeleri bul, cümlenin anlamını onlardan tahmin et.", "Resimli sorularda resimdeki hareketlere ve eşyalara bak.", "Soru kelimelerini hatırla: What ne, Where nerede, When ne zaman."],
    din: ["Kavramın anlamını hatırla, şıklarda aynı anlamı ara.", "Soru kökündeki anahtar kelimeye odaklan.", "Emin olmadığın şıkları tek tek ele."],
    man: ["Örüntülerde sayıların ya da şekillerin nasıl değiştiğine bak.", "Her adımı küçük küçük yaz, aklında tutmaya çalışma.", "Bulduğun cevabı soruya yerleştirip kontrol et."]
  };
  var ALL_TIPS = ["Şıklara bakmadan önce cevabı kafanda düşün.", "Emin olmadığın şıkları ele, kalanlardan seç.", "Takıldığın soruyu sonraya bırak, zamanını iyi kullan."];
  // Konunun sorularından çözümlü örnek seçer (önce kolaylar, okuma parçası olmayanlar)
  function examples(Tp, n, hard) {
    var qs = (Tp.qs || []).filter(function (q) { return !q.p && q.e && plain(q.q).length < 180; });
    var pick = qs.filter(function (q) { return hard ? (q.d || 2) >= 2 : (q.d || 2) <= 2; });
    return A.shuffle((pick.length >= n ? pick : qs).slice()).slice(0, n);
  }
  // ---------- birlikte çözelim ----------
  // Soru → şıklar → düşünme payı → ne isteniyor → numaralı adımlar (elenen şıkların üstü çizilir) → cevap
  var NEG = /((ma|me)z(lar|ler)?|değildir|yanlıştır|yanlış|olamaz|söylenemez|yoktur|çıkarılamaz|ulaşılamaz)(<[^>]*>)*[^?]*\?/;
  function sade(x) { return plain(x).toLocaleLowerCase("tr").replace(/[“”"'’‘.,;:!?()]/g, " ").replace(/\s+/g, " ").trim(); }
  // Açıklamayı kısa adımlara böler: cümle sonu, "→" ve noktalı virgül; en çok dört adım
  function adimBol(e) {
    var out = [];
    String(e || "").replace(/;\s+/g, ". ").split(/<br\s*\/?>/).forEach(function (p) {
      sentences(p).forEach(function (x) {
        if (out.length && plain(x).length < 9) out[out.length - 1] += " " + x; else if (plain(x)) out.push(x);
      });
    });
    while (out.length > 4) { var s = out.pop(); out[out.length - 1] += " " + s; }
    return out;
  }
  // P: şıkları karışmış soru (A.prep); verilmezse karıştırılır. bas: ilk cümle
  function cozum(q, bas, P) {
    P = P || A.prep(q);
    var ok = 0, o = P.opts.map(function (x, j) { if (x.c) ok = j; return x.x; }), ss = sentences(q.q), son = ss[ss.length - 1] || "", segs = [];
    if (q.p) segs.push({ k: "pas", raw: q.p, say: bas + " " + q.p });
    segs.push({ k: "line", raw: "❓ " + q.q, say: (q.p ? "" : bas + " ") + q.q });
    segs.push({ k: "siklar", o: o, raw: o.join(" "), say: o.map(function (x, j) { return "ABCD"[j] + ") " + x; }).join(". ") });
    segs.push({ k: "dusun", raw: "Önce sen düşün", say: A.rnd(["Önce sen düşün, sonra birlikte çözelim.", "Birkaç saniye düşün. Sence hangisi?", "Cevabını seç, sonra beraber bakalım."]) });
    if (NEG.test(q.q)) segs.push({ k: "ist", raw: "Dikkat, soru tersten soruyor: uymayanı arıyoruz.", say: "Dikkat! Bu soru tersten soruyor. Uymayanı arıyoruz." });
    else if (ss.length > 1 && /\?/.test(son) && plain(son).length < 120) segs.push({ k: "ist", raw: son, say: "Bizden ne isteniyor? " + son });
    var L = adimBol(q.e), of = o.map(sade);
    L.forEach(function (x, i) {
      var f = " " + sade(x) + " ", ciz = [];
      // Açıklamada adı geçen yanlış şık elenir (kısa sayılar karışmasın diye en az dört harfli)
      of.forEach(function (y, j) { if (j !== ok && y.replace(/[^a-zçğıöşü]/g, "").length > 3 && f.indexOf(" " + y + " ") >= 0) ciz.push(j); });
      segs.push({ k: "adim", n: i + 1, raw: x, ciz: ciz, say: (L.length > 1 ? ["Birinci adım: ", "İkinci adım: ", "Üçüncü adım: ", "Dördüncü adım: "][i] : "Şöyle düşünelim: ") + x });
    });
    segs.push({ k: "ans", raw: "ABCD"[ok] + ") " + o[ok], ok: ok, say: "Doğru cevap " + "ABCD"[ok] + " şıkkı: " + o[ok] + "." });
    return segs;
  }
  // "Akılda tut" kartı: konunun kısa yolu
  function akildaSegs(top) {
    var K = top && (window.AKILDA || {})[top.s + "." + top.t]; if (!K) return null;
    return [{ k: "title", raw: "Akılda tut: " + K.b, say: "Bunu aklında tut. " + K.b + "." }, { k: "kod", raw: K.k, say: (K.o || K.k) + "." }].concat(K.x.map(function (x) { return { k: "line", raw: "• " + x, say: x }; }));
  }
  function akildaScene(top) {
    var g = akildaSegs(top); if (!g) return null;
    var S = A.subj(top.s), Tp = A.topic(top.s, top.t);
    return { emoji: "🔑", src: S.emoji + " " + h(S.name) + " › " + h(Tp.name), S: S, segs: g };
  }
  // "Tam anlamadım": konuyu daha kısa cümlelerle ve bol çözümlü örnekle yeniden anlatır
  function simpler(top) {
    var S = A.subj(top.s), Tp = A.topic(top.s, top.t), src = S.emoji + " " + h(S.name) + " › " + h(Tp.name);
    var secs = T && T.sec != null ? [Tp.lesson[T.sec]] : Tp.lesson.slice(0, 5), one = secs.length === 1;
    var a = [{ k: "title", raw: "Daha kolay anlatayım", say: "Şimdi daha kolay anlatacağım. Dikkatle dinle." }];
    secs.forEach(function (L) {
      var ss = sentences(L.x).slice(0, one ? 3 : 1);
      ss.forEach(function (x, j) { a.push({ k: "line", raw: (j ? "" : "<b>" + noEmoji(L.h) + ":</b> ") + x, say: (j ? "" : plain(noEmoji(L.h)) + ". ") + x }); });
      if (L.ex) a.push({ k: "ex", raw: L.ex, say: A.rnd(["Mesela:", "Örneğin:", "Şöyle düşün:"]) + " " + L.ex });
    });
    var scenes = [{ emoji: "🧩", src: src, segs: a }];
    var ex = examples(Tp, 2), b = [{ k: "title", raw: "Örneklerle çözelim", say: "Şimdi birlikte örnek sorular çözelim. Önce soruyu okuyalım, sonra cevabı bulalım." }];
    var ak = akildaScene(top); if (ak) scenes.push(ak);
    // Her örnek kendi tahtasında çözülür; eski çözüm yeni sorunun üstünde kalmaz
    ex.forEach(function (q, k) { scenes.push({ emoji: "✏️", src: src, segs: (k ? [] : b).concat(cozum(q, k ? A.rnd(["Bir örnek daha.", "Şimdi şuna bakalım."]) : "İlk örneğimiz.")) }); });
    var end = askScene("Şimdi daha iyi anlaşıldı mı" + (nm() ? " " + nm() : "") + "?" + (hasVideo(top) ? " İstersen bu konunun videosunu da izleyebilirsin." : ""));
    scenes.push(end);
    start(scenes, top);
  }
  // "Sınavda nasıl çözerim?": konunun ipuçları, dersin taktikleri ve çözümlü bir sınav sorusu
  function examTips(top) {
    var S = A.subj(top.s), Tp = A.topic(top.s, top.t), src = S.emoji + " " + h(S.name) + " › " + h(Tp.name);
    var a = [{ k: "title", raw: "Sınavda bu konu çıkınca", say: "Sana sınavda işine yarayacak ipuçları vereyim." }];
    Tp.lesson.filter(function (L) { return L.tip; }).slice(0, 3).forEach(function (L, k) { a.push({ k: "tip", raw: L.tip, say: (k ? "Bir de şu: " : "Şunu unutma: ") + L.tip }); });
    A.shuffle((SUBJ_TIPS[top.s] || []).slice()).slice(0, 2).concat([A.rnd(ALL_TIPS)]).forEach(function (t) { a.push({ k: "line", raw: "✅ " + t, say: t }); });
    var scenes = [{ emoji: "📝", src: src, segs: a }], ak = akildaScene(top); if (ak) scenes.push(ak);
    var q = examples(Tp, 1, true)[0];
    if (q) scenes.push({ emoji: "🎯", src: src, segs: [{ k: "title", raw: "Bir sınav sorusu çözelim", say: "Şimdi bir sınav sorusunu adım adım birlikte çözelim." }].concat(cozum(q, "Soruyu okuyalım.")) });
    var end = askScene("Başka sorun var mı" + (nm() ? " " + nm() : "") + "? İstersen seni bir soruyla deneyeyim.");
    end.segs[0].opts = [{ l: "✅ Beni bir soruyla dene", act: "talkQuiz", d: top }, { l: "🙋 Başka sorum var", act: "talkReply", d: { r: "other" } }];
    scenes.push(end);
    start(scenes, top);
  }
  function puhuReply(code) {
    var n = nm() ? ", " + nm() : "", top = T.topic;
    switch (code) {
      case "ok": return {
        me: "😊 Anladım!", t: A.rnd(["Harika" + n + "! 🎉 Başka sorun var mı? İstersen başka bir şey sorabilirsin.", "Süpersin! 🌟 Aklına takılan başka bir şey var mı?", "Aferin" + n + "! 🎉 Başka ne merak ediyorsun?"]),
        opts: [{ l: "🙋 Başka sorum var", act: "talkReply", d: { r: "other" } }].concat(top
          ? [{ l: "✅ Beni bir soruyla dene", act: "talkQuiz", d: top }, { l: "📝 Sınavda nasıl çözerim?", act: "talkTips", d: top }]
          : [{ l: "🎲 Bana soru sor", act: "talkQuiz", d: {} }])
      };
      case "no": return top
        ? { me: "🤔 Tam anlamadım", t: "Hiç sorun değil" + n + "! Bu sefer daha kolay anlatıp bol bol örnek vereceğim.", then: "simple" }
        : { me: "🤔 Tam anlamadım", t: "Hiç sorun değil! 🐢 Bu sefer daha yavaş anlatayım, dikkatle dinle.", then: "slow" };
      case "thx": return { me: "💜 Teşekkürler Puhu!", t: A.rnd(["Rica ederim! Seninle öğrenmek çok eğlenceli 🦉", "Ne demek! Ne zaman istersen buradayım 💜"]) + " Başka bir şey sormak ister misin?" };
      default: return { me: "🙋 Başka bir şey soracağım", t: "Tabii! Dinliyorum 👂 Mikrofona dokun ya da aşağıya yaz.", then: "focus" };
    }
  }

  // ---------- oturum ----------
  function session(scenes, topic) {
    var flat = [];
    scenes.forEach(function (sc, a) { sc.segs.forEach(function (s, b) { flat.push({ sc: a, j: b }); }); });
    return { scenes: scenes, flat: flat, i: 0, paused: false, wait: false, evt: T ? T.evt : false, topic: topic || null };
  }
  function pos() { return T.flat[T.i]; }
  function seg() { var p = pos(); return T.scenes[p.sc].segs[p.j]; }
  function onTalk() { return A.cur().name === "talk"; }
  function mood(m) {
    var el = document.querySelector(".talk"); if (!el) return;
    ["speaking", "think"].forEach(function (x) { el.classList.toggle(x, x === m); });
    var st = document.querySelector(".tstate"); if (st) st.textContent = m === "speaking" ? "Puhu anlatıyor…" : m === "think" ? "Düşünüyor…" : T && T.paused ? "⏸ Durdu" : "";
  }
  function start(scenes, topic) {
    T = session(scenes, topic);
    if (onTalk()) { A.stopSpeak(); play(); } else { A.go({ name: "talk" }); setTimeout(play, 450); }
  }
  function play() {
    clearTimeout(timer);
    if (!T || !onTalk()) return;
    if (hidden) { T.sus = true; T.paused = false; return; }
    T.paused = false; stopAud(); // kalem önceki sesin saatine bakmasın
    var s = seg();
    if (s.kat && window.ZG && ZG.setKat) ZG.setKat(s.kat);
    if (s.ui && window.ZG && ZG.setUi) ZG.setUi(s.ui[0], s.ui[1]);
    // Her cümlede farklı bir hareket: tahtayı göster, başını eğ, başını salla, kanatlarını aç
    T.g = s.k === "ask" ? "wave" : s.k === "quiz" ? "g2" : s.k === "title" ? "g4" : A.rnd(["g1", "g2", "g3", "g4", "g1"].filter(function (x) { return x !== T.g; }));
    A.render(); scrollBoard();
    if (s.k !== "quiz" && s.k !== "ask" && s.k !== "dusun") writeNow(s.say || s.raw);
    awake(s.k !== "ask");
    say(s.say || s.raw, function () {
      if (s.k === "quiz" && s.ans == null) return; // çocuğun cevabını bekle
      if (s.k === "ask") return;
      next();
    }, s.k === "title" ? 380 : s.k === "dusun" ? 4000 : 180, s.aud);
  }
  // Sıradaki ses şimdiki çalarken hazırlanır; konuşmalar arasında bekleme olmaz
  var pre = null;
  function preload() {
    var n = T && T.flat[T.i + 1], s = n && T.scenes[n.sc].segs[n.j];
    if (!s || !s.aud) { pre = null; return; }
    if (pre && pre.src === s.aud) return;
    try { var a = new Audio(); a.preload = "auto"; a.src = s.aud; a.load(); pre = { src: s.aud, a: a }; } catch (e) { pre = null; }
  }
  function say(text, cb, gap, audSrc) {
    clearTimeout(timer); stopAud();
    T.cb = cb; T.gap = gap || 380; T.t0 = Date.now(); T.wait = true;
    mood("speaking");
    if (audSrc) {
      try {
        A.stopSpeak();
        var a = pre && pre.src === audSrc && !pre.a.error ? pre.a : new Audio(audSrc), started = false;
        pre = null;
        aud = a;
        a.playbackRate = audRate();
        a.onplaying = function () {
          if (started || aud !== a) return;
          started = true; preload();
        };
        a.onended = function () { if (aud === a) { aud = null; finished(); } };
        a.onerror = function () { if (aud === a) { aud = null; say(text, cb, gap, null); } };
        var p = a.play();
        if (p && p.catch) p.catch(function () { if (aud === a) { aud = null; say(text, cb, gap, null); } });
        // Uzun anlatımlar (80 sn'yi bulur) kesilmesin: süre sınırı yok, yalnızca ses 8 sn hiç ilerlemezse geçilir
        var bekci = function () { if (aud !== a) return; clearTimeout(timer); timer = setTimeout(finished, 8000); };
        a.ontimeupdate = bekci;
        timer = setTimeout(finished, 12000);
        return;
      } catch (e) { stopAud(); }
    }
    var silent = false;
    try { silent = !!(window.Android && Android.ttsOk && !Android.ttsOk()); } catch (e) { }
    if (silent) { if (!warned) { warned = true; A.toast("Telefonunda Türkçe ses yok; Puhu yazarak anlatacak 📝"); } }
    else A.speak(text, isEn());
    if (wr) { wr.bek = Date.now(); if (silent) wr.t0 = wr.bek; }
    var at = wr ? wr.at : zaman(A.okunus(text, isEn())), est = T.est = Math.max(1500, at[at.length - 1] * birimMs / hizi());
    timer = setTimeout(finished, silent ? est + 600 : T.evt ? est * 2.5 + 4000 : est + 3000);
  }
  function finished() {
    if (!T || !T.wait) return;
    T.wait = false; clearTimeout(timer); mood(""); stopWrite();
    var cb = T.cb; T.cb = null;
    if (cb && !T.paused) timer = setTimeout(function () { if (!T || T.paused) return; if (!onTalk()) { T.paused = true; return; } cb(); }, T.gap);
  }
  // Ekran kapanınca anlatım duraklar, açılınca o cümleden devam eder
  var hidden = false;
  function appPause() { hidden = true; stopWrite(); stopAud(); if (T && !T.paused && T.wait && onTalk()) { T.sus = true; T.wait = false; clearTimeout(timer); A.stopSpeak(); mood(""); } }
  function appResume() { hidden = false; if (T && T.sus) { T.sus = false; if (onTalk() && !T.paused) setTimeout(function () { if (T && !T.paused && !T.wait && onTalk()) play(); }, 600); } }
  window.onAppPause = appPause; window.onAppResume = appResume;
  document.addEventListener("visibilitychange", function () { if (document.hidden) appPause(); else appResume(); });
  window.onTtsState = function (s) {
    if (!T) return;
    if (s === "start") {
      T.evt = true; if (!T.wait || aud) return;
      clearTimeout(timer); timer = setTimeout(finished, T.est * 2.5 + 4000); // ses başladı: bitişini motor bildirir, cümle yarıda kesilmez
      if (wr && !wr.ses) wr.ses = wr.t0 = Date.now();
      return;
    }
    if (s === "done") {
      T.evt = true; if (Date.now() - T.t0 < 300) return;
      // Cihaz sesinin gerçek hızı öğrenilir; kelime bildirmeyen motorlarda da yazı sese uyar
      if (wr && wr.ses && !aud) { var U = wr.at[wr.at.length - 1], ms = (Date.now() - wr.ses) * hizi() / U; if (U > 25 && ms > 35 && ms < 200) birimMs = (birimMs + ms) / 2; }
      finished();
    }
  };
  // İngilizce konularda İngilizce kelimeler İngiliz aksanıyla okunur
  function isEn() { if (!T) return false; var p = pos(), sc = p && T.scenes[p.sc]; return !!((sc && sc.S && sc.S.key === "ing") || (T.topic && T.topic.s === "ing")); }
  function next() {
    if (T.i < T.flat.length - 1) {
      T.i++;
      // Puhu konu anlatımını bitirdiyse konu "okundu" sayılır
      var tp = T.topic; if (tp && tp.nl != null && !tp.mk && T.flat[T.i].sc >= tp.nl) { tp.mk = 1; if (A.markStudy && A.markStudy(tp.s, tp.t, "r")) A.toast("📖 Konu anlatımı okundu olarak işaretlendi"); }
      play();
    }
  }
  // Anlatım sürerken ekran kendiliğinden kapanmaz
  function awake(on) { try { if (window.Android && Android.keepAwake) Android.keepAwake(!!on); } catch (e) { } }
  function pause() { if (!T) return; awake(false); stopWrite(); stopAud(); T.paused = true; T.wait = false; clearTimeout(timer); A.stopSpeak(); mood(""); A.render(); }
  // ---------- kalemle yazma ----------
  // Kalem sesi izler. Kayıtlı seste yer, kaydın kendi saatinden; cihaz sesinde motorun bildirdiği kelimeden bulunur.
  // Söylenen kelimeler tahtadakilerle eşlenir: "Bir örnek verelim" gibi yalnızca söylenen sözlerde kalem bekler.
  // Ölçü "birim"dir: okunan bir harf 1, virgül 7, cümle sonu 11 (ses kayıtlarındaki duraklamalardan ölçüldü).
  var wr = null, DURAK = { ",": 7, ";": 7, ":": 7, ".": 11, "!": 11, "?": 11 }, birimMs = 72;
  function hizi() { return A.st().rate || 0.95; }
  // Okunan metnin her harfine gelene dek geçen birim; son öge toplamdır
  function zaman(t) {
    var at = [0], u = 0, re = /\d+|[^\d]/g, m;
    while ((m = re.exec(t))) {
      var x = m[0], w = /\d/.test(x) ? A.numSay(x).length : DURAK[x] ? (/\s/.test(t.charAt(m.index + 1)) ? DURAK[x] : 0) : /["'’‘“”()⟪⟫]/.test(x) ? 0 : 1;
      for (var k = 1; k <= x.length; k++) at.push(u + w * k / x.length);
      u += w;
    }
    return at;
  }
  function kelimeler(t, bas, out) {
    var re = /[0-9A-Za-zçğıöşüâîûÇĞİÖŞÜÂÎÛ]+/g, m;
    while ((m = re.exec(t))) out.push({ k: m[0].toLocaleLowerCase("tr").replace(/â/g, "a").replace(/î/g, "i").replace(/û/g, "u"), a: bas + m.index, b: bas + m.index + m[0].length });
    return out;
  }
  // Söylenen ve yazılan kelimelerin en uzun ortak dizisi → [birim, tahtadaki harf] durakları
  function esle(soz, yazi, at, toplam) {
    var n = soz.length, m = yazi.length, L = [new Uint16Array(m + 1)], i, j, o = [];
    for (i = 1; i <= n; i++) { L.push(new Uint16Array(m + 1)); for (j = 1; j <= m; j++) L[i][j] = soz[i - 1].k === yazi[j - 1].k ? L[i - 1][j - 1] + 1 : Math.max(L[i - 1][j], L[i][j - 1]); }
    for (i = n, j = m; i && j;) {
      if (soz[i - 1].k === yazi[j - 1].k) { i--; j--; o.unshift([at[soz[i].a], yazi[j].a], [at[soz[i].b], yazi[j].b]); }
      else if (L[i - 1][j] >= L[i][j - 1]) i--; else j--;
    }
    o.unshift([0, 0]); o.push([at[at.length - 1], toplam]);
    return o;
  }
  function stopWrite() {
    if (!wr) return;
    var w = wr; wr = null; clearInterval(w.iv);
    w.nodes.forEach(function (o) { o.node.nodeValue = o.full; });
    if (w.pen.parentNode) w.pen.parentNode.removeChild(w.pen);
    w.el.classList.remove("writing");
  }
  // Kaydın süresi (sn): tarayıcı bunu ancak dosyanın sonuna gelince öğrendiğinden hazır listeden alınır (tools/ses-boy.js)
  function sesBoy(src) {
    var B = window.SES_BOY || {}, m = /audio\/(.+?)(?:-(\d+))?\.ogg/.exec(src), v = m && (B[m[1]] || B[m[1] + "-" + m[2]]);
    return (v && v.length ? v[+m[2]] : v) / 100 || 0;
  }
  // Şu ana dek söylenen birim
  function soylenen(w) {
    var U = w.at[w.at.length - 1], now = Date.now();
    if (aud) {
      // Kayıtların başında 0,05 sn, sonunda yaklaşık 0,3 sn sessizlik var
      var d = sesBoy(aud.src) || (isFinite(aud.duration) && aud.duration) || U * birimMs / 1000 + 0.35;
      return Math.max(0, aud.currentTime - 0.05) / Math.max(0.3, d - 0.35) * U;
    }
    if (!w.t0) { if (!w.bek || now - w.bek < 2500) return 0; w.t0 = now; } // ses başlamadan yazılmaz
    var u = w.u0 + (now - w.t0) * hizi() / birimMs;
    return now - w.t0 < 3000 ? Math.min(w.sinir, u) : Math.min(U, u); // motor kelime bildirmeyi keserse kalem takılıp kalmaz
  }
  function writeNow(text) {
    stopWrite();
    var b = document.getElementById("board"); if (!b) return;
    var el = b.querySelector(".now"); if (!el) return;
    var tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), nodes = [], yazi = [], n, total = 0;
    while ((n = tw.nextNode())) { if (!n.nodeValue.length) continue; nodes.push({ node: n, full: n.nodeValue, bas: total }); kelimeler(n.nodeValue, total, yazi); total += n.nodeValue.length; n.nodeValue = ""; }
    if (!total) return;
    el.classList.add("writing");
    var pen = document.createElement("span"); pen.className = "pen"; pen.setAttribute("aria-hidden", "true"); pen.textContent = "✏️"; b.appendChild(pen);
    var t = A.okunus(text, isEn()), at = zaman(t), du = esle(kelimeler(t, 0, []), yazi, at, total), di = 0, ni = 0, yaz = 0, ilk = true;
    function place(node, len) {
      if (!len || !node.parentNode) return;
      var r = document.createRange(); r.setStart(node, len - 1); r.setEnd(node, len);
      var rc = r.getBoundingClientRect(), bc = b.getBoundingClientRect();
      if (!rc.width && !rc.height) return;
      pen.style.left = (rc.right - bc.left - b.clientLeft + b.scrollLeft) + "px";
      pen.style.top = (rc.bottom - bc.top - b.clientTop + b.scrollTop) + "px";
      if (rc.bottom > bc.bottom - 24) b.scrollTop += rc.bottom - bc.bottom + 40;
    }
    function tick() {
      if (!document.contains(el)) { stopWrite(); return; }
      var u = soylenen(w); while (di < du.length - 2 && du[di + 1][0] <= u) di++;
      var p = du[di], q = du[di + 1], hedef = Math.floor(p[1] + (q[1] - p[1]) * (q[0] > p[0] ? Math.min(1, Math.max(0, (u - p[0]) / (q[0] - p[0]))) : 1));
      if (hedef <= yaz) return;
      // Kelime atlanırsa kalem oraya sıçramaz, birkaç adımda yetişir
      yaz = ilk ? hedef : yaz + Math.ceil((hedef - yaz) / 3); ilk = false;
      var o = nodes[ni];
      while (yaz > o.bas + o.full.length && ni < nodes.length - 1) { o.node.nodeValue = o.full; o = nodes[++ni]; }
      var len = yaz - o.bas; if (/[\uD800-\uDBFF]/.test(o.full.charAt(len - 1))) len++; // emoji ortadan bölünmez
      o.node.nodeValue = o.full.slice(0, len); place(o.node, Math.min(len, o.full.length));
    }
    var w = wr = { el: el, nodes: nodes, pen: pen, metin: text, at: at, t0: 0, u0: 0, sinir: at[at.length - 1], iv: setInterval(tick, 33) };
    tick();
  }
  // Motor her kelimeye geçtiğinde çağrılır: a–b okunan kelimenin yeri, n metnin boyu
  window.onTtsRange = function (a, b, n) {
    if (!wr || aud || !wr.t0 || !(n > 0)) return;
    var L = wr.at.length - 1;
    wr.u0 = wr.at[Math.min(L, Math.round(a / n * L))]; wr.t0 = Date.now();
    wr.sinir = wr.at[Math.min(L, Math.round(b / n * L) + 1)]; // sonraki kelime söylenmeden yazılmaz
  };
  function scrollBoard() { setTimeout(function () { var b = document.getElementById("board"); if (b) b.scrollTop = b.scrollHeight; }, 30); }

  // ---------- soru sorma ----------
  function topicOf(r) {
    var a = (r.acts || []).filter(function (x) { return x.d && x.d.s && x.d.t; })[0];
    return a ? { s: a.d.s, t: a.d.t } : null;
  }
  // "Beni bir soruyla dene", "soru sor", (soru teklif edildiyse) "evet / olur" gibi istekler: konudan soru sorulur
  var QUIZ_RE = /(soru(yla|lar|dan)?\s*(sor|dene|ver|çöz)|beni\s*(bir\s*)?(soru(yla)?\s*)?dene|test\s*(et|yap)|deneyelim|deneyeyim|soru\s*daha)/i;
  var YES_RE = /^(evet|olur|tamam|hadi|isterim|dene|sor|tabii|tabi|elbette)\b/i;
  var quizAct = null;
  function ask(q) {
    q = String(q || "").trim(); if (!q) return;
    if (T && quizAct && q.length < 60) {
      var cs = T.flat.length ? seg() : null, offered = cs && /soru/i.test((cs.raw || "") + " " + ((cs.log || []).slice(-1)[0] || {}).t);
      if (QUIZ_RE.test(q) || (offered && YES_RE.test(q))) { quizAct(T.topic || {}); return; }
    }
    if (!T) T = session([askScene("")]);
    pause(); T.thinking = q; A.render(); mood("think");
    setTimeout(function () {
      if (!onTalk()) return;
      var r; try { r = A.chatAnswer(q); } catch (e) { r = null; }
      if (!r) r = { html: "Ups, bir şeyler karıştı 🙈 Soruyu başka şekilde sorar mısın?" };
      var scenes = [], topic = topicOf(r);
      if (r.quiz) { var z = quizScene(r.quiz.S, r.quiz.T, r.quiz.P); z.segs[0].say = z.segs[0].say.replace(/^Anladın mı\? Hadi bir soru soralım! /, ""); z.q = q; scenes.push(z); }
      else {
        scenes.push(htmlScene(r.html || "", q));
        var sug = (r.acts || []).filter(function (x) { return x.act === "chatDoc"; }).map(function (x) { return { l: x.l, act: "talkDoc", d: x.d }; });
        if (sug.length) { scenes.push(askScene("Şunlardan birini anlatayım mı?", sug)); T.thinking = null; start(scenes, topic); return; }
      }
      scenes.push(r.quiz ? quizAgain(topic || {}) : askScene(endText()));
      T.thinking = null;
      start(scenes, topic);
    }, 550);
  }

  // ---------- görünüm ----------
  function talkOwl() {
    // Parçalar ayrı gruplarda: gövde nefes alır, baş eğilir/sallanır, kanatlar el sallar ve tahtayı gösterir
    var pal = window.AV && AV.palette ? AV.palette() : { b: "#8D5B3A", d: "#6E4528", k: "#F1D2AE" };
    return '<div class="towl-wrap"><svg class="towl" width="118" height="118" viewBox="0 0 100 100" aria-hidden="true"><g class="t-all">' +
      '<g class="tw-l"><path d="M22 72 Q10 58 19 44" stroke="' + pal.d + '" stroke-width="7" fill="none" stroke-linecap="round"/></g>' +
      '<g class="tw-r"><path d="M78 72 Q90 58 81 44" stroke="' + pal.d + '" stroke-width="7" fill="none" stroke-linecap="round"/></g>' +
      '<ellipse cx="50" cy="58" rx="34" ry="36" fill="' + pal.b + '"/><ellipse cx="50" cy="67" rx="22" ry="24" fill="' + pal.k + '"/>' +
      '<path d="M40 78 Q50 84 60 78" stroke="' + pal.d + '" stroke-opacity=".35" stroke-width="2" fill="none"/><path d="M42 86 Q50 91 58 86" stroke="' + pal.d + '" stroke-opacity=".35" stroke-width="2" fill="none"/>' +
      '<g class="t-head">' +
      '<ellipse class="tblush" cx="27" cy="56" rx="5" ry="3" fill="#FF8FA3"/><ellipse class="tblush" cx="73" cy="56" rx="5" ry="3" fill="#FF8FA3"/>' +
      '<circle cx="36" cy="45" r="14" fill="#fff"/><circle cx="64" cy="45" r="14" fill="#fff"/>' +
      '<g class="tpup"><circle cx="38" cy="46" r="6.5" fill="#222"/><circle cx="62" cy="46" r="6.5" fill="#222"/>' +
      '<circle cx="40" cy="43.5" r="2.2" fill="#fff"/><circle cx="64" cy="43.5" r="2.2" fill="#fff"/></g>' +
      '<g class="tlid"><ellipse cx="36" cy="45" rx="14.5" ry="14.5" fill="' + pal.b + '"/><ellipse cx="64" cy="45" rx="14.5" ry="14.5" fill="' + pal.b + '"/></g>' +
      '<g class="tjoy"><path d="M27 47 Q36 38 45 47" stroke="#222" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M55 47 Q64 38 73 47" stroke="#222" stroke-width="3.2" fill="none" stroke-linecap="round"/></g>' +
      '<path class="tbrow" d="M25 29 Q34 25 43 29 M57 29 Q66 25 75 29" stroke="' + pal.d + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
      '<path class="bk-l" d="M45.5 58 L54.5 58 L50 65 Z" fill="#E09400"/><path class="bk-u" d="M44 54 L56 54 L50 61 Z" fill="#FFB703"/>' +
      '<g class="tcap"><path d="M50 9 L78 19 L50 29 L22 19 Z" fill="#2B2D42"/><rect x="34" y="21" width="32" height="7" rx="2" fill="#2B2D42"/>' +
      '<path class="ttas" d="M74 20 L76 34" stroke="#FFB703" stroke-width="2"/><circle class="ttas" cx="76" cy="35" r="3" fill="#FFB703"/></g></g>' +
      '</g></svg><span class="tbub">💭</span><span class="tfx">⭐</span><span class="tfx f2">✨</span></div>';
  }
  function pie(raw) {
    var m = /\[\[(\d+)\/(\d+)\]\]/.exec(raw); if (!m) return "";
    var a = +m[1], b = +m[2]; if (!b || b > 12 || a > b || b < 2) return "";
    var p = "", r = 20, c = 22;
    for (var i = 0; i < b; i++) {
      var t0 = i / b * 2 * Math.PI - Math.PI / 2, t1 = (i + 1) / b * 2 * Math.PI - Math.PI / 2;
      p += '<path d="M' + c + " " + c + " L" + (c + r * Math.cos(t0)).toFixed(2) + " " + (c + r * Math.sin(t0)).toFixed(2) + " A" + r + " " + r + " 0 0 1 " + (c + r * Math.cos(t1)).toFixed(2) + " " + (c + r * Math.sin(t1)).toFixed(2) + ' Z" fill="' + (i < a ? "#FFD166" : "transparent") + '" stroke="#F4F1E8" stroke-width="1.5"/>';
    }
    return '<svg class="bpie" width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">' + p + "</svg>";
  }
  function chipsHtml(chips) {
    return '<div class="bchips">' + chips.map(function (c) {
      var ds = Object.keys(c.d || {}).map(function (k) { return " data-" + k + '="' + h(c.d[k]) + '"'; }).join("");
      return '<button data-act="' + c.act + '"' + ds + ">" + h(c.l) + "</button>";
    }).join("") + "</div>";
  }
  function segHtml(s, now) {
    var cls = now ? " now" : "", d = now ? ' style="--d:' + Math.min(2.6, 0.5 + plain(s.raw || "").length * 0.028).toFixed(2) + 's"' : "";
    switch (s.k) {
      case "title": return '<h3 class="bt' + cls + '"' + d + ">" + fmt(s.raw) + "</h3>";
      case "ex": return '<div class="bex' + cls + '"' + d + "><b>Örnek</b> " + fmt(s.raw) + pie(s.raw) + "</div>";
      case "pas": return '<div class="bpas' + cls + '"' + d + ">" + fmt(s.raw) + "</div>"; // sorunun metni, tablosu ya da şekli
      case "tip": return '<div class="btip' + cls + '"' + d + ">💡 " + fmt(s.raw) + "</div>";
      case "ans": return '<div class="bans' + cls + '"' + d + "><b>✅ Cevap:</b> " + fmt(s.raw) + "</div>";
      case "kod": return '<div class="bkod' + cls + '"' + d + ">" + fmt(s.raw) + "</div>";
      case "ist": return '<div class="btip' + cls + '"' + d + "><b>🔎 Ne isteniyor?</b> " + fmt(s.raw) + "</div>";
      case "adim": return '<div class="badim' + cls + '"' + d + '><i aria-hidden="true">' + s.n + "</i><div>" + fmt(s.raw) + pie(s.raw) + "</div></div>";
      case "dusun": return now ? '<p class="bdusun now">🤔 ' + fmt(s.raw) + "<i></i><i></i><i></i></p>" : "";
      case "why": return '<div class="bwhy' + cls + '"' + d + "><b>🔎 Neden?</b> " + fmt(s.raw) + "</div>";
      case "calc": return '<div class="bcalc' + cls + '"' + d + ">" + fmt(s.raw) + "</div>";
      case "dlg": return '<div class="bdlg ' + (s.who || "puhu") + cls + '"' + d + '>' +
        '<div class="bdlg-h"><b>' + (s.who === "elif" ? "👧 Elif" : "🦉 Puhu (Aydın)") + "</b>" + (s.vis ? '<span class="bvis">' + fmt(h(s.vis)) + "</span>" : "") + "</div>" +
        '<div class="bdlg-t">' + fmt(s.raw) + "</div></div>";
      case "aydin": return '<h3 class="bt">' + fmt(s.head) + '</h3><div class="bl' + cls + '"' + d + ">" + fmt(s.raw) + "</div>";
      case "quiz": return quizHtml(s);
      case "ask": return askHtml(s);
      default: return '<p class="bl' + (s.k === "step" ? " st" : "") + cls + '"' + d + ">" + fmt(s.raw) + pie(s.raw) + "</p>";
    }
  }
  // Çözülen sorunun şıkları: elenenin üstü çizilir, doğru olan cevapla birlikte belirir
  function siklarHtml(s, now, sonra) {
    var ciz = {}, ok = -1; sonra.forEach(function (x) { (x.ciz || []).forEach(function (j) { ciz[j] = 1; }); if (x.k === "ans") ok = x.ok; });
    var tek = s.o.some(function (o) { return plain(o).length > 16; });
    return '<div class="bsik' + (tek ? " tek" : "") + (now ? " now" : "") + '">' + s.o.map(function (o, j) { return '<span class="' + (j === ok ? "ok" : ciz[j] ? "ciz" : "") + '"><b>' + "ABCD"[j] + "</b> " + fmt(o) + "</span>"; }).join("") + "</div>";
  }
  var kgNo = 0; // tahta sorularının karalama kâğıdı numarası
  function quizHtml(s) {
    var P = s.P, raw = P.raw;
    return '<div class="bquiz">' + (raw.p ? '<div class="bpas">' + fmt(raw.p) + "</div>" : "") + '<p class="bq">❓ ' + fmt(raw.q) + "</p>" +
      (window.KG ? KG.kart(P.kg = P.kg || "tahta" + ++kgNo, { ders: raw.s, p: raw.p, q: raw.q, o: P.opts.map(function (o) { return o.x; }), act: "talkAns", cevap: s.ans != null }) : "") +
      '<div class="bopts">' + P.opts.map(function (o, j) {
        var c = s.ans == null ? "" : o.c ? " ok" : s.ans === j ? " bad" : " dim";
        return '<button class="bopt' + c + '" data-act="talkAns" data-j="' + j + '"' + (s.ans != null ? " disabled" : "") + "><b>" + "ABCD"[j] + "</b> " + fmt(o.x) + "</button>";
      }).join("") + "</div>" +
      (s.ans != null ? '<div class="bfb ' + (P.opts[s.ans].c ? "ok" : "bad") + '">' + (P.opts[s.ans].c ? "🎉 Doğru! ⭐ +1" : "💚 Doğrusu işaretli") + (raw.e ? "<br><small>" + fmt(raw.e) + "</small>" : "") + (!P.opts[s.ans].c && raw.e ? '<button class="bcoz" data-act="talkCoz">✏️ Birlikte çözelim</button>' : "") + "</div>" : "") + "</div>";
  }
  function askHtml(s) {
    if (s.conv) {
      s.sugg = s.sugg || A.shuffle((A.chatSugg || []).slice()).slice(0, 3).map(function (q) { return { l: q, act: "talkAsk", d: { q: q } }; });
      var log = s.log.map(function (m, k) { return '<div class="cb ' + (m.p ? "p" : "me") + (k === s.log.length - 1 ? " last" : "") + '">' + h(m.t) + "</div>"; }).join("");
      return '<div class="bask conv">' + log + chipsHtml(s.opts || replies(T.topic)) +
        '<div class="bsub">🎤 Ya da bana konuşarak sor:</div>' + chipsHtml(s.sugg) + "</div>";
    }
    var top = T.topic, acts = [];
    if (top) {
      acts.push({ l: "📝 Bana soru sor", act: "talkQuiz", d: top });
      acts.push({ l: "📖 Konuyu aç", act: "topic", d: top });
    }
    if (T.flat.length > 1) acts.unshift({ l: "🔁 Tekrar anlat", act: "talkReplay", d: {} });
    var sugg = s.chips || A.shuffle((A.chatSugg || []).slice()).slice(0, 4).map(function (q) { return { l: q, act: "talkAsk", d: { q: q } }; });
    return '<div class="bask"><p class="bl">' + h(s.raw) + "</p>" + (acts.length ? chipsHtml(acts) : "") +
      '<div class="bsub">' + (s.chips ? "" : "Şunları sorabilirsin:") + "</div>" + chipsHtml(sugg) + "</div>";
  }
  // Kontrol simgeleri çizim olarak (emoji simgeler düğmede ortalanmıyor)
  var CZ = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var ICO = {
    prev: '<svg viewBox="0 0 24 24" width="22" height="22"><rect x="5" y="5" width="2.6" height="14" rx="1" fill="currentColor"/><path d="M19 5.5v13L9 12z" fill="currentColor"/></svg>',
    next: '<svg viewBox="0 0 24 24" width="22" height="22"><rect x="16.4" y="5" width="2.6" height="14" rx="1" fill="currentColor"/><path d="M5 5.5v13L15 12z" fill="currentColor"/></svg>',
    play: '<svg viewBox="0 0 24 24" width="28" height="28"><path d="M8 4.5v15L20 12z" fill="currentColor"/></svg>',
    full: CZ + '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    unfull: CZ + '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>',
    turn: CZ + '<rect x="3" y="10" width="18" height="10" rx="2"/><path d="M8 6a6 6 0 0 1 9 0M17 2.5V6h-3.5"/></svg>',
    pause: '<svg viewBox="0 0 24 24" width="28" height="28"><rect x="6" y="4.5" width="4.2" height="15" rx="1.4" fill="currentColor"/><rect x="13.8" y="4.5" width="4.2" height="15" rx="1.4" fill="currentColor"/></svg>'
  };
  var SPEEDS = [
    { r: 0.75, l: "🐢 0.75×", n: "Yavaş" },
    { r: 0.95, l: "1×", n: "Normal" },
    { r: 1.15, l: "1.15×", n: "Hızlı" },
    { r: 1.35, l: "🚀 1.35×", n: "Çok hızlı" }
  ];
  function curSpeedIdx() {
    var r = +(A.st().rate || 0.95), best = 1, bd = 9;
    SPEEDS.forEach(function (x, i) { var d = Math.abs(x.r - r); if (d < bd) { bd = d; best = i; } });
    return best;
  }
  function setSpeed(r) {
    var st = A.st(); st.rate = +r; A.save();
    try { if (window.Android && Android.setRate) Android.setRate(String(st.rate)); } catch (e) { }
  }
  function controls(s) {
    if (s.k === "ask" || T.thinking) {
      return '<div class="talk-bar ask"><div>' + (A.chatCanMic && A.chatCanMic() ? '<button class="mic" data-act="talkMic" aria-label="Sesli sor">🎤</button>' : "") +
        '<input id="talkIn" maxlength="200" placeholder="Puhu\'ya sor… (ör. fosil nedir?)" autocomplete="off" enterkeyhint="send"><button class="send" data-act="talkSend" aria-label="Gönder">➤</button></div></div>';
    }
    var si = curSpeedIdx();
    var spd = '<div class="tspd" role="group" aria-label="Ses hızı"><span>🔊 Hız:</span>' + SPEEDS.map(function (x, i) {
      return '<button type="button" class="sp-b' + (i === si ? " on" : "") + '" data-act="talkRate" data-r="' + x.r + '">' + x.l + "</button>";
    }).join("") + "</div>";
    return '<div class="talk-bar">' + spd + '<div class="tctl">' +
      '<button data-act="talkPrev" aria-label="Önceki"' + (T.i ? "" : " disabled") + ">" + ICO.prev + "</button>" +
      '<button class="big" data-act="talkPlay" aria-label="' + (T.paused ? "Devam et" : "Durdur") + '">' + (T.paused ? ICO.play : ICO.pause) + "</button>" +
      '<button data-act="talkNext" aria-label="Sonraki">' + ICO.next + "</button></div></div>";
  }
  function vTalk() {
    if (!T) { T = session([askScene("Merhaba" + (nm() ? " " + nm() : "") + "! 👋 Ben Puhu. Bana bir şey sor, sana tahtada anlatayım. Mikrofona dokunabilir ya da yazabilirsin.")]); T.scenes[0].segs[0].opts = []; }
    var p = pos(), sc = T.scenes[p.sc], s = seg();
    var figHtml = sc.fig && !T.thinking && window.ZG && ZG.figHtml ? '<div class="bfig">' + ZG.figHtml(sc.fig, "board") + "</div>" : "";
    var lines;
    if (T.thinking) {
      lines = '<p class="bl think">🤔 Düşünüyorum…</p>';
    } else if (sc.isDlg) {
      // Diyalog sahnesi: başlık + görsel + yalnızca aktif konuşma balonu (ekrana %100 sığar!)
      lines = '<h3 class="bt">' + fmt(sc.title || "") + "</h3>" + figHtml + segHtml(s, true);
    } else if (sc.fig && p.j > 0 && (s.k === "line" || s.k === "ex" || s.k === "tip")) {
      lines = segHtml(sc.segs[0], false) + figHtml + segHtml(s, true);
    } else {
      lines = sc.segs.slice(0, p.j + 1).map(function (x, k) {
        return (x.k === "siklar" ? siklarHtml(x, k === p.j, sc.segs.slice(k, p.j + 1)) : segHtml(x, k === p.j)) + (k === 0 && figHtml ? figHtml : "");
      }).join("");
    }
    var pct = Math.round((T.i + 1) / T.flat.length * 100);
    var bubble = T.thinking ? "🙋 " + h(T.thinking) : sc.q ? "🙋 " + h(sc.q) : sc.src ? sc.src : "";
    var vbar = "";
    if (sc.hasNat && !T.thinking) {
      var nat = useNatural();
      vbar = '<div class="vbar" role="group" aria-label="Ses seçimi">' +
        '<button type="button" class="vb' + (nat ? " on" : "") + '" data-act="talkNat" data-v="1">' + (sc.isDlg ? "🎭 Aydın & Elif" : "🎙️ Aydın") + "</button>" +
        '<button type="button" class="vb' + (!nat ? " on" : "") + '" data-act="talkNat" data-v="0">🤖 Cihaz</button></div>';
    }
    var buyut = '<span class="bfull">' + (full && canTurn() ? '<button data-act="talkTurn" aria-label="' + (wide ? "Dik çevir" : "Yan çevir") + '">' + ICO.turn + "</button>" : "") + '<button data-act="talkFull" aria-label="' + (full ? "Tam ekrandan çık" : "Tahtayı büyüt") + '">' + (full ? ICO.unfull : ICO.full) + "</button></span>";
    return A.header("🎬 Puhu Anlatıyor", COLOR, T.flat.length > 2 ? '<span class="pill">' + (T.i + 1) + "/" + T.flat.length + "</span>" : "") +
      '<main class="talk ' + (T.g || "wave") + (T.paused ? " paused" : "") + '">' +
      '<div class="stage">' + talkOwl() + '<div class="sinfo">' + (bubble ? '<div class="sbub">' + bubble + "</div>" : "") + '<div class="tstate"></div></div></div>' +
      '<div class="bwrap">' + buyut + '<div class="board" id="board">' + (T.flat.length > 2 ? '<div class="bprog"><i style="width:' + pct + '%"></i></div>' : "") +
      vbar +
      (sc.emoji && !T.thinking ? '<span class="bemoji">' + sc.emoji + "</span>" : "") + lines + "</div></div>" +
      '<div class="btray" aria-hidden="true"><i class="ch1"></i><i class="ch2"></i><i class="ch3"></i><i class="spg"></i></div></main>' + controls(s);
  }

  // ---------- tam ekran tahta ----------
  // Başlık, baykuş ve telefonun çubukları gizlenir, yazılar büyür. Geri tuşu önce tam ekrandan çıkarır.
  // Telefon yan çevrilince kendiliğinden açılır; çocuk yan ekranda kapattıysa telefonu yeniden çevirene kadar zorlanmaz.
  var full = false, wide = false, oto = false, elle = false;
  function canTurn() { return !!(window.Android && Android.boardFull); }
  function setFull(on, turn) {
    full = on; wide = on && !!turn;
    document.documentElement.classList.toggle("talk-full", full);
    try { if (canTurn()) Android.boardFull(full, wide); } catch (e) { }
  }
  // Yalnız çerçeve değişir: ses ve tahtaya yazma kesilmez
  function cerceve() {
    var o = document.querySelector(".bfull"), t; if (!o) return;
    t = document.createElement("div"); t.innerHTML = vTalk(); o.innerHTML = t.querySelector(".bfull").innerHTML; scrollBoard();
  }
  function yanEkran() {
    if (!onTalk()) { oto = elle = false; if (full) setFull(false); return; }
    var yan = innerWidth > innerHeight && innerHeight <= 520;
    if (yan) { if (!full && !elle) { setFull(true); oto = true; cerceve(); } return; }
    elle = false; if (oto) { oto = false; if (full) { setFull(false); cerceve(); } }
  }
  addEventListener("resize", yanEkran);

  // ---------- eylemler ----------
  function topicSession(sk, tk, from) {
    var S = A.subj(sk), Tp = A.topic(sk, tk), scenes = [], startIdx = +from || 0;
    Tp.lesson.slice(startIdx).forEach(function (L, k) { scenes.push(lessonScene(S, Tp, L, k === 0, startIdx + k)); });
    var nl = scenes.length, ak = akildaScene({ s: sk, t: tk }), z = quizScene(S, Tp); if (ak) scenes.push(ak); if (z) scenes.push(z);
    scenes.push(askScene(endText(true)));
    start(scenes, { s: sk, t: tk, nl: nl });
  }
  function toggleSlow() {
    var st = A.st(), r = st.rate || 0.95;
    if (r < 0.85) st.rate = st.fastRate || 0.95; else { st.fastRate = r; st.rate = 0.8; }
    A.save(); try { if (window.Android && Android.setRate) Android.setRate(String(st.rate)); } catch (e) { }
  }
  function replay() { if (!T) return; T.scenes.forEach(function (sc) { sc.segs.forEach(function (s) { if (s.k === "quiz") s.ans = null; if (s.conv) { s.log = s.log.slice(0, 1); s.opts = null; } }); }); T.i = 0; play(); }
  function quizAgain(d) {
    var sc = askScene(A.rnd(["Başka bir soru ister misin?", "Bir tane daha soralım mı?"]));
    sc.segs[0].opts = [{ l: "➡️ Bir soru daha", act: "talkQuiz", d: d || {} }, { l: "🙋 Başka şey soracağım", act: "talkReply", d: { r: "other" } }];
    return sc;
  }
  A.talk = { ask: ask, fromHtml: function (html, q) { start([htmlScene(html, q), askScene(endText())]); }, active: function () { return onTalk(); }, ekran: function () { if (full && !onTalk()) yanEkran(); } };
  A.onLeave.talk = function () {
    if (full) { setFull(false); oto = false; elle = true; cerceve(); return true; }
    awake(false); stopWrite(); stopAud(); if (T) { T.paused = true; T.wait = false; T.thinking = null; } clearTimeout(timer); };
  A.register({ talk: function () { if (!full) setTimeout(yanEkran, 0); return vTalk(); } }, {
    talk: function () { T = null; A.go({ name: "talk" }); setTimeout(play, 450); },
    talkTopic: function (d) { topicSession(d.s, d.t, d.i); },
    talkDoc: function (d) { var S = A.subj(d.s), Tp = A.topic(d.s, d.t); start([lessonScene(S, Tp, Tp.lesson[+d.i], true, +d.i), askScene(endText(true))], { s: d.s, t: d.t }); T.sec = +d.i; },
    talkTips: function (d) { examTips({ s: d.s, t: d.t }); },
    talkQuiz: quizAct = function (d) { var S = d.s ? A.subj(d.s) : null, Tp = d.t ? A.topic(d.s, d.t) : null, z = quizScene(S, Tp, null, A.rnd(["Bir soru daha geliyor!", "Sıradaki soru!", "Hazır mısın? İşte yeni soru!", "Hadi bakalım, bu soruyu da bil!"])); if (z) start([z, quizAgain(d.s ? { s: d.s, t: d.t } : {})], d.s ? { s: d.s, t: d.t } : null); },
    talkReply: function (d) {
      var s = seg(); if (!s || !s.conv) return;
      var R = puhuReply(d.r); s.log.push({ p: 0, t: R.me }, { p: 1, t: R.t }); s.opts = R.opts || (R.then ? [] : null);
      T.g = R.then === "slow" ? "g3" : "wave"; A.stopSpeak(); A.render(); scrollBoard();
      var el = document.querySelector(".talk"); if (el && d.r !== "no") { el.classList.add("happy"); setTimeout(function () { el.classList.remove("happy"); }, 1600); }
      say(R.t, function () {
        if (R.then === "simple") simpler(T.topic);
        else if (R.then === "slow") { var st = A.st(); if ((st.rate || 0.95) >= 0.85) toggleSlow(); replay(); }
        else if (R.then === "focus") { var i = document.getElementById("talkIn"); if (i) i.focus(); }
      }, 300);
    },
    talkFull: function () { setFull(!full); oto = false; elle = !full; cerceve(); if (elle) scrollTo(0, 0); },
    talkTurn: function () { oto = false; setFull(true, !wide); cerceve(); },
    // Yanlış yapılan tahta sorusu adım adım çözülür, sonra derse kalınan yerden dönülür
    talkCoz: function () {
      var s = seg(), i = T.i; if (!s || s.k !== "quiz" || s.coz) return;
      s.coz = 1; var sc = { emoji: "✏️", src: T.scenes[pos().sc].src, segs: cozum(s.P.raw, "Birlikte çözelim.", s.P) }, n = pos().sc + 1;
      A.stopSpeak(); stopAud(); clearTimeout(timer); T.wait = false;
      T.scenes.splice(n, 0, sc); if (T.topic && T.topic.nl >= n) T.topic.nl++;
      T.flat = []; T.scenes.forEach(function (x, a) { x.segs.forEach(function (y, b) { T.flat.push({ sc: a, j: b }); }); });
      T.i = i + 1; play();
    },
    talkPlay: function () { if (!T) return; if (T.paused) play(); else pause(); },
    talkPrev: function () { if (T && T.i > 0) { T.i--; play(); } },
    talkNext: function () { if (!T) return; var s = seg(); if (s.k === "quiz" && s.ans == null) return; next(); },
    talkReplay: function () { replay(); },
    talkSlow: function () {
      toggleSlow(); var st = A.st();
      A.toast(st.rate < 0.85 ? "🐢 Yavaş anlatıyorum" : "🙂 Normal hızda anlatıyorum"); play();
    },
    talkRate: function (d) {
      var r = +d.r; if (!r) return;
      setSpeed(r);
      var sp = SPEEDS.filter(function (x) { return Math.abs(x.r - r) < 0.05; })[0];
      A.toast("🔊 Hız: " + (sp ? sp.l + " (" + sp.n + ")" : r + "×"));
      if (aud) { try { aud.playbackRate = audRate(); } catch (e) { } var yz = wr && wr.metin; A.render(); if (yz) writeNow(yz); return; } // yazı kaldığı yerden sürer
      if (T && !T.paused) play(); else A.render();
    },
    talkNat: function (d) {
      var st = A.st(); st.natV = +d.v ? 1 : 0; A.save();
      stopAud(); A.stopSpeak();
      A.toast(st.natV ? "🎙️ Doğal stüdyo sesi açık" : "🤖 Cihaz sesi açık");
      if (T && T.topic) topicSession(T.topic.s, T.topic.t, 0);
    },
    talkAns: function (d) {
      var s = seg(); if (!s || s.k !== "quiz" || s.ans != null) return;
      var j = +d.j, P = s.P, ok = P.opts[j].c, st = A.st(), raw = P.raw; s.ans = j; st.answered++;
      if (ok) { st.correct++; st.stars++; A.touchStreak(); A.sfx.ok(); } else { A.sfx.bad(); A.addWrong(raw, { k: "chat", t: "🎬 Puhu Anlatıyor" }); }
      A.logAct(raw.s, 1, ok ? 1 : 0, ok ? 1 : 0);
      A.save(); A.render(); scrollBoard();
      var right = P.opts.filter(function (o) { return o.c; })[0];
      var el = document.querySelector(".talk"), fx = ok ? "happy" : "sad";
      if (el) { el.classList.add(fx); setTimeout(function () { el.classList.remove(fx); }, 2400); }
      say((ok ? A.rnd(["Harika, doğru cevap!", "Süpersin, bildin!", "Aferin, doğru!"]) : "Olmadı ama sorun değil. Doğru cevap: " + plain(right.x) + ".") + (raw.e ? " " + raw.e : ""), next, 700);
    },
    talkAsk: function (d) { ask(d.q); },
    talkSend: function () { var i = document.getElementById("talkIn"); if (!i) return; var v = i.value; i.value = ""; ask(v); },
    talkMic: function () { pause(); if (A.chatMic) A.chatMic(); },
    talkChat: function () { pause(); A.go({ name: "chat" }, true); }
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Enter" && ev.target && ev.target.id === "talkIn") { ev.preventDefault(); var v = ev.target.value; ev.target.value = ""; ask(v); }
  });
})();
