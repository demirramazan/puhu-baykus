// Play Store ekran görüntülerini ve öne çıkan görseli üretir.
// Kullanım (tools klasöründe):  node store-shots.js
//   Çıktı: ../Puhu-Android/store/screenshots/01-...png (1080x1920)  ve  ../Puhu-Android/store/feature-1024x500.png
//   node store-shots.js burs 0-7 resim → aynısı, resimli arka planla: ../Puhu-Android/store/bursluluk-resimli/
//   node store-shots.js burs [0-3]  → bursluluk için özel mağaza girişinin görselleri: ../Puhu-Android/store/bursluluk/
// Uygulamayı gizli (headless) Chrome/Edge'de açar, telefon çerçevesi + başlık ile fotoğraflar. İnternet gerekmez.
"use strict";
const http = require("http"), fs = require("fs"), path = require("path"), os = require("os");
const { spawn } = require("child_process");

const WWW = path.resolve(__dirname, "../Puhu-Android/app/src/main/assets/www");
const STORE = path.join(__dirname, "store");
const OUT = path.resolve(__dirname, "../Puhu-Android/store" + (process.argv[2] === "burs" ? (process.argv[4] === "resim" ? "/bursluluk-resimli" : "/bursluluk") : ""));
const BURS = process.argv[2] === "burs"; // bursluluk için özel mağaza girişi
const RESIM = process.argv[4] === "resim"; // arka plan: store/burs-arka.jpg (yapay zekâ ile üretildi)
const ARA = process.argv[3] ? process.argv[3].split("-").map(Number) : [0, 99];        // yalnızca bu görseller: 0-3 (paralel üretim için)
const EMOJI = "C:\\Program Files\\Android\\Android Studio\\plugins\\design-tools\\resources\\layoutlib\\data\\fonts\\NotoColorEmoji.ttf"; // telefondaki emojiler
const NAMES = BURS ? ["01-kamp", "02-denemeler", "03-deneme-sorusu", "04-sonuc", "05-aciklama", "06-konu-anlatimi", "07-puhuya-sor", "08-sinav-gunu"] : ["01-ana-sayfa", "02-bursluluk-kampi", "03-konu-anlatimi", "04-puhuya-sor", "05-oyunlar", "06-test", "07-kavram-sozlugu", "08-gecmis-sinavlar"];
const BROWSERS = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium"
];
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2", ".jpg": "image/jpeg", ".json": "application/json" };
const sl = ms => new Promise(r => setTimeout(r, ms));

// 1) Yerel sunucu: uygulama dosyaları + çerçeve sayfaları (aynı kökenden, iframe'e erişilebilsin)
function serve() {
  return new Promise(res => {
    const srv = http.createServer((req, rsp) => {
      const p = decodeURIComponent(req.url.split("?")[0]);
      if (p === "/__owl.svg") { rsp.writeHead(200, { "Content-Type": "image/svg+xml" }); return rsp.end(iconSvg().replace(/<rect[^>]*>/, "").replace('viewBox="16 16 76 76"', 'viewBox="22 20 64 64"')); }
      let file = p === "/__emoji.ttf" ? EMOJI : p.startsWith("/__") ? path.join(STORE, p.slice(3)) : path.join(WWW, p === "/" ? "index.html" : p);
      if (file !== EMOJI && !path.resolve(file).startsWith(path.resolve(p.startsWith("/__") ? STORE : WWW))) { rsp.writeHead(403); return rsp.end(); }
      fs.readFile(file, (e, d) => { if (e) { rsp.writeHead(404); return rsp.end(); } rsp.writeHead(200, { "Content-Type": MIME[path.extname(file)] || "application/octet-stream" }); rsp.end(d); });
    });
    srv.listen(0, "127.0.0.1", () => res(srv));
  });
}

