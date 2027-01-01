// Günlük hatırlatıcı: velinin seçtiği saatte telefonun kendi bildirimi ("Puhu seni bekliyor"). Sunucu yoktur, bildirimi Reminder.java kurar.
// Ayar bu telefona aittir (st.remOn, st.remAt), yedeğe girmez. Tarayıcıda köprü olmadığından bölüm görünmez.
(function () {
  "use strict";
  var A = window.AB, bekle = false, giden = null;
  function has() { return !!(window.Android && Android.reminderSet && Android.notifAllowed); }
  function izin() { try { return !!Android.notifAllowed(); } catch (e) { return false; } }
  function saat() { var t = A.st().remAt; return /^([01]\d|2[0-3]):[0-5]\d$/.test(t || "") ? t : "17:00"; }
  function iso(k) { var p = String(k || "").split("-"); return p.length === 3 ? p[0] + "-" + ("0" + p[1]).slice(-2) + "-" + ("0" + p[2]).slice(-2) : ""; }

  // Android'e giden özet: saat, planın durumu ve seri. Çocuğun adı gitmez; bildirim kilit ekranında görünür.
  function esitle() {
    if (!has()) return;
    var st = A.st(), p = st.gun, s = st.streak || {}, d = p ? new Date(p.g) : new Date(0);
    var v = [st.remOn ? saat() : "", iso(d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate()), p && p.L ? Object.keys(p.ok || {}).length : 0, p && p.L ? p.L.length : 0, iso(s.last), s.count || 0], j = v.join("|");
    if (j === giden) return;
    giden = j; try { Android.reminderSet(v[0], v[1], v[2], v[3], v[4], v[5]); } catch (e) { }
  }
  function ciz() { var n = A.cur().name; if (n === "settings" || n === "home") A.render(); }
  function cevir(on) {
    bekle = false; var st = A.st(); st.remOn = on ? 1 : 0; st.remAt = saat(); A.save(); esitle(); ciz();
    A.toast(on ? "⏰ Her gün saat " + saat() + " olunca hatırlatacağım" : "Hatırlatıcı kapatıldı");
  }
  function kart() {
    if (!has()) return "";
    var on = !!A.st().remOn;
    return '<div class="card set"><button class="setrow" data-act="remTog" role="switch" aria-checked="' + on + '"><span>⏰ Her gün hatırlat</span><span class="sw ' + (on ? "on" : "") + '"><i></i></span></button>' +
      (on ? '<div class="setrow"><label for="remAt">Saat</label><input id="remAt" class="rem-t" type="time" required value="' + saat() + '"></div>' : "") +
      (on && !izin() ? '<button class="setrow" data-act="remAyar"><span>⚠️ Bildirimler kapalı</span><span class="muted">Ayarları aç ›</span></button>' : "") +
      '<p class="muted bk-n">Seçtiğin saatte bir bildirim gelir. Bugünün planı bittiyse gelmez.</p></div>';
  }
  A.register({}, {
    remTog: function () {
      if (A.st().remOn) return cevir(false);
      if (izin()) return cevir(true);
      bekle = true; try { Android.askNotif(); } catch (e) { bekle = false; }
    },
    remAyar: function () { try { Android.openNotifSettings(); } catch (e) { } }
  });
  document.addEventListener("change", function (e) {
    if (!e.target || e.target.id !== "remAt") return;
    if (!/^\d\d:\d\d$/.test(e.target.value)) { e.target.value = saat(); return; }
    A.st().remAt = e.target.value; A.save(); esitle(); A.toast("⏰ Hatırlatma saati: " + e.target.value);
  });
  /** Android bildirim izninin sonucu */
  window.onNotifPerm = function (ok) {
    if (!bekle) return ciz();
    if (ok) return cevir(true);
    A.confirmModal("Hatırlatmak için <b>bildirim izni</b> gerekiyor.<br>Telefon ayarlarından açabilirsin.", "Ayarları aç", function () { A.closeModal(); bekle = true; try { Android.openNotifSettings(); } catch (e) { } }, "Şimdi değil");
    bekle = false;
  };
  // Telefon ayarlarından dönünce
  document.addEventListener("visibilitychange", function () {
    if (document.hidden || !has()) return;
    if (bekle && izin()) cevir(true); else if (A.st().remOn && A.cur().name === "settings") ciz();
  });
  window.HATIR = { kart: kart, esitle: esitle, oner: function () { return has() && !A.st().remOn ? '<button class="link gun-r" data-act="remTog">⏰ Yarın da hatırlat</button>' : ""; } };
  esitle();
})();
