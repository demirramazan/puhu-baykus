// Çalışma Takibim: her konu için konu anlatımı okundu mu, testi çözüldü mü, videosu izlendi mi;
// ayrıca yapılan deneme sınavlarının listesi. Veriler: st.study (okundu), st.topics (test), st.watched (video), st.exams (deneme).
(function () {
  var A = window.AB;
  var AY = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
  function tarih(ms) { if (!ms) return ""; var d = new Date(ms); return d.getDate() + " " + AY[d.getMonth()]; }

  function subjStats(S) {
    var rows = S.topics.map(function (T) { return { T: T, x: A.topicStatus(S, T) }; });
    var n = 0, done = 0, r = 0, t = 0, tn = 0, v = 0, vn = 0;
    rows.forEach(function (o) {
      var x = o.x; n++; if (x.read) r++;
      if (x.hasTest) { tn++; if (x.test) t++; }
      if (x.hasVid) { vn++; if (x.watched) v++; }
      o.items = 1 + (x.hasTest ? 1 : 0) + (x.hasVid ? 1 : 0);
      o.done = (x.read ? 1 : 0) + (x.hasTest && x.test ? 1 : 0) + (x.hasVid && x.watched ? 1 : 0);
      done += o.done;
    });
    var items = rows.reduce(function (a, o) { return a + o.items; }, 0);
    return { rows: rows, r: r, n: n, t: t, tn: tn, v: v, vn: vn, pct: items ? Math.round(done / items * 100) : 0 };
  }

  // Sıradaki adım: derslerin sırasıyla, eksiği olan ilk konu
  function nextStep(all) {
    for (var i = 0; i < all.length; i++) {
      var S = all[i].S, rows = all[i].st.rows;
      for (var j = 0; j < rows.length; j++) {
        var o = rows[j], x = o.x;
        if (!x.read) return { S: S, T: o.T, tab: "ders", txt: "konu anlatımını oku" };
        if (x.hasTest && !x.test) return { S: S, T: o.T, tab: "test", txt: "testini çöz" };
        if (x.hasVid && !x.watched) return { S: S, T: o.T, tab: "video", txt: "videosunu izle" };
      }
    }
    return null;
  }

  function cell(on, extra, none) {
    if (none) return '<span class="c na">—</span>';
    return '<span class="c' + (on ? " on" : "") + '">' + (on ? "✅" : "⬜") + (extra ? "<small>" + extra + "</small>" : "") + "</span>";
  }

  function vTrack(c) {
    var st = A.st(), h = A.h, f = c.f || "all";
    var all = A.SUBJ.map(function (S) { return { S: S, st: subjStats(S) }; });
    var R = 0, N = 0, Tt = 0, TN = 0, V = 0, VN = 0, VS = 0;
    all.forEach(function (o) { R += o.st.r; N += o.st.n; Tt += o.st.t; TN += o.st.tn; V += o.st.v; VN += o.st.vn; });
    for (var wk in (st.watched || {})) { var w = st.watched[wk]; if (w && w.sec) VS += w.sec; }
    var ex = st.exams || [], nx = nextStep(all);

    var chips = '<div class="chips filt"><button class="chip big ' + (f === "all" ? "on" : "") + '" style="--c:#2B9348" data-act="trackF" data-f="all">Tümü</button>' +
      A.SUBJ.map(function (S) { return '<button class="chip big ' + (f === S.key ? "on" : "") + '" style="--c:' + S.color + '" data-act="trackF" data-f="' + S.key + '">' + S.emoji + " " + h(S.name) + "</button>"; }).join("") + "</div>";

    var cards = all.filter(function (o) { return f === "all" || o.S.key === f; }).map(function (o) {
      var S = o.S, x = o.st;
      return '<div class="card trk" style="--c:' + S.color + '">' +
        '<div class="trk-h"><b>' + S.emoji + " " + h(S.name) + "</b><span>%" + x.pct + "</span></div>" +
        '<div class="trk-bar"><i style="width:' + x.pct + "%;background:" + S.color + '"></i></div>' +
        '<p class="muted trk-sum">📖 ' + x.r + "/" + x.n + " okundu · ✏️ " + x.t + "/" + x.tn + " çözüldü" + (x.vn ? " · 🎬 " + x.v + "/" + x.vn + " izlendi" : "") + "</p>" +
        '<div class="trk-t"><div class="trk-r hd"><span class="tn">Konu</span><span class="c">📖</span><span class="c">✏️</span><span class="c">🎬</span></div>' +
        x.rows.map(function (r) {
          var T = r.T, s = r.x, full = r.done === r.items;
          return '<button class="trk-r' + (full ? " full" : "") + '" data-act="trackGo" data-s="' + S.key + '" data-t="' + T.key + '">' +
            '<span class="tn">' + (full ? "🌟 " : "") + h(T.name) + "</span>" +
            cell(s.read, s.read ? tarih(s.readAt) : "") +
            cell(s.test, s.test ? "%" + s.best : "", !s.hasTest) +
            cell(s.watched, s.watched ? (s.wsec >= 1 ? A.fmtDur(s.wsec).replace(/ \d+ sn$/, "") : "") + (s.vids > 1 ? (s.wsec >= 1 ? " · " : "") + s.watched + "/" + s.vids : "") : "", !s.hasVid) + "</button>";
        }).join("") + "</div></div>";
    }).join("");

    var exCard = f !== "all" ? "" : '<div class="card"><h3 class="ct">📝 Yaptığım denemeler (' + ex.length + ")</h3>" +
      (ex.length ? '<div class="trk-ex">' + ex.map(function (e) {
        return '<div class="trk-e"><span class="d">' + tarih(e.d) + "</span><b>" + h(e.title || "Deneme") + "</b>" +
          "<small>✅ " + e.c + " · ❌ " + e.w + " · ⬜ " + e.e + "</small><em>%" + e.pct + "</em></div>";
      }).join("") + "</div>" : '<p class="muted">Henüz deneme yapılmadı.</p>') +
      '<button class="wide-btn" style="--c:#EF476F" data-act="exams">📝 Deneme sınavına git</button></div>';

    return A.header("📋 Çalışma Takibim", "#2B9348") + '<main class="wrap prog">' +
      '<div class="tiles"><div class="tile"><b>📖 ' + R + "/" + N + "</b><small>konu anlatımı okundu</small></div>" +
      '<div class="tile"><b>✏️ ' + Tt + "/" + TN + "</b><small>konu testi çözüldü</small></div>" +
      '<div class="tile"><b>🎬 ' + V + "/" + VN + "</b><small>konu videosu izlendi" + (VS >= 60 ? " · ⏱️ " + A.fmtDur(VS) : "") + "</small></div>" +
      '<div class="tile"><b>📝 ' + ex.length + "</b><small>deneme yapıldı</small></div></div>" +
      (nx ? '<button class="trk-next" style="--c:' + nx.S.color + '" data-act="trackGo" data-s="' + nx.S.key + '" data-t="' + nx.T.key + '" data-tab="' + nx.tab + '">' + A.owl(46) +
        "<span><small>Sıradaki adım</small><b>" + nx.S.emoji + " " + h(nx.T.name) + ": " + nx.txt + "</b></span><i>›</i></button>"
        : '<div class="info">🎉 Tüm konuları okudun, testlerini çözdün ve videolarını izledin. Harikasın!</div>') +
      '<div class="info">💡 📖 Konu anlatımının sonundaki <b>"Okudum"</b> düğmesiyle ya da Puhu konuyu anlatıp bitirince işaretlenir. ✏️ Testi bitirince, 🎬 videoyu oynatınca kendiliğinden işaretlenir; izlediğin süre de kaydedilir.</div>' +
      chips + cards + exCard + "</main>";
  }

  A.register({ track: vTrack }, {
    track: function (d) { A.go({ name: "track", f: (d && d.f) || "all" }); },
    trackF: function (d) { A.cur().f = d.f; A.render(); },
    trackGo: function (d) { A.go({ name: "topic", s: d.s, t: d.t, tab: d.tab || "ders" }); }
  });
})();
