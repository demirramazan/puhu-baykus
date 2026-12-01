// Play Store ekran görüntülerini ve öne çıkan görseli üretir.
// Kullanım (tools klasöründe):  node store-shots.js
//   Çıktı: ../Puhu-Android/store/screenshots/01-...png (1080x1920)  ve  ../Puhu-Android/store/feature-1024x500.png
// Uygulamayı gizli (headless) Chrome/Edge'de açar, telefon çerçevesi + başlık ile fotoğraflar. İnternet gerekmez.
"use strict";
const http = require("http"), fs = require("fs"), path = require("path"), os = require("os");
const { spawn } = require("child_process");

const WWW = path.resolve(__dirname, "../Puhu-Android/app/src/main/assets/www");
const STORE = path.join(__dirname, "store");
const OUT = path.resolve(__dirname, "../Puhu-Android/store");
const NAMES = ["01-ana-sayfa", "02-konu-anlatimi", "03-puhuya-sor", "04-oyunlar", "05-test", "06-kavram-sozlugu", "07-gecmis-sinavlar"];
const BROWSERS = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium"
];
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".json": "application/json" };
const sl = ms => new Promise(r => setTimeout(r, ms));

// 1) Yerel sunucu: uygulama dosyaları + çerçeve sayfaları (aynı kökenden, iframe'e erişilebilsin)
function serve() {
  return new Promise(res => {
    const srv = http.createServer((req, rsp) => {
      const p = decodeURIComponent(req.url.split("?")[0]);
      let file = p.startsWith("/__") ? path.join(STORE, p.slice(3)) : path.join(WWW, p === "/" ? "index.html" : p);
      if (!path.resolve(file).startsWith(path.resolve(p.startsWith("/__") ? STORE : WWW))) { rsp.writeHead(403); return rsp.end(); }
      fs.readFile(file, (e, d) => { if (e) { rsp.writeHead(404); return rsp.end(); } rsp.writeHead(200, { "Content-Type": MIME[path.extname(file)] || "application/octet-stream" }); rsp.end(d); });
    });
    srv.listen(0, "127.0.0.1", () => res(srv));
  });
}

// 2) Chrome DevTools Protocol üzerinden basit kontrol
async function cdp(wsUrl) {
  const ws = new WebSocket(wsUrl); let id = 0; const wait = {}, events = [];
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && wait[d.id]) { wait[d.id](d); delete wait[d.id]; } else if (d.method) events.push(d.method); };
  const send = (method, params = {}) => new Promise((r, j) => { const i = ++id; wait[i] = d => d.error ? j(new Error(method + ": " + d.error.message)) : r(d.result); ws.send(JSON.stringify({ id: i, method, params })); });
  const evalJs = async expr => { const r = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception ? r.exceptionDetails.exception.description : r.exceptionDetails.text); return r.result.value; };
  const loaded = async () => { for (let k = 0; k < 100; k++) { const i = events.indexOf("Page.loadEventFired"); if (i >= 0) { events.splice(i, 1); return; } await sl(100); } throw new Error("sayfa yüklenmedi"); };
  return { send, evalJs, loaded, close: () => ws.close() };
}

(async () => {
  const exe = BROWSERS.find(p => fs.existsSync(p));
  if (!exe) throw new Error("Chrome veya Edge bulunamadı");
  const srv = await serve(), base = "http://127.0.0.1:" + srv.address().port;
  const port = 9300 + Math.floor(Math.random() * 500), prof = fs.mkdtempSync(path.join(os.tmpdir(), "puhu-shots-"));
  const br = spawn(exe, ["--headless=new", "--remote-debugging-port=" + port, "--user-data-dir=" + prof, "--no-first-run", "--hide-scrollbars", "--mute-audio", "about:blank"], { stdio: "ignore" });
  try {
    let page = null;
    for (let k = 0; k < 60 && !page; k++) { try { page = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(t => t.type === "page"); } catch (e) { } if (!page) await sl(250); }
    if (!page) throw new Error("tarayıcıya bağlanılamadı");
    const c = await cdp(page.webSocketDebuggerUrl);
    await c.send("Page.enable");
    fs.mkdirSync(path.join(OUT, "screenshots"), { recursive: true });

    // Ekran görüntüleri: 540x960 CSS piksel x2 = 1080x1920
    await c.send("Emulation.setDeviceMetricsOverride", { width: 540, height: 960, deviceScaleFactor: 2, mobile: false });
    await c.send("Page.navigate", { url: base + "/__frame.html" }); await c.loaded(); await sl(300);
    const n = await c.evalJs("window.shotCount");
    for (let i = 0; i < n; i++) {
      await c.evalJs(`shot(${i})`);
      const img = await c.send("Page.captureScreenshot", { format: "png" });
      const file = path.join(OUT, "screenshots", (NAMES[i] || "ekran-" + (i + 1)) + ".png");
      fs.writeFileSync(file, Buffer.from(img.data, "base64"));
      console.log("✔ " + path.relative(path.resolve(__dirname, ".."), file));
    }

    // Öne çıkan görsel: 512x250 x2 = 1024x500
    await c.send("Emulation.setDeviceMetricsOverride", { width: 512, height: 250, deviceScaleFactor: 2, mobile: false });
    await c.send("Page.navigate", { url: base + "/__feature.html" }); await c.loaded();
    await c.evalJs("window.ready"); await sl(300);
    const fimg = await c.send("Page.captureScreenshot", { format: "png" });
    fs.writeFileSync(path.join(OUT, "feature-1024x500.png"), Buffer.from(fimg.data, "base64"));
    console.log("✔ Puhu-Android/store/feature-1024x500.png");
    c.close();
  } finally {
    br.kill(); srv.close();
    await sl(500); try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { }
  }
})().catch(e => { console.error("❌ " + e.message); process.exit(1); });
