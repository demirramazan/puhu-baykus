// Sınav / kitap sayfalarını tam ekranda büyütüp küçültme: iki parmakla yakınlaştırma,
// çift dokunuşla büyütme, sürükleyerek gezinme, +/− düğmeleri ve sayfalar arası geçiş.
// Düğmeler altta durur (üstte kamera ve durum çubuğu var). Sınav sürerken cevap kâğıdı sayfanın altında,
// yan ekranda sağında açılır; sayfa görünür kalır (içeriği AB.pastPanel verir, bkz. app.js).
// "Sayfaya yaz": kalem ve silgiyle kitapçığın üstüne yazılır (tek parmak yazar, iki parmak kaydırır). "Boş kâğıt": sayfanın altında
// kareli kâğıt açılır (karalama.js). Yazılanlar sınav başına bellekte durur, yeni denemede silinir.
(function () {
  "use strict";
  var MIN = 1, MAX = 5, STEP = 1.5;
  var ov = null, img, lbl, sure, form, prev, next, cv, cx, T = {}, list = [], idx = 0;
  var mod = "form", sonMod = "form";  // alttaki bölme: "form" (cevap formu), "kagit" (boş kâğıt), "" (kapalı)
  var yaz = false, silgi = false, cizgi = null, kalemAni = -1e9, ipucu = false;
  var defterler = {};                 // sınav kimliği -> { kok: boş kâğıtlar, p: { sayfa: çizgiler } }
  function defter() { var id = (AB.cur() && (AB.cur().pid || AB.cur().vid)) || "-"; return defterler[id] || (defterler[id] = { kok: {}, p: {} }); }
  function cizimler() { var d = defter(); return d.p[idx] || (d.p[idx] = []); }
  var s = 1, x = 0, y = 0;            // ölçek ve kaydırma (px)
  var pts = {}, start = null, lastTap = 0, moved = false;

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function btn(txt, title, fn) { var b = el("button", "pz-b", txt); b.type = "button"; b.setAttribute("aria-label", title); b.addEventListener("click", function (e) { e.stopPropagation(); fn(); }); return b; }

  function build() {
    ov = el("div", "pz-ov"); ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", "Sayfayı büyüt");
    var top = el("div", "pz-top");
    lbl = el("span", "pz-lbl");
    top.appendChild(lbl);
    sure = el("span", "pz-sure"); sure.setAttribute("role", "timer"); top.appendChild(sure);
    var stage = el("div", "pz-stage");
    img = el("img", "pz-img"); img.alt = ""; img.draggable = false;
    stage.appendChild(img);
    cv = el("canvas", "pz-cv"); cx = cv.getContext("2d"); stage.appendChild(cv);
    var bot = el("div", "pz-bot");
    var nav = el("div", "pz-nav"), sek = el("div", "pz-sek"), I = window.KG && KG.ikon || {};
    bot.appendChild(nav); bot.appendChild(sek);
    nav.appendChild(btn("✕", "Tam ekrandan çık", close));
    nav.appendChild(prev = btn("‹", "Önceki sayfa", function () { show(idx - 1); }));
    nav.appendChild(next = btn("›", "Sonraki sayfa", function () { show(idx + 1); }));
    function tool(k, txt, title, cls, fn) { T[k] = btn(txt, title, fn); T[k].classList.add(cls); nav.appendChild(T[k]); }
    tool("kucult", "−", "Küçült", "pz-z", function () { zoomAt(s / STEP); });
    tool("buyut", "+", "Büyüt", "pz-z", function () { zoomAt(s * STEP); });
    tool("kalem", I.kalem, "Kalem", "pz-y", function () { silgi = false; durum(); });
    tool("silgi", I.silgi, "Silgi", "pz-y", function () { silgi = true; durum(); });
    tool("geri", I.geri, "Geri al", "pz-y", function () { cizimler().pop(); boya(); durum(); });
    tool("temiz", I.temiz, "Sayfadaki yazıları temizle", "pz-y", function () { cizimler().push({ sil: 1 }); silgi = false; boya(); durum(); }); // geri al ile geri gelir
    function sekme(k, title, fn) { T[k] = btn("", title, fn); T[k].classList.add("pz-s"); sek.appendChild(T[k]); }
    sekme("yaz", "Sayfanın üstüne yaz", function () {
      yaz = !yaz; silgi = false; durum(); boya();
      if (yaz && !ipucu) { ipucu = true; AB.toast("Tek parmakla yaz, iki parmakla kaydır ve büyüt"); }
    });
    sekme("kagit", "Boş kâğıt", function () { modSec(mod === "kagit" ? "" : "kagit"); });
    sekme("form", "Cevap kâğıdı", function () { modSec(mod === "form" ? "" : "form"); });
    form = el("div", "pz-form");
    var body = el("div", "pz-body"); body.appendChild(stage); body.appendChild(form);
    ov.appendChild(top); ov.appendChild(body); ov.appendChild(bot);
    window.addEventListener("resize", function () { if (isOpen()) set(s, x, y); });
    stage.addEventListener("pointerdown", down);
    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerup", up);
    stage.addEventListener("pointercancel", up);
    stage.addEventListener("wheel", function (e) { e.preventDefault(); zoomAt(s * (e.deltaY < 0 ? 1.2 : 1 / 1.2), e.clientX, e.clientY); }, { passive: false });
    img.addEventListener("load", function () { set(1, 0, 0); });
    document.body.appendChild(ov);
    ov.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }

  function isOpen() { return !!(ov && ov.classList.contains("open")); }
  function panel() { return AB.pastPanel ? AB.pastPanel() : null; }
  function modSec(m) { mod = m; if (m !== "kagit") sonMod = m; yerlestir(); }
  // Alttaki bölmeyi açar ya da kapatır; form ilk açılışta sıradaki boş soruya kayar
  function yerlestir() {
    var P = panel(), on = !!P && mod === "form";
    ov.classList.toggle("sinav", !!P); ov.classList.toggle("formlu", on);
    if (P && !form.innerHTML) form.innerHTML = P.html;
    if (on && !form._k) {
      form._k = 1; var bos = [].filter.call(form.querySelectorAll(".brow"), function (r) { return !r.querySelector(".bub.on"); })[0];
      if (bos) form.scrollTop = Math.max(0, bos.getBoundingClientRect().top - form.getBoundingClientRect().top - 40);
    }
    durum();
    if (window.KG) KG.sync(); // boş kâğıdı açar ya da kapatır
    if (img.naturalWidth) set(s, x, y);
  }
  function durum() {
    var P = panel(), I = window.KG && KG.ikon || {}, L = cizimler();
    function yazi(b, ico, t, alt, on) { b.innerHTML = "<span>" + ico + "</span><span>" + t + (alt ? "<small>" + alt + "</small>" : "") + "</span>"; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); }
    yazi(T.yaz, I.kalem || "", "Sayfaya yaz", "", yaz); yazi(T.kagit, "▦", "Boş kâğıt", "", mod === "kagit");
    if (P) yazi(T.form, "📋", "Cevaplar", '<span class="ps-c">' + P.done + "/" + P.total + "</span>", mod === "form");
    ov.classList.toggle("yaziyor", yaz);
    T.kalem.classList.toggle("on", !silgi); T.silgi.classList.toggle("on", silgi);
    T.geri.disabled = !L.length; T.temiz.disabled = !L.length || !!L[L.length - 1].sil;
  }

  // ---------- sayfanın üstüne yazma: noktalar sayfa biriminde (genişlik 1000) durur, yakınlaştırınca yazı da büyür ----------
  function birim() { return base().w * s / 1000; }
  function nokta(e) { var b = box(), u = birim(); return [Math.round((e.clientX - b.left - x) / u * 10) / 10, Math.round((e.clientY - b.top - y) / u * 10) / 10]; }
  function boya() {
    var b = cv.parentNode, w = b.clientWidth, yk = b.clientHeight, d = Math.min(3, window.devicePixelRatio || 1); if (!w || !yk) return;
    if (cv.width !== Math.round(w * d) || cv.height !== Math.round(yk * d)) { cv.width = Math.round(w * d); cv.height = Math.round(yk * d); }
    cx.setTransform(1, 0, 0, 1, 0, 0); cx.globalCompositeOperation = "source-over"; cx.clearRect(0, 0, cv.width, cv.height);
    var L = cizimler(), i = L.length - 1, u = birim() * d; while (i >= 0 && !L[i].sil) i--;
    if (i === L.length - 1) return;
    cx.setTransform(u, 0, 0, u, x * d, y * d); cx.lineCap = cx.lineJoin = "round"; cx.strokeStyle = cx.fillStyle = "#1D3FBF";
    for (i++; i < L.length; i++) ciz(L[i]);
  }
  function ciz(z) {
    var p = z.p, n = p.length, i;
    cx.globalCompositeOperation = z.t ? "destination-out" : "source-over"; cx.lineWidth = z.w;
    cx.beginPath();
    if (n < 4) { cx.arc(p[0], p[1], z.w / 2, 0, 7); cx.fill(); return; }
    cx.moveTo(p[0], p[1]);
    for (i = 2; i < n - 2; i += 2) cx.quadraticCurveTo(p[i], p[i + 1], (p[i] + p[i + 2]) / 2, (p[i + 1] + p[i + 3]) / 2);
    cx.lineTo(p[n - 2], p[n - 1]); cx.stroke();
  }
  function basla(e) { var n = nokta(e); cizgi = { t: silgi ? 1 : 0, w: (silgi ? 26 : 2.6) / birim(), p: n }; cizimler().push(cizgi); boya(); }
  function surdur(e) {
    (e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e]).forEach(function (o) {
      var n = nokta(o), p = cizgi.p, k = p.length, m = 1.2 / birim();
      if (Math.abs(n[0] - p[k - 2]) + Math.abs(n[1] - p[k - 1]) >= m) p.push(n[0], n[1]);
    });
    boya();
  }

  function sureYaz() { var a = document.getElementById("timer"); sure.textContent = a ? a.textContent : ""; sure.classList.toggle("warn", !!a && a.classList.contains("warn")); }

  function box() { return img.parentNode.getBoundingClientRect(); }
  // Resmin sahnedeki sığdırılmış boyutu (ölçek 1'de)
  function base() {
    var b = box(), r = (img.naturalHeight || 1414) / (img.naturalWidth || 1000);
    var w = b.width, h = w * r;
    return { w: w, h: h, bw: b.width, bh: b.height, left: b.left, top: b.top };
  }
  function clamp(nx, ny, ns) {
    var B = base(), w = B.w * ns, h = B.h * ns;
    // Sayfa ekrandan darsa ortala, genişse kenarları boşta bırakma
    nx = w <= B.bw ? (B.bw - w) / 2 : Math.min(0, Math.max(B.bw - w, nx));
    ny = h <= B.bh ? Math.max(0, (B.bh - h) / 2) : Math.min(0, Math.max(B.bh - h, ny));
    return [nx, ny];
  }
  function set(ns, nx, ny, anim) {
    s = Math.min(MAX, Math.max(MIN, ns));
    var c = clamp(nx, ny, s); x = c[0]; y = c[1];
    img.style.transition = anim && !cizimler().length ? "transform .2s" : "none"; // yazı varsa sayfayla birlikte kaysın
    img.style.transform = "translate(" + x + "px," + y + "px) scale(" + s + ")";
    ov.classList.toggle("zoomed", s > 1.01);
    boya();
  }
  // (cx, cy) ekran noktası sabit kalacak şekilde ölçeği değiştir
  function zoomAt(ns, cx, cy, anim) {
    var B = base();
    if (cx == null) { cx = B.left + B.bw / 2; cy = B.top + B.bh / 2; }
    ns = Math.min(MAX, Math.max(MIN, ns));
    var px = cx - B.left, py = cy - B.top, k = ns / s;
    set(ns, px - (px - x) * k, py - (py - y) * k, anim !== false);
  }

  function down(e) {
    e.preventDefault();
    if (e.pointerType === "pen") kalemAni = Date.now();
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) { }
    pts[e.pointerId] = { x: e.clientX, y: e.clientY };
    var ids = Object.keys(pts);
    if (ids.length === 1) { moved = false; start = { x: e.clientX, y: e.clientY, ox: x, oy: y, t: Date.now() };
      // Dokunmatik kalemle yazarken parmak yazmaz, sayfayı kaydırır
      if (yaz && !(e.pointerType === "touch" && Date.now() - kalemAni < 4000)) basla(e);
    }
    else if (ids.length === 2) {
      if (cizgi) { if (cizgi.p.length < 16) cizimler().pop(); cizgi = null; boya(); durum(); } // ikinci parmak: yazma biter, kaydırma başlar
      var a = pts[ids[0]], b = pts[ids[1]];
      start = { d: dist(a, b), s: s, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2, ox: x, oy: y, pinch: true };
      moved = true;
    }
  }
  function dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y) || 1; }
  function move(e) {
    if (!pts[e.pointerId] || !start) return;
    pts[e.pointerId] = { x: e.clientX, y: e.clientY };
    var ids = Object.keys(pts);
    if (cizgi) { if (e.pointerType === "pen") kalemAni = Date.now(); surdur(e); return; }
    if (start.pinch && ids.length >= 2) {
      var a = pts[ids[0]], b = pts[ids[1]], B = base();
      var ns = Math.min(MAX, Math.max(MIN, start.s * dist(a, b) / start.d)), k = ns / start.s;
      var mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      var px = start.mx - B.left, py = start.my - B.top;
      set(ns, px - (px - start.ox) * k + (mx - start.mx), py - (py - start.oy) * k + (my - start.my));
    } else if (!start.pinch) {
      var dx = e.clientX - start.x, dy = e.clientY - start.y;
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) moved = true;
      var B0 = base(); if (s > 1.01 || B0.h > B0.bh + 1) set(s, start.ox + dx, start.oy + dy);
    }
  }
  function up(e) {
    if (!pts[e.pointerId]) return;
    var p = pts[e.pointerId]; delete pts[e.pointerId];
    var left = Object.keys(pts).length;
    if (start && start.pinch) { if (left === 0) start = null; else { var o = pts[Object.keys(pts)[0]]; start = { x: o.x, y: o.y, ox: x, oy: y, t: Date.now() }; moved = true; } return; }
    if (cizgi) { cizgi = null; start = null; durum(); return; }
    if (!start) return;
    if (yaz) { start = null; return; }
    var dx = p.x - start.x, dy = p.y - start.y, now = Date.now();
    if (!moved) {
      // Çift dokunuş: büyüt / sığdır
      if (now - lastTap < 320) { lastTap = 0; if (s > 1.01) set(1, 0, 0, true); else zoomAt(2.5, p.x, p.y); }
      else lastTap = now;
    } else if (s <= 1.01 && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5 && now - start.t < 600) {
      show(idx + (dx < 0 ? 1 : -1));   // sığdırılmışken yana kaydırınca sayfa değişir
    }
    start = null;
  }

  function show(i) {
    if (i < 0 || i >= list.length) return;
    idx = i; s = 1; x = 0; y = 0;
    img.style.transform = "none";
    img.src = list[i].src;
    lbl.textContent = "Sayfa " + (i + 1) + " / " + list.length;
    prev.disabled = i === 0; next.disabled = i === list.length - 1;
    cizgi = null; yerlestir();
  }
  var tick = null;
  function open(target) {
    if (!ov) build();
    var wrap = target.closest(".pages") || target.parentNode;
    list = Array.prototype.slice.call(wrap.querySelectorAll("img.pg"));
    pts = {}; start = null;
    ov.classList.add("open"); document.documentElement.classList.add("pz-on");
    document.documentElement.classList.add("pz-lock");
    form.innerHTML = ""; form._k = 0; yaz = false; mod = sonMod; sureYaz(); clearInterval(tick); tick = setInterval(sureYaz, 500);
    show(Math.max(0, list.indexOf(target)));
  }
  function close() {
    if (!ov || !ov.classList.contains("open")) return false;
    ov.classList.remove("open"); document.documentElement.classList.remove("pz-on"); if (mod === "kagit") yerlestir();
    document.documentElement.classList.remove("pz-lock");
    img.removeAttribute("src"); clearInterval(tick); form.innerHTML = "";
    var t = list[idx]; if (t && !t.isConnected) t = document.querySelectorAll(".pages img.pg")[idx]; if (t && t.scrollIntoView) t.scrollIntoView({ block: "nearest" });
    return true;
  }

  document.addEventListener("click", function (e) {
    var t = e.target;
    if (t && t.tagName === "IMG" && t.classList.contains("pg") && t.complete && t.naturalWidth) { e.preventDefault(); open(t); }
  });
  window.PZ = {
    open: open, close: close, isOpen: isOpen,
    // Boş kâğıt (karalama.js) için: açık mı, hangi sayfanın kâğıdı
    kagit: function () { return isOpen() && mod === "kagit" ? { kok: defter().kok, i: "s" + idx, no: idx + 1 } : null; },
    // Geri tuşu: önce boş kâğıt, sonra tam ekran kapanır
    geri: function () { if (!isOpen()) return false; if (mod === "kagit") { modSec(sonMod); return true; } return close(); },
    // Süre bitip sonuç ekranına geçilince tam ekran da kapanır
    sync: function () { if (isOpen() && !/^past(Exam|Setup)$|^pdfView$/.test(AB.cur().name)) close(); },
    kagitKapat: function () { if (mod === "kagit") modSec(sonMod); },
    yerles: function () { if (isOpen() && img.naturalWidth) set(s, x, y); },
    temizle: function (id) { delete defterler[id]; }
  };
})();
