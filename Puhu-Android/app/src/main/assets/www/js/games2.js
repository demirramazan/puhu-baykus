// Yeni oyunlar: Hafıza Kartları, Kelime Avı, Harf Karıştır, Kesir Pizzacısı, Saat Ustası, Sayı Doğrusu, Market Kasası
(function () {
  "use strict";
  var A = window.AB; if (!A || !A.MATCH_SETS) return;
  var h = A.h, fmt = A.fmt;
  function G() { var st = A.st(); st.game = st.game || {}; st.game.best = st.game.best || {}; return st.game; }
  function finish(key, stars, add) { var g = G(); g.best[key] = Math.max(g.best[key] || 0, stars); var st = A.st(); st.stars += add; A.touchStreak(); A.save(); A.gameDone(); if (stars >= 2) A.confetti(); A.sfx.win(); }
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function resultHtml(title, color, stars, head, lines, again) {
    return A.header(title, color) + '<main class="wrap result"><div class="res-card" style="--c:' + color + '">' + A.owl(104, "bounce") +
      "<h2>" + head + '</h2><div class="bigstars">' + A.starsHtml(stars, true) + '</div><div class="muted">' + lines + "</div></div>" +
      '<button class="wide-btn" style="--c:' + color + '" ' + again + ">🔄 Tekrar Oyna</button>" +
      '<button class="wide-btn ghost" style="--c:#F3722C" data-act="g2Back">🎮 Oyunlara Dön</button></main>';
  }
  function fbHtml(ok, title, text) { return '<div class="fb ' + (ok ? "ok" : "bad") + '" id="fb">' + A.owl(48, ok ? "bounce" : "") + "<div><b>" + title + "</b>" + (text ? "<p>" + text + "</p>" : "") + "</div></div>"; }
  function scrollFb() { var f = document.getElementById("fb"); if (f && f.scrollIntoView) f.scrollIntoView({ behavior: "smooth", block: "center" }); }
  function setPicker(act, sets, info, bestKey) {
    var g = G();
    return '<div class="info">' + info + '</div><div class="list">' + sets.map(function (S) {
      var b = g.best[bestKey + S.key];
      return '<button class="topic" style="--c:' + S.color + '" data-act="' + act + '" data-k="' + S.key + '"><span class="num">' + S.emoji + '</span><span class="tt"><b>' + S.name + "</b><small>" + (b ? "En iyi: " + "★".repeat(b) : "Henüz oynamadın") + '</small></span><span class="go">›</span></button>';
    }).join("") + "</div>";
  }
  var CWS = function () { return Object.keys(A.CW_SETS).map(function (k) { var S = A.CW_SETS[k]; return { key: k, name: S.name, emoji: S.emoji, color: S.color, en: S.en, words: S.words }; }); };
  function cwSet(k) { return CWS().filter(function (s) { return s.key === k; })[0]; }

  // =============== 1) HAFIZA KARTLARI ===============
  var MM = null, mmTimer = null;
  function vMemHome() {
    return A.header("🧠 Hafıza Kartları", "#9B5DE5") + '<main class="wrap">' +
      setPicker("memStart", A.MATCH_SETS, "Kartlar ters duruyor! İki kart aç; birbirinin eşiyse açık kalır. Hepsini <b>en az hamlede</b> bul. 🧠", "mem_") + "</main>";
  }
  function memStart(k) {
    var M = A.MATCH_SETS.filter(function (m) { return m.key === k; })[0];
    var pairs = A.shuffle(M.pairs.slice()).slice(0, 6), cards = [];
    pairs.forEach(function (p, i) { cards.push({ p: i, s: 0, t: p[0] }); cards.push({ p: i, s: 1, t: p[1] }); });
    MM = { M: M, cards: A.shuffle(cards), open: [], done: {}, moves: 0, lock: false, over: false, n: pairs.length, start: Date.now() };
    A.go({ name: "mem" }, A.cur().name === "mem");
  }
  function vMem() {
    if (!MM) return vMemHome();
    var M = MM.M, found = Object.keys(MM.done).length;
    if (MM.over) {
      var stars = MM.moves <= MM.n + 3 ? 3 : MM.moves <= MM.n + 7 ? 2 : 1;
      return resultHtml("🧠 " + M.name, M.color, stars, "Hepsini buldun! 🎉", MM.moves + " hamle · " + A.mmss((MM.end - MM.start) / 1000) + " · ⭐ +4", 'data-act="memStart" data-k="' + M.key + '"');
    }
    var cards = MM.cards.map(function (c, i) {
      var up = MM.done[c.p] || MM.open.indexOf(i) >= 0;
      return '<button class="memc' + (up ? " up" : "") + (MM.done[c.p] ? " done" : "") + (c.s ? " b" : "") + '" data-act="memFlip" data-i="' + i + '"' + (MM.done[c.p] ? " disabled" : "") + '><span class="back">🦉</span><span class="front">' + h(c.t) + "</span></button>";
    }).join("");
    return A.header("🧠 " + M.name, M.color, '<span class="pill">' + found + "/" + MM.n + "</span>") +
      '<main class="wrap"><p class="hint">Hamle: <b>' + MM.moves + "</b> · Eşini bul: mor kartın eşi turuncu karttır 🃏</p>" +
      '<div class="mem-grid" style="--c:' + M.color + '">' + cards + "</div></main>";
  }

  // =============== 2) KELİME AVI ===============
  var WS = null;
  var ALPHA_TR = "ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ", ALPHA_EN = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  function vWsHome() {
    return A.header("🔎 Kelime Avı", "#2A9D8F") + '<main class="wrap">' +
      setPicker("wsStart", CWS(), "Harflerin arasına kelimeler saklandı! İpucunu oku, kelimenin <b>ilk harfine</b> sonra <b>son harfine</b> dokun. Kelimeler soldan sağa, yukarıdan aşağıya ya da çapraz olabilir. 🔎", "ws_") + "</main>";
  }
  function wsBuild(S) {
    var N = 9, dirs = [[1, 0], [0, 1], [1, 1]], grid = [], placed = [];
    for (var y = 0; y < N; y++) { grid.push([]); for (var x = 0; x < N; x++) grid[y].push(""); }
    var pool = A.shuffle(S.words.filter(function (w) { return Array.from(w[0]).length >= 3 && Array.from(w[0]).length <= N; }));
    for (var wi = 0; wi < pool.length && placed.length < 7; wi++) {
      var a = Array.from(pool[wi][0]), ok = false;
      for (var t = 0; t < 150 && !ok; t++) {
        var d = A.rnd(dirs), sx = ri(0, N - 1 - d[0] * (a.length - 1)), sy = ri(0, N - 1 - d[1] * (a.length - 1)), fits = true;
        for (var i = 0; i < a.length; i++) { var c = grid[sy + d[1] * i][sx + d[0] * i]; if (c && c !== a[i]) { fits = false; break; } }
        if (!fits) continue;
        var cells = [];
        for (i = 0; i < a.length; i++) { grid[sy + d[1] * i][sx + d[0] * i] = a[i]; cells.push((sx + d[0] * i) + "," + (sy + d[1] * i)); }
        placed.push({ a: a, w: pool[wi][0], c: pool[wi][1], cells: cells }); ok = true;
      }
    }
    var AL = S.en ? ALPHA_EN : ALPHA_TR;
    for (y = 0; y < N; y++) for (x = 0; x < N; x++) if (!grid[y][x]) grid[y][x] = AL.charAt(ri(0, AL.length - 1));
    return { N: N, grid: grid, words: placed };
  }
  function wsStart(k) {
    var S = cwSet(k);
    WS = { S: S, pz: wsBuild(S), first: null, found: {}, hints: 0, flash: null, hintCell: null, over: false, start: Date.now() };
    A.go({ name: "ws" }, A.cur().name === "ws");
  }
  function vWs() {
    if (!WS) return vWsHome();
    var S = WS.S, pz = WS.pz, nf = Object.keys(WS.found).length;
    if (WS.over) {
      var stars = WS.hints === 0 ? 3 : WS.hints <= 2 ? 2 : 1;
      return resultHtml("🔎 Kelime Avı", S.color, stars, "Bütün kelimeleri avladın! 🎉", pz.words.length + " kelime · " + WS.hints + " ipucu · " + A.mmss((WS.end - WS.start) / 1000) + " · ⭐ +5", 'data-act="wsStart" data-k="' + S.key + '"');
    }
    var foundCells = {}; pz.words.forEach(function (w, i) { if (WS.found[i]) w.cells.forEach(function (k) { foundCells[k] = true; }); });
    var cells = "";
    for (var y = 0; y < pz.N; y++) for (var x = 0; x < pz.N; x++) {
      var k = x + "," + y, cls = "ws-c" + (foundCells[k] ? " f" : "") + (WS.first === k ? " s" : "") + (WS.flash && WS.flash.indexOf(k) >= 0 ? " bad" : "") + (WS.hintCell === k ? " hint" : "");
      cells += '<button class="' + cls + '" data-act="wsCell" data-k="' + k + '">' + pz.grid[y][x] + "</button>";
    }
    var clues = pz.words.map(function (w, i) {
      var f = WS.found[i];
      return '<div class="ws-clue' + (f ? " f" : "") + '"><b>' + (f ? "✔ " + h(w.w) : h(w.a[0]) + " " + Array(w.a.length).join("_ ") + "<small>(" + w.a.length + ")</small>") + "</b><span>" + h(w.c) + "</span></div>";
    }).join("");
    return A.header("🔎 " + S.name, S.color, '<span class="pill">' + nf + "/" + pz.words.length + "</span>") +
      '<main class="wrap"><p class="hint">' + (WS.first ? "Şimdi kelimenin <b>son harfine</b> dokun 👆" : "Kelimenin <b>ilk harfine</b> dokun 👆") + "</p>" +
      '<div class="ws-grid" style="--c:' + S.color + ";grid-template-columns:repeat(" + pz.N + ',minmax(0,1fr))">' + cells + "</div>" +
      '<button class="wide-btn ghost" style="--c:' + S.color + '" data-act="wsHint">💡 İpucu: bir kelimenin yerini göster</button>' +
      '<div class="ws-clues">' + clues + "</div></main>";
  }
  function wsTap(k) {
    if (!WS || WS.over) return;
    WS.flash = null; WS.hintCell = null;
    if (!WS.first) { WS.first = k; A.sfx.tap(); A.render(); return; }
    if (WS.first === k) { WS.first = null; A.render(); return; }
    var p = WS.first.split(",").map(Number), q = k.split(",").map(Number), dx = q[0] - p[0], dy = q[1] - p[1];
    var steps = Math.max(Math.abs(dx), Math.abs(dy)), line = [];
    if (dx === 0 || dy === 0 || Math.abs(dx) === Math.abs(dy)) {
      var sx = dx ? dx / Math.abs(dx) : 0, sy = dy ? dy / Math.abs(dy) : 0;
      for (var i = 0; i <= steps; i++) line.push((p[0] + sx * i) + "," + (p[1] + sy * i));
    }
    var hit = -1;
    if (line.length) {
      var rev = line.slice().reverse().join("|"), fw = line.join("|");
      WS.pz.words.forEach(function (w, wi) { var c = w.cells.join("|"); if (!WS.found[wi] && (c === fw || c === rev)) hit = wi; });
    }
    WS.first = null;
    if (hit >= 0) {
      WS.found[hit] = true; A.sfx.ok(); A.toast("✔ " + WS.pz.words[hit].w + "!");
      if (Object.keys(WS.found).length === WS.pz.words.length) { WS.over = true; WS.end = Date.now(); finish("ws_" + WS.S.key, WS.hints === 0 ? 3 : WS.hints <= 2 ? 2 : 1, 5); A.render(true); return; }
    } else { WS.flash = line.length ? line : [k]; A.sfx.bad(); }
    A.render();
  }

  // =============== 3) HARF KARIŞTIR ===============
  var AN = null;
  function vAnHome() {
    return A.header("🔤 Harf Karıştır", "#E76F51") + '<main class="wrap">' +
      setPicker("anStart", CWS(), "Harfler karışmış! İpucunu oku, harflere doğru sırayla dokunarak kelimeyi oluştur. 6 kelime seni bekliyor. 🔤", "an_") + "</main>";
  }
  function anRound() {
    var w = AN.words[AN.k], a = w.a.slice(), sh;
    for (var t = 0; t < 10; t++) { sh = A.shuffle(a.slice()); if (sh.join("") !== a.join("")) break; }
    AN.tiles = sh.map(function (ch) { return { ch: ch, used: false }; }); AN.picked = []; AN.state = "play"; AN.usedHint = false;
  }
  function anStart(k) {
    var S = cwSet(k), words = A.shuffle(S.words.filter(function (w) { var n = Array.from(w[0]).length; return n >= 3 && n <= 9; })).slice(0, 6);
    AN = { S: S, words: words.map(function (w) { return { a: Array.from(w[0]), w: w[0], c: w[1] }; }), k: 0, score: 0, hints: 0, over: false };
    anRound();
    A.go({ name: "an" }, A.cur().name === "an");
  }
  function vAn() {
    if (!AN) return vAnHome();
    var S = AN.S;
    if (AN.over) {
      var stars = AN.score >= 6 ? 3 : AN.score >= 4 ? 2 : 1;
      return resultHtml("🔤 Harf Karıştır", S.color, stars, AN.score >= 4 ? "Kelime ustası! 🎉" : "İyi denedin! 💪", AN.score + "/" + AN.words.length + " kelimeyi ipucusuz buldun · ⭐ +" + AN.score, 'data-act="anStart" data-k="' + S.key + '"');
    }
    var w = AN.words[AN.k], slots = "";
    for (var i = 0; i < w.a.length; i++) {
      var ti = AN.picked[i];
      slots += '<span class="an-slot' + (ti != null ? " on" : "") + (AN.state === "bad" ? " bad" : "") + (AN.state === "ok" || AN.state === "show" ? " ok" : "") + '">' + (ti != null ? h(AN.tiles[ti].ch) : AN.state === "show" ? h(w.a[i]) : "") + "</span>";
    }
    var tiles = AN.tiles.map(function (t, j) { return '<button class="an-tile' + (t.used ? " used" : "") + '" data-act="anTile" data-j="' + j + '"' + (t.used || AN.state !== "play" ? " disabled" : "") + ">" + h(t.ch) + "</button>"; }).join("");
    var bottom = "";
    if (AN.state === "play") bottom = '<div class="an-tools"><button class="kb wide" data-act="anDel">⌫ Sil</button><button class="kb wide" data-act="anHint">💡 İpucu</button><button class="kb wide" data-act="anPass">🏳️ Pas</button></div>';
    else if (AN.state === "bad") bottom = fbHtml(false, "Olmadı, bir daha dene! 🤔", "Harflerin sırası doğru değil.") + '<button class="wide-btn" style="--c:' + S.color + '" data-act="anClear">🔄 Tekrar Dene</button>';
    else bottom = fbHtml(AN.state === "ok", AN.state === "ok" ? "Harika! ⭐" : "Cevap: " + h(w.w), h(w.w) + ": " + h(w.c)) + '<button class="wide-btn" style="--c:' + S.color + '" data-act="anNext">' + (AN.k + 1 < AN.words.length ? "Sonraki Kelime ➜" : "Sonucu Gör") + "</button>";
    return A.header("🔤 " + S.name, S.color, '<span class="pill">' + (AN.k + 1) + "/" + AN.words.length + "</span>") +
      '<main class="wrap"><div class="qcard"><div class="qtext">💬 ' + h(w.c) + "</div></div>" +
      '<div class="an-slots" style="--c:' + S.color + '">' + slots + '</div><div class="an-tiles" style="--c:' + S.color + '">' + tiles + "</div>" + bottom + "</main>";
  }
  function anCheck() {
    var w = AN.words[AN.k];
    if (AN.picked.length < w.a.length) return;
    var got = AN.picked.map(function (j) { return AN.tiles[j].ch; }).join("");
    if (got === w.a.join("")) { AN.state = "ok"; if (!AN.usedHint) { AN.score++; A.st().stars++; A.save(); } A.sfx.ok(); }
    else { AN.state = "bad"; A.sfx.bad(); }
  }

  // =============== 4) KESİR PİZZACISI ===============
  var PZ = null;
  function pizzaSvg(n, filled, act, size, eaten) {
    var r = 88, cx = 100, cy = 100, out = '<svg class="pizza" viewBox="0 0 200 200" width="' + (size || 200) + '" height="' + (size || 200) + '"><circle cx="100" cy="100" r="96" fill="#D9A066"/>';
    for (var i = 0; i < n; i++) {
      var a1 = (i / n) * 2 * Math.PI - Math.PI / 2, a2 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
      var x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1), x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
      var on = filled[i], gone = eaten && eaten[i], d = n === 1 ? "" : "M100,100 L" + x1.toFixed(2) + "," + y1.toFixed(2) + " A" + r + "," + r + " 0 0,1 " + x2.toFixed(2) + "," + y2.toFixed(2) + " Z";
      out += '<path d="' + d + '" fill="' + (gone ? "#FFF7E6" : on ? "#E63946" : "#FFD166") + '" stroke="#B5651D" stroke-width="2.5"' + (gone ? ' stroke-dasharray="5 4"' : "") + (act ? ' data-act="' + act + '" data-i="' + i + '"' : "") + "/>";
      if (on && !gone) { var am = (a1 + a2) / 2, pr = r * 0.6; out += '<circle cx="' + (cx + pr * Math.cos(am)).toFixed(1) + '" cy="' + (cy + pr * Math.sin(am)).toFixed(1) + '" r="' + Math.max(4, 12 - n) + '" fill="#9D0208" pointer-events="none"/>'; }
    }
    return out + "</svg>";
  }
  function fr(a, b) { return "[[" + a + "/" + b + "]]"; }
  function pzRound(t) {
    var b = ri(2, 10), a = ri(1, b - 1);
    if (t === "make") return { t: t, a: a, b: b, sel: {} };
    if (t === "read" || t === "left") {
      var cor = t === "read" ? [a, b] : [b - a, b], set = {}, opts = [cor];
      set[cor.join("/")] = 1;
      [[t === "read" ? b - a : a, b], [a, b + 1], [b, a], [Math.max(1, a - 1), b], [a + 1, b]].forEach(function (o) { if (opts.length < 4 && o[0] > 0 && o[1] > 1 && !set[o.join("/")]) { set[o.join("/")] = 1; opts.push(o); } });
      while (opts.length < 4) { var o = [ri(1, 9), ri(2, 10)]; if (!set[o.join("/")]) { set[o.join("/")] = 1; opts.push(o); } }
      return { t: t, a: a, b: b, opts: A.shuffle(opts.map(function (o) { return { x: fr(o[0], o[1]), c: o[0] === cor[0] && o[1] === cor[1] }; })) };
    }
    // compare: aynı payda ya da aynı pay
    var same = Math.random() < 0.5, l, r2;
    if (same) { var B = ri(3, 10), x = ri(1, B - 1), y = ri(1, B - 1); l = [x, B]; r2 = [y, B]; }
    else { var P = ri(1, 4), b1 = ri(P + 1, 10), b2 = ri(P + 1, 10); l = [P, b1]; r2 = [P, b2]; }
    var v1 = l[0] / l[1], v2 = r2[0] / r2[1], ans = v1 > v2 ? 0 : v1 < v2 ? 1 : 2;
    return { t: t, l: l, r: r2, ans: ans, opts: [{ x: "⬅️ Soldaki", c: ans === 0 }, { x: "Sağdaki ➡️", c: ans === 1 }, { x: "🟰 Eşit", c: ans === 2 }] };
  }
  function pzInit() {
    var types = A.shuffle(["make", "make", "make", "read", "read", "left", "compare", "compare"]);
    PZ = { rounds: types.map(pzRound), k: 0, score: 0, ans: null, over: false };
  }
  function pzStart() { pzInit(); A.go({ name: "pz" }, A.cur().name === "pz"); }
  function arr(n, k) { var o = []; for (var i = 0; i < n; i++) o.push(i < k); return o; }
  function vPz() {
    if (!PZ) pzInit();
    var C = "#E63946";
    if (PZ.over) {
      var stars = PZ.score >= 8 ? 3 : PZ.score >= 6 ? 2 : 1;
      return resultHtml("🍕 Kesir Pizzacısı", C, stars, PZ.score >= 6 ? "Usta pizzacı! 🍕🎉" : "Pizzacılığa devam! 💪", PZ.score + "/" + PZ.rounds.length + " sipariş doğru · ⭐ +" + PZ.score, 'data-act="pzStart"');
    }
    var R = PZ.rounds[PZ.k], body = "", answered = PZ.ans !== null;
    if (R.t === "make") {
      var cnt = Object.keys(R.sel).filter(function (i) { return R.sel[i]; }).length, fl = [];
      for (var i = 0; i < R.b; i++) fl.push(!!R.sel[i]);
      body = '<div class="qcard"><div class="qtext">🧑‍🍳 Müşteri, pizzanın ' + fmt(fr(R.a, R.b)) + " kadarının sucuklu olmasını istiyor! Pizza " + R.b + " eş dilime bölündü. Sucuklu olacak dilimlere dokun.</div></div>" +
        '<div class="pz-box">' + pizzaSvg(R.b, fl, answered ? null : "pzSlice", 230) + '<div class="pz-count">Seçtiğin: <b>' + fmt(fr(cnt, R.b)) + "</b></div></div>";
      if (!answered) body += '<button class="wide-btn" style="--c:' + C + '" data-act="pzServe">🍕 Servis Et</button>';
      else body += fbHtml(PZ.ans, PZ.ans ? "Müşteri çok mutlu! 😋" : "Sipariş yanlış oldu 😕", PZ.ans ? fmt(fr(R.a, R.b)) + ": " + R.b + " dilimin " + R.a + " tanesi." : "Payda " + R.b + " → pizza " + R.b + " dilim. Pay " + R.a + " → " + R.a + " dilimi seçmeliydin. Sen " + cnt + " dilim seçtin.");
    } else {
      var q;
      if (R.t === "read") q = '<div class="qtext">🍕 Pizzanın kırmızı (sucuklu) kısmı hangi kesirle gösterilir?</div>' + '<div class="pz-box">' + pizzaSvg(R.b, arr(R.b, R.a), null, 200) + "</div>";
      else if (R.t === "left") q = '<div class="qtext">😋 ' + R.b + " dilimlik pizzanın " + R.a + " dilimini yedin (kesikli dilimler). Geriye pizzanın kaçta kaçı kaldı?</div>" + '<div class="pz-box">' + pizzaSvg(R.b, arr(R.b, R.b), null, 200, arr(R.b, R.a)) + "</div>";
      else q = '<div class="qtext">⚖️ Hangi tabakta daha çok sucuklu pizza var?</div><div class="pz-two"><div>' + pizzaSvg(R.l[1], arr(R.l[1], R.l[0]), null, 140) + "<b>" + fmt(fr(R.l[0], R.l[1])) + "</b></div><div>" + pizzaSvg(R.r[1], arr(R.r[1], R.r[0]), null, 140) + "<b>" + fmt(fr(R.r[0], R.r[1])) + "</b></div></div>";
      body = '<div class="qcard">' + q + "</div>" + '<div class="opts">' + R.opts.map(function (o, j) {
        var cls = answered ? (o.c ? "ok" : PZ.pick === j ? "bad" : "dim") : "";
        return '<button class="opt ' + cls + '" data-act="pzPick" data-j="' + j + '"' + (answered ? " disabled" : "") + '><span class="L">' + "ABCD"[j] + '</span><span class="ot">' + fmt(o.x) + "</span></button>";
      }).join("") + "</div>";
      if (answered) {
        var ex = R.t === "read" ? "Pizza " + R.b + " dilim (payda), kırmızı dilim sayısı " + R.a + " (pay)." :
          R.t === "left" ? R.b + " dilimden " + R.a + " tanesi yendi, " + (R.b - R.a) + " dilim kaldı → " + fmt(fr(R.b - R.a, R.b)) :
          R.l[1] === R.r[1] ? "Paydalar eşitse payı büyük olan kesir daha büyüktür." : "Paylar eşitse paydası küçük olan daha büyüktür, çünkü dilimler daha iridir! 🍕";
        body += fbHtml(PZ.ans, PZ.ans ? "Doğru! ⭐" : "Bu sefer olmadı", ex);
      }
    }
    if (answered) body += '<button class="wide-btn" style="--c:' + C + '" data-act="pzNext">' + (PZ.k + 1 < PZ.rounds.length ? "Sonraki Sipariş ➜" : "Sonucu Gör") + "</button>";
    return A.header("🍕 Kesir Pizzacısı", C, '<span class="pill">' + (PZ.k + 1) + "/" + PZ.rounds.length + "</span>") +
      '<div class="pbar" style="--c:' + C + '"><i style="width:' + Math.round((PZ.k + (answered ? 1 : 0)) / PZ.rounds.length * 100) + '%"></i></div><main class="wrap">' + body + "</main>";
  }
  function pzAnswer(ok) { PZ.ans = ok; if (ok) { PZ.score++; A.sfx.ok(); } else A.sfx.bad(); A.render(); scrollFb(); }

  // =============== 5) SAAT USTASI ===============
  var CL = null;
  var NOM = ["on iki", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz", "on", "on bir", "on iki"];
  var ACC = ["on ikiyi", "biri", "ikiyi", "üçü", "dördü", "beşi", "altıyı", "yediyi", "sekizi", "dokuzu", "onu", "on biri", "on ikiyi"];
  var DAT = ["on ikiye", "bire", "ikiye", "üçe", "dörde", "beşe", "altıya", "yediye", "sekize", "dokuza", "ona", "on bire", "on ikiye"];
  var MINW = { 5: "beş", 10: "on", 15: "çeyrek", 20: "yirmi", 25: "yirmi beş" };
  function h12(x) { x = x % 12; return x === 0 ? 12 : x; }
  function timeWords(H, M) {
    var hh = h12(H);
    if (M === 0) return "Saat " + NOM[hh];
    if (M === 30) return "Saat " + NOM[hh] + " buçuk";
    if (M < 30) return "Saat " + ACC[hh] + " " + MINW[M] + " geçiyor";
    return "Saat " + DAT[h12(hh + 1)] + " " + MINW[60 - M] + " var";
  }
  function clockSvg(H, M, size) {
    var o = '<svg class="clock" viewBox="0 0 200 200" width="' + (size || 210) + '" height="' + (size || 210) + '"><circle cx="100" cy="100" r="94" fill="#fff" stroke="#3A86FF" stroke-width="8"/>';
    for (var i = 0; i < 60; i++) { var a = i * 6 * Math.PI / 180, r1 = i % 5 ? 84 : 78; o += '<line x1="' + (100 + r1 * Math.sin(a)).toFixed(1) + '" y1="' + (100 - r1 * Math.cos(a)).toFixed(1) + '" x2="' + (100 + 88 * Math.sin(a)).toFixed(1) + '" y2="' + (100 - 88 * Math.cos(a)).toFixed(1) + '" stroke="#555" stroke-width="' + (i % 5 ? 1.2 : 3) + '"/>'; }
    for (i = 1; i <= 12; i++) { var b = i * 30 * Math.PI / 180; o += '<text x="' + (100 + 64 * Math.sin(b)).toFixed(1) + '" y="' + (100 - 64 * Math.cos(b) + 7).toFixed(1) + '" text-anchor="middle" font-size="19" font-weight="800" fill="#2B2D42">' + i + "</text>"; }
    var ha = ((H % 12) + M / 60) * 30 * Math.PI / 180, ma = M * 6 * Math.PI / 180;
    o += '<line x1="100" y1="100" x2="' + (100 + 44 * Math.sin(ha)).toFixed(1) + '" y2="' + (100 - 44 * Math.cos(ha)).toFixed(1) + '" stroke="#2B2D42" stroke-width="8" stroke-linecap="round"/>';
    o += '<line x1="100" y1="100" x2="' + (100 + 72 * Math.sin(ma)).toFixed(1) + '" y2="' + (100 - 72 * Math.cos(ma)).toFixed(1) + '" stroke="#EF476F" stroke-width="5" stroke-linecap="round"/>';
    return o + '<circle cx="100" cy="100" r="7" fill="#2B2D42"/></svg>';
  }
  function tStr(H, M) { return pad(H) + ":" + pad(M); }
  function clRound(t) {
    var H = ri(1, 12), M = ri(0, 11) * 5;
    if (t === "set") return { t: t, H: H, M: M, uH: 12, uM: 0 };
    var opts, cor, set = {};
    if (t === "read") {
      cor = tStr(H, M); opts = [cor]; set[cor] = 1;
      [tStr(h12(H + 1), M), tStr(h12(M / 5 || 12), (H % 12) * 5), tStr(H, (M + 15) % 60), tStr(h12(H + 11), M), tStr(H, (M + 30) % 60)].forEach(function (x) { if (opts.length < 4 && !set[x]) { set[x] = 1; opts.push(x); } });
    } else if (t === "words") {
      cor = timeWords(H, M); opts = [cor]; set[cor] = 1;
      [timeWords(h12(H + 1), M), timeWords(H, (M + 30) % 60), timeWords(h12(H + 11), M), timeWords(H, M === 0 ? 15 : 60 - M)].forEach(function (x) { if (opts.length < 4 && !set[x]) { set[x] = 1; opts.push(x); } });
    } else {
      var sh = ri(8, 17), sm = ri(0, 11) * 5, dur = ri(3, 24) * 5, end = sh * 60 + sm + dur;
      var acts = ["🏊 Yüzme dersi", "🎹 Piyano kursu", "📖 Kitap okuma saati", "♟️ Satranç dersi", "🎨 Resim atölyesi", "⚽ Futbol antrenmanı"];
      t = "dur"; cor = tStr(Math.floor(end / 60) % 24, end % 60); opts = [cor]; set[cor] = 1;
      [end + 10, end - 10, end + 60, end - 5, end + 5].forEach(function (x) { var s = tStr(Math.floor(x / 60) % 24, x % 60); if (opts.length < 4 && !set[s]) { set[s] = 1; opts.push(s); } });
      return { t: t, q: A.rnd(acts) + " başladı: <b>" + tStr(sh, sm) + "</b>. Tam <b>" + dur + " dakika</b> sürdü. Saat kaçta bitti?", ex: tStr(sh, sm) + " + " + dur + " dk = " + cor + (dur >= 60 ? " (" + dur + " dk = " + Math.floor(dur / 60) + " saat " + (dur % 60) + " dk)" : ""), opts: A.shuffle(opts).map(function (x) { return { x: x, c: x === cor }; }) };
    }
    return { t: t, H: H, M: M, opts: A.shuffle(opts).map(function (x) { return { x: x, c: x === cor }; }) };
  }
  function clInit() {
    CL = { rounds: A.shuffle(["read", "read", "words", "words", "set", "set", "dur", "dur"]).map(clRound), k: 0, score: 0, ans: null, over: false };
  }
  function clStart() { clInit(); A.go({ name: "cl" }, A.cur().name === "cl"); }
  function vCl() {
    if (!CL) clInit();
    var C = "#3A86FF";
    if (CL.over) {
      var stars = CL.score >= 8 ? 3 : CL.score >= 6 ? 2 : 1;
      return resultHtml("⏰ Saat Ustası", C, stars, CL.score >= 6 ? "Tam bir saat ustası! ⏰🎉" : "Saatler seni bekliyor! 💪", CL.score + "/" + CL.rounds.length + " doğru · ⭐ +" + CL.score, 'data-act="clStart"');
    }
    var R = CL.rounds[CL.k], answered = CL.ans !== null, body;
    if (R.t === "set") {
      body = '<div class="qcard"><div class="qtext">🕹️ Akrep ve yelkovanı oynatarak saati <b>' + tStr(R.H, R.M) + "</b> yap.<br><small>(" + timeWords(R.H, R.M) + ")</small></div></div>" +
        '<div class="pz-box">' + clockSvg(R.uH, R.uM, 220) + '<div class="pz-count">Şu an: <b>' + tStr(R.uH, R.uM) + "</b></div></div>";
      if (!answered) body += '<div class="cl-ctl"><div><small>Akrep (saat)</small><button class="kb" data-act="clAdj" data-h="-1">−</button><button class="kb" data-act="clAdj" data-h="1">+</button></div><div><small>Yelkovan (5 dk)</small><button class="kb" data-act="clAdj" data-m="-5">−</button><button class="kb" data-act="clAdj" data-m="5">+</button></div></div>' +
        '<button class="wide-btn" style="--c:' + C + '" data-act="clSet">✓ Kontrol Et</button>';
      else body += fbHtml(CL.ans, CL.ans ? "Tam isabet! ⏰" : "Saat yanlış", "Kısa kalın ibre <b>akrep</b> saati, uzun kırmızı ibre <b>yelkovan</b> dakikayı gösterir. Doğrusu: " + tStr(R.H, R.M));
    } else {
      var q = R.t === "dur" ? '<div class="qtext">⏱️ ' + R.q + "</div>" :
        '<div class="qtext">' + (R.t === "read" ? "⏰ Saat kaçı gösteriyor?" : "🗣️ Bu saat nasıl okunur?") + '</div><div class="pz-box">' + clockSvg(R.H, R.M, 200) + "</div>";
      body = '<div class="qcard">' + q + '</div><div class="opts">' + R.opts.map(function (o, j) {
        var cls = answered ? (o.c ? "ok" : CL.pick === j ? "bad" : "dim") : "";
        return '<button class="opt ' + cls + '" data-act="clPick" data-j="' + j + '"' + (answered ? " disabled" : "") + '><span class="L">' + "ABCD"[j] + '</span><span class="ot">' + o.x + "</span></button>";
      }).join("") + "</div>";
      if (answered) body += fbHtml(CL.ans, CL.ans ? "Doğru! ⭐" : "Bu sefer olmadı", R.t === "dur" ? R.ex : "Akrep " + h12(R.H) + (R.M ? " ile " + h12(R.H + 1) + " arasında" : "'de") + ", yelkovan " + (R.M ? (R.M / 5) + " rakamında (" + R.M + " dk)" : "12'de") + ". → " + tStr(R.H, R.M) + " · " + timeWords(R.H, R.M));
    }
    if (answered) body += '<button class="wide-btn" style="--c:' + C + '" data-act="clNext">' + (CL.k + 1 < CL.rounds.length ? "Sonraki ➜" : "Sonucu Gör") + "</button>";
    return A.header("⏰ Saat Ustası", C, '<span class="pill">' + (CL.k + 1) + "/" + CL.rounds.length + "</span>") +
      '<div class="pbar" style="--c:' + C + '"><i style="width:' + Math.round((CL.k + (answered ? 1 : 0)) / CL.rounds.length * 100) + '%"></i></div><main class="wrap">' + body + "</main>";
  }
  function clAnswer(ok) { CL.ans = ok; if (ok) { CL.score++; A.sfx.ok(); } else A.sfx.bad(); A.render(); scrollFb(); }

  // =============== 6) SAYI DOĞRUSU ===============
  var NL = null;
  function nlInit() {
    var maxes = [100, 100, 1000, 1000, 10000, 10000], rounds = maxes.map(function (mx) {
      var step = mx / 100, v; do { v = ri(1, 99) * step + (mx >= 1000 ? ri(0, step - 1) : 0); } while (Math.abs(v - mx / 2) < mx * 0.04);
      return { max: mx, v: v, g: null, pts: 0 };
    });
    NL = { rounds: rounds, k: 0, total: 0, over: false };
  }
  function nlStart() { nlInit(); A.go({ name: "nl" }, A.cur().name === "nl"); }
  function fmtN(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
  function vNl() {
    if (!NL) nlInit();
    var C = "#8338EC";
    if (NL.over) {
      var avg = Math.round(NL.total / NL.rounds.length), stars = avg >= 85 ? 3 : avg >= 65 ? 2 : 1;
      return resultHtml("🎯 Sayı Doğrusu", C, stars, avg >= 85 ? "Keskin nişancı! 🎯🎉" : avg >= 65 ? "Çok iyi tahminler! 👏" : "Tahmin etmek pratikle gelişir! 💪", "Toplam puan: <b>" + NL.total + "</b> / " + NL.rounds.length * 100 + " · ⭐ +" + stars * 2, 'data-act="nlStart"');
    }
    var R = NL.rounds[NL.k], done = R.g !== null, ticks = "";
    for (var i = 0; i <= 10; i++) ticks += '<i style="left:' + i * 10 + '%"' + (i === 5 ? ' class="mid"' : "") + "></i>";
    var body = '<div class="qcard"><div class="qtext">🎯 <b>' + fmtN(R.v) + "</b> sayısı sayı doğrusunun neresinde? Doğrunun üzerine dokun!</div></div>" +
      '<div class="nl-wrap" style="--c:' + C + '"><div class="nl-hit" data-act="nlTap" id="nl-hit"><div class="nl-line">' + ticks +
      (done ? '<b class="nl-g" style="left:' + (R.g / R.max * 100) + '%"><span>' + fmtN(R.g) + '</span></b><b class="nl-v" style="left:' + (R.v / R.max * 100) + '%"><span>' + fmtN(R.v) + "</span></b>" : "") +
      '</div></div><div class="nl-lab"><span>0</span><span>' + fmtN(R.max / 2) + "</span><span>" + fmtN(R.max) + "</span></div></div>";
    if (done) {
      var diff = Math.abs(R.g - R.v);
      body += fbHtml(R.pts >= 60, R.pts >= 90 ? "Tam on ikiden! 🎯 +" + R.pts : R.pts >= 60 ? "Çok yakın! 👏 +" + R.pts : "Biraz uzak kaldı 🙂 +" + R.pts, "Senin tahminin <b>" + fmtN(R.g) + "</b>, doğrusu <b>" + fmtN(R.v) + "</b> (fark " + fmtN(diff) + "). İpucu: önce ortadaki " + fmtN(R.max / 2) + " çizgisine göre sağda mı solda mı olduğunu düşün.") +
        '<button class="wide-btn" style="--c:' + C + '" data-act="nlNext">' + (NL.k + 1 < NL.rounds.length ? "Sonraki Hedef ➜" : "Sonucu Gör") + "</button>";
    } else body += '<p class="hint">Orta çizgi ' + fmtN(R.max / 2) + ", her küçük çizgi " + fmtN(R.max / 10) + " artar.</p>";
    return A.header("🎯 Sayı Doğrusu", C, '<span class="pill">🎯 ' + NL.total + "</span>") +
      '<div class="pbar" style="--c:' + C + '"><i style="width:' + Math.round((NL.k + (done ? 1 : 0)) / NL.rounds.length * 100) + '%"></i></div><main class="wrap">' + body + "</main>";
  }

  // =============== 7) MARKET KASASI ===============
  var MK = null;
  var ITEMS = [["🍞", "Ekmek", 8, 15], ["🥛", "Süt", 25, 40], ["🍎", "Elma (1 kg)", 20, 45], ["📓", "Defter", 15, 40], ["✏️", "Kalem", 5, 20], ["🧃", "Meyve suyu", 10, 25], ["🧀", "Peynir", 60, 120], ["🍫", "Çikolata", 10, 30], ["⚽", "Top", 80, 150], ["📚", "Hikâye kitabı", 40, 90], ["🥚", "Yumurta (10'lu)", 40, 70], ["🍌", "Muz (1 kg)", 40, 70], ["🧴", "Şampuan", 50, 95], ["🎨", "Boya kalemi", 30, 75]];
  var MONEY = [200, 100, 50, 20, 10, 5, 1];
  function mkRound() {
    var picks = A.shuffle(ITEMS.slice()).slice(0, ri(2, 3)).map(function (it) { return { e: it[0], n: it[1], p: ri(it[2], it[3]) }; });
    var total = picks.reduce(function (s, x) { return s + x.p; }, 0);
    var give = [50, 100, 200, 500].filter(function (g) { return g > total; })[0];
    if (Math.random() < 0.4) { var more = [100, 200, 500].filter(function (g) { return g > give; })[0]; if (more && total < 200) give = more; }
    var ch = give - total, set = {}, opts = [ch]; set[ch] = 1;
    [ch + 10, ch - 10, ch + 1, ch - 1, ch + 5].forEach(function (x) { if (opts.length < 4 && x > 0 && !set[x]) { set[x] = 1; opts.push(x); } });
    return { items: picks, total: total, give: give, change: ch, paid: [], step: 1, ok1: null, ok2: null, opts: A.shuffle(opts) };
  }
  function mkInit() { MK = { rounds: [mkRound(), mkRound(), mkRound(), mkRound(), mkRound()], k: 0, score: 0, over: false }; }
  function mkStart() { mkInit(); A.go({ name: "mk" }, A.cur().name === "mk"); }
  function moneyHtml(v, act, i) { return '<button class="money ' + (v >= 5 ? "note n" + v : "coin") + '"' + (act ? ' data-act="' + act + '" data-v="' + v + '"' + (i != null ? ' data-i="' + i + '"' : "") : " disabled") + ">" + v + " ₺</button>"; }
  function vMk() {
    if (!MK) mkInit();
    var C = "#06A77D";
    if (MK.over) {
      var stars = MK.score >= 9 ? 3 : MK.score >= 7 ? 2 : 1;
      return resultHtml("🛒 Market Kasası", C, stars, MK.score >= 7 ? "Kasada bir numara! 🛒🎉" : "Hesap yapmaya devam! 💪", MK.score + "/10 doğru · ⭐ +" + MK.score, 'data-act="mkStart"');
    }
    var R = MK.rounds[MK.k], paid = R.paid.reduce(function (s, x) { return s + x; }, 0);
    var basket = '<div class="mk-basket">' + R.items.map(function (it) { return '<div class="mk-item"><span class="e">' + it.e + "</span><b>" + h(it.n) + "</b><em>" + it.p + " ₺</em></div>"; }).join("") + "</div>";
    var body = '<div class="info">🛒 Alışveriş yapıyorsun! Önce sepetin tutarını <b>tam parayla</b> öde, sonra para üstünü hesapla.</div>' + basket;
    if (R.step === 1) {
      body += '<div class="qcard"><div class="qtext">💰 Sepetin toplamı kaç lira? Kasaya paraları koyarak <b>tam tutarı</b> öde.</div></div>' +
        '<div class="mk-tray"><small>Kasaya koyduğun: <b>' + paid + " ₺</b> (çıkarmak için paraya dokun)</small><div>" + (R.paid.length ? R.paid.map(function (v, i) { return moneyHtml(v, "mkTake", i); }).join("") : '<span class="muted">Henüz para koymadın</span>') + "</div></div>" +
        '<div class="mk-wallet">' + MONEY.map(function (v) { return moneyHtml(v, "mkPut"); }).join("") + "</div>" +
        '<button class="wide-btn" style="--c:' + C + '" data-act="mkPay">✓ Öde</button>';
    } else {
      body += fbHtml(R.ok1, R.ok1 ? "Tam para! 👏" : "Tutar yanlıştı", R.items.map(function (it) { return it.p; }).join(" + ") + " = <b>" + R.total + " ₺</b>" + (R.ok1 ? "" : " (sen " + paid + " ₺ ödedin)"));
      body += '<div class="qcard"><div class="qtext">🧾 Ertesi gün aynı alışverişi yaptın ve kasiyere <b>' + R.give + " ₺</b> verdin. Para üstü kaç lira olmalı?</div></div>" +
        '<div class="opts">' + R.opts.map(function (v, j) {
          var answered = R.ok2 !== null, cls = answered ? (v === R.change ? "ok" : R.pick === j ? "bad" : "dim") : "";
          return '<button class="opt ' + cls + '" data-act="mkPick" data-j="' + j + '"' + (answered ? " disabled" : "") + '><span class="L">' + "ABCD"[j] + '</span><span class="ot">' + v + " ₺</span></button>";
        }).join("") + "</div>";
      if (R.ok2 !== null) body += fbHtml(R.ok2, R.ok2 ? "Para üstü doğru! 💵" : "Para üstü yanlış", R.give + " − " + R.total + " = <b>" + R.change + " ₺</b>") +
        '<button class="wide-btn" style="--c:' + C + '" data-act="mkNext">' + (MK.k + 1 < MK.rounds.length ? "Sonraki Müşteri ➜" : "Sonucu Gör") + "</button>";
    }
    return A.header("🛒 Market Kasası", C, '<span class="pill">' + (MK.k + 1) + "/" + MK.rounds.length + "</span>") + '<main class="wrap">' + body + "</main>";
  }

  // =============== KAYIT ===============
  A.register(
    { memHome: vMemHome, mem: vMem, wsHome: vWsHome, ws: vWs, anHome: vAnHome, an: vAn, pz: vPz, cl: vCl, nl: vNl, mk: vMk },
    {
      g2Back: function () { A.back(); },
      memHome: function () { A.go({ name: "memHome" }); },
      memStart: function (d) { memStart(d.k); },
      memFlip: function (d) {
        if (!MM || MM.lock || MM.over) return;
        var i = +d.i, c = MM.cards[i];
        if (MM.done[c.p] || MM.open.indexOf(i) >= 0) return;
        MM.open.push(i); A.sfx.tap();
        if (MM.open.length === 2) {
          MM.moves++;
          var a = MM.cards[MM.open[0]], b = MM.cards[MM.open[1]];
          if (a.p === b.p) {
            MM.done[a.p] = true; MM.open = []; A.sfx.ok();
            if (Object.keys(MM.done).length === MM.n) { MM.over = true; MM.end = Date.now(); finish("mem_" + MM.M.key, MM.moves <= MM.n + 3 ? 3 : MM.moves <= MM.n + 7 ? 2 : 1, 4); A.render(true); return; }
          } else {
            MM.lock = true; clearTimeout(mmTimer);
            mmTimer = setTimeout(function () { if (!MM) return; MM.open = []; MM.lock = false; if (A.cur().name === "mem") A.render(); }, 1000);
          }
        }
        A.render();
      },
      wsHome: function () { A.go({ name: "wsHome" }); },
      wsStart: function (d) { wsStart(d.k); },
      wsCell: function (d) { wsTap(d.k); },
      wsHint: function () {
        if (!WS || WS.over) return;
        var left = WS.pz.words.map(function (w, i) { return i; }).filter(function (i) { return !WS.found[i]; });
        if (!left.length) return;
        var w = WS.pz.words[A.rnd(left)]; WS.hints++; WS.first = null; WS.hintCell = w.cells[0];
        A.toast("💡 " + w.w.charAt(0) + "… kelimesi parlayan harften başlıyor"); A.render();
      },
      anHome: function () { A.go({ name: "anHome" }); },
      anStart: function (d) { anStart(d.k); },
      anTile: function (d) { var j = +d.j; if (!AN || AN.state !== "play" || AN.tiles[j].used) return; AN.tiles[j].used = true; AN.picked.push(j); A.sfx.tap(); anCheck(); A.render(); if (AN.state !== "play") scrollFb(); },
      anDel: function () { if (!AN || !AN.picked.length) return; AN.tiles[AN.picked.pop()].used = false; A.render(); },
      anClear: function () { AN.tiles.forEach(function (t) { t.used = false; }); AN.picked = []; AN.state = "play"; A.render(); },
      anHint: function () {
        var w = AN.words[AN.k]; AN.usedHint = true; AN.hints++;
        // yanlış yerleşmiş harfleri geri al, sıradaki doğru harfi yerleştir
        var good = 0; while (good < AN.picked.length && AN.tiles[AN.picked[good]].ch === w.a[good]) good++;
        while (AN.picked.length > good) AN.tiles[AN.picked.pop()].used = false;
        var need = w.a[AN.picked.length];
        for (var j = 0; j < AN.tiles.length; j++) if (!AN.tiles[j].used && AN.tiles[j].ch === need) { AN.tiles[j].used = true; AN.picked.push(j); break; }
        anCheck(); A.render();
      },
      anPass: function () { AN.usedHint = true; AN.state = "show"; AN.picked = []; A.sfx.bad(); A.render(); scrollFb(); },
      anNext: function () { if (AN.k + 1 >= AN.words.length) { AN.over = true; finish("an_" + AN.S.key, AN.score >= 6 ? 3 : AN.score >= 4 ? 2 : 1, 0); A.render(true); return; } AN.k++; anRound(); A.render(true); },
      pzStart: function () { pzStart(); },
      pzSlice: function (d) { var R = PZ.rounds[PZ.k]; if (PZ.ans !== null) return; R.sel[d.i] = !R.sel[d.i]; A.sfx.tap(); A.render(); },
      pzServe: function () { var R = PZ.rounds[PZ.k], cnt = Object.keys(R.sel).filter(function (i) { return R.sel[i]; }).length; if (!cnt) { A.toast("Önce sucuklu olacak dilimlere dokun 🍕"); return; } pzAnswer(cnt === R.a); },
      pzPick: function (d) { if (PZ.ans !== null) return; PZ.pick = +d.j; pzAnswer(PZ.rounds[PZ.k].opts[PZ.pick].c); },
      pzNext: function () { if (PZ.k + 1 >= PZ.rounds.length) { PZ.over = true; finish("pz", PZ.score >= 8 ? 3 : PZ.score >= 6 ? 2 : 1, PZ.score); A.render(true); return; } PZ.k++; PZ.ans = null; PZ.pick = null; A.render(true); },
      clStart: function () { clStart(); },
      clAdj: function (d) { var R = CL.rounds[CL.k]; if (d.h) R.uH = h12(R.uH + +d.h + 12); if (d.m) { var t = R.uM + +d.m; if (t >= 60) { t -= 60; R.uH = h12(R.uH + 1); } if (t < 0) { t += 60; R.uH = h12(R.uH + 11); } R.uM = t; } A.sfx.tap(); A.render(); },
      clSet: function () { var R = CL.rounds[CL.k]; clAnswer(h12(R.uH) === h12(R.H) && R.uM === R.M); },
      clPick: function (d) { if (CL.ans !== null) return; CL.pick = +d.j; clAnswer(CL.rounds[CL.k].opts[CL.pick].c); },
      clNext: function () { if (CL.k + 1 >= CL.rounds.length) { CL.over = true; finish("cl", CL.score >= 8 ? 3 : CL.score >= 6 ? 2 : 1, CL.score); A.render(true); return; } CL.k++; CL.ans = null; CL.pick = null; A.render(true); },
      nlStart: function () { nlStart(); },
      nlTap: function (d, el, ev) {
        var R = NL.rounds[NL.k]; if (R.g !== null) return;
        var line = el.querySelector(".nl-line"), rc = line.getBoundingClientRect(), f = Math.max(0, Math.min(1, (ev.clientX - rc.left) / rc.width));
        var step = R.max >= 1000 ? R.max / 1000 : 1;
        R.g = Math.round(f * R.max / step) * step;
        var err = Math.abs(R.g - R.v) / R.max; R.pts = Math.max(0, Math.round(100 - err * 400)); NL.total += R.pts;
        if (R.pts >= 60) A.sfx.ok(); else A.sfx.bad();
        A.render(); scrollFb();
      },
      nlNext: function () { if (NL.k + 1 >= NL.rounds.length) { NL.over = true; var avg = Math.round(NL.total / NL.rounds.length), s = avg >= 85 ? 3 : avg >= 65 ? 2 : 1; finish("nl", s, s * 2); A.render(true); return; } NL.k++; A.render(true); },
      mkStart: function () { mkStart(); },
      mkPut: function (d) { var R = MK.rounds[MK.k]; if (R.paid.length >= 14) { A.toast("Kasa doldu, biraz para geri al 🙂"); return; } R.paid.push(+d.v); R.paid.sort(function (a, b) { return b - a; }); A.sfx.tap(); A.render(); },
      mkTake: function (d) { var R = MK.rounds[MK.k]; R.paid.splice(+d.i, 1); A.render(); },
      mkPay: function () {
        var R = MK.rounds[MK.k], paid = R.paid.reduce(function (s, x) { return s + x; }, 0);
        if (!paid) { A.toast("Önce cüzdandan paraya dokunarak kasaya koy 💵"); return; }
        R.ok1 = paid === R.total; R.step = 2; if (R.ok1) { MK.score++; A.sfx.ok(); } else A.sfx.bad(); A.render(); scrollFb();
      },
      mkPick: function (d) { var R = MK.rounds[MK.k]; if (R.ok2 !== null) return; R.pick = +d.j; R.ok2 = R.opts[R.pick] === R.change; if (R.ok2) { MK.score++; A.sfx.ok(); } else A.sfx.bad(); A.render(); scrollFb(); },
      mkNext: function () { if (MK.k + 1 >= MK.rounds.length) { MK.over = true; finish("mk", MK.score >= 9 ? 3 : MK.score >= 7 ? 2 : 1, MK.score); A.render(true); return; } MK.k++; A.render(true); }
    }
  );
  A.onLeave.mem = function () { clearTimeout(mmTimer); };
})();