// Uygulama simgesi (ic_fg.xml) → SVG: mağaza simgesi telefondakiyle aynı kalsın
function iconSvg() {
  const RES = path.resolve(__dirname, "../Puhu-Android/app/src/main/res");
  const x = fs.readFileSync(path.join(RES, "drawable/ic_fg.xml"), "utf8").replace(/<!--[\s\S]*?-->/g, "");
  const bg = /name="ic_bg">([^<]+)</.exec(fs.readFileSync(path.join(RES, "values/styles.xml"), "utf8"))[1];
  const col = c => { c = c || "none"; return c.length === 9 ? { c: "#" + c.slice(3), o: parseInt(c.slice(1, 3), 16) / 255 } : { c, o: 1 }; };
  const at = (s, k) => (new RegExp("android:" + k + '="([^"]*)"').exec(s) || [])[1];
  const g = /<group([^>]*)>/.exec(x)[1];
  let defs = "", body = "", n = 0;
  for (const m of x.matchAll(/<path\b[^>]*?(?:\/>|>[\s\S]*?<\/path>)/g)) {
    const s = m[0], gr = /<gradient([\s\S]*?)(?:\/>|>([\s\S]*?)<\/gradient>)/.exec(s);
    let f = col(at(s, "fillColor"));
    if (gr) {
      const a = gr[1], id = "g" + (++n), items = [...(gr[2] || "").matchAll(/<item[^>]*>/g)].map(i => [at(i[0], "offset"), at(i[0], "color")]);
      const st = items.length ? items : [[0, at(a, "startColor")], ...(at(a, "centerColor") ? [[.5, at(a, "centerColor")]] : []), [1, at(a, "endColor")]];
      const stops = st.map(([o, c]) => { const k = col(c); return `<stop offset="${o}" stop-color="${k.c}" stop-opacity="${k.o}"/>`; }).join("");
      defs += at(a, "type") === "radial"
        ? `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${at(a, "centerX")}" cy="${at(a, "centerY")}" r="${at(a, "gradientRadius")}">${stops}</radialGradient>`
        : `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${at(a, "startX")}" y1="${at(a, "startY")}" x2="${at(a, "endX")}" y2="${at(a, "endY")}">${stops}</linearGradient>`;
      f = { c: `url(#${id})`, o: 1 };
    }
    const k = col(at(s, "strokeColor"));
    body += `<path d="${at(s, "pathData")}" fill="${f.c}" fill-opacity="${f.o * (at(s, "fillAlpha") || 1)}" stroke="${k.c}" stroke-opacity="${k.o}" stroke-width="${at(s, "strokeWidth") || 0}" stroke-linecap="${at(s, "strokeLineCap") || "butt"}" stroke-linejoin="${at(s, "strokeLineJoin") || "miter"}"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="16 16 76 76" style="display:block"><defs>${defs}</defs><rect width="108" height="108" fill="${bg}"/><g transform="translate(${at(g, "translateX")} ${at(g, "translateY")}) scale(${at(g, "scaleX")} ${at(g, "scaleY")})">${body}</g></svg>`;
}

// 2) Chrome DevTools Protocol üzerinden basit kontrol
async function cdp(wsUrl) {
  const ws = new WebSocket(wsUrl); let id = 0; const wait = {}, events = [];
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && wait[d.id]) { wait[d.id](d); delete wait[d.id]; } else if (d.method) events.push(d.method); };
  const send = (method, params = {}) => new Promise((r, j) => { const i = ++id; setTimeout(() => j(new Error(method + ": zaman aşımı " + String(params.expression || "").slice(0, 40))), 90000).unref(); wait[i] = d => d.error ? j(new Error(method + ": " + d.error.message)) : r(d.result); ws.send(JSON.stringify({ id: i, method, params })); });
  const evalJs = async expr => { const r = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception ? r.exceptionDetails.exception.description : r.exceptionDetails.text); return r.result.value; };
  const loaded = async () => { for (let k = 0; k < 100; k++) { const i = events.indexOf("Page.loadEventFired"); if (i >= 0) { events.splice(i, 1); return; } await sl(100); } throw new Error("sayfa yüklenmedi"); };
  return { send, evalJs, loaded, close: () => ws.close() };
}

(async () => {
  const exe = BROWSERS.find(p => fs.existsSync(p));
  if (!exe) throw new Error("Chrome veya Edge bulunamadı");
  const srv = await serve(), base = "http://127.0.0.1:" + srv.address().port;
  const port = 9300 + Math.floor(Math.random() * 500), prof = fs.mkdtempSync(path.join(os.tmpdir(), "puhu-shots-"));
  const br = spawn(exe, ["--headless=new", "--remote-debugging-port=" + port, "--user-data-dir=" + prof, "--no-first-run", "--no-default-browser-check", "--disable-extensions", "--disable-background-networking", "--disable-component-update", "--disable-sync", "--hide-scrollbars", "--mute-audio", "about:blank"], { stdio: "ignore" });
  try {
    let page = null;
    for (let k = 0; k < 60 && !page; k++) { try { page = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(t => t.type === "page"); } catch (e) { } if (!page) await sl(250); }
    if (!page) throw new Error("tarayıcıya bağlanılamadı");
    const c = await cdp(page.webSocketDebuggerUrl);
    await c.send("Page.enable");
    fs.mkdirSync(path.join(OUT, "screenshots"), { recursive: true });

    // Ekran görüntüleri: 540x960 CSS piksel x2 = 1080x1920
    await c.send("Emulation.setDeviceMetricsOverride", { width: 540, height: 960, deviceScaleFactor: 2, mobile: false });
    await c.send("Page.navigate", { url: base + (BURS ? "/__burs.html" + (RESIM ? "?resim=1" : "") : "/__frame.html") }); await c.loaded(); await sl(300);
    const n = await c.evalJs("window.shotCount");
    for (let i = ARA[0]; i <= Math.min(ARA[1], n - 1); i++) {
      await c.evalJs(`shot(${i})`);
      const img = await c.send("Page.captureScreenshot", { format: "png" });
      const file = path.join(OUT, "screenshots", (NAMES[i] || "ekran-" + (i + 1)) + ".png");
      fs.writeFileSync(file, Buffer.from(img.data, "base64"));
      console.log("✔ " + path.relative(path.resolve(__dirname, ".."), file));
    }

    if (BURS) {
      if (ARA[0] === 0) {
        await c.send("Emulation.setDeviceMetricsOverride", { width: 512, height: 250, deviceScaleFactor: 2, mobile: false }); await c.evalJs("kapak()");
        fs.writeFileSync(path.join(OUT, "feature-1024x500.png"), Buffer.from((await c.send("Page.captureScreenshot", { format: "png" })).data, "base64")); console.log("✔ öne çıkan görsel");
      }
      c.close(); return; // simge iki girişte de aynı
    }
    // Öne çıkan görsel: 512x250 x2 = 1024x500
    await c.send("Emulation.setDeviceMetricsOverride", { width: 512, height: 250, deviceScaleFactor: 2, mobile: false });
    await c.send("Page.navigate", { url: base + "/__feature.html" }); await c.loaded();
    await c.evalJs("window.ready");
    await c.evalJs("document.getElementById('owl').innerHTML=" + JSON.stringify(iconSvg().replace('width="512" height="512"', 'width="194" height="194"').replace("display:block", "display:block;border-radius:50%")) + ";1"); await sl(300);
    const fimg = await c.send("Page.captureScreenshot", { format: "png" });
    fs.writeFileSync(path.join(OUT, "feature-1024x500.png"), Buffer.from(fimg.data, "base64"));
    console.log("✔ Puhu-Android/store/feature-1024x500.png");

    // Mağaza simgesi: 512x512
    await c.send("Emulation.setDeviceMetricsOverride", { width: 512, height: 512, deviceScaleFactor: 1, mobile: false });
    await c.evalJs("document.body.style.cssText='margin:0;width:512px;height:512px';document.documentElement.style.cssText='width:512px;height:512px';document.body.innerHTML=" + JSON.stringify(iconSvg()) + ";1"); await sl(200);
    const icon = await c.send("Page.captureScreenshot", { format: "png" });
    fs.writeFileSync(path.join(OUT, "icon-512.png"), Buffer.from(icon.data, "base64"));
    console.log("✔ Puhu-Android/store/icon-512.png");
    c.close();
  } finally {
    br.kill(); srv.close();
    await sl(500); try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { }
  }
})().catch(e => { console.error("❌ " + e.message); process.exit(1); });
