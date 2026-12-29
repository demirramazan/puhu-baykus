// Karalama Kâğıdı düğme resimleri: store/karalama-ikon.jpg (2×2, beyaz zemin, Gemini) → www/img/kg-*.webp
import { spawn } from "child_process"; import fs from "fs"; import path from "path"; import os from "os";
const D = import.meta.dirname, OUT = path.join(D, "../Puhu-Android/app/src/main/assets/www/img"), PORT = 9507;
const prof = path.join(os.tmpdir(), "puhu-ikon-prof"), src = "data:image/jpeg;base64," + fs.readFileSync(path.join(D, "store/karalama-ikon.jpg")).toString("base64");
const ch = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", "--remote-debugging-port=" + PORT, "--user-data-dir=" + prof, "--no-first-run", "--disable-extensions", "about:blank"], { stdio: "ignore" });
let p; for (let i = 0; i < 100 && !p; i++) { try { p = (await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()).find(x => x.type === "page"); } catch { } await new Promise(r => setTimeout(r, 200)); }
const ws = new WebSocket(p.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
const ev = x => new Promise(r => { ws.onmessage = e => { const d = JSON.parse(e.data); if (d.id === 1) r(d.result); }; ws.send(JSON.stringify({ id: 1, method: "Runtime.evaluate", params: { expression: x, awaitPromise: true, returnByValue: true } })); });
const kod = async src => {
  const im = new Image(); im.src = src; await im.decode(); const W = im.width, w = W / 2, out = {}, say = [];
  const AD = ["kalem", "silgi", "geri", "temiz"], N = 120;
  for (let n = 0; n < 4; n++) {
    const c = document.createElement("canvas"); c.width = c.height = w; const x = c.getContext("2d"); x.drawImage(im, -(n % 2) * w, -(n >> 1) * w); const d = x.getImageData(0, 0, w, w), a = d.data, z = new Uint8Array(w * w), q = [];
    const beyaz = i => { const r = a[i * 4], g = a[i * 4 + 1], b = a[i * 4 + 2], m = Math.min(r, g, b); return m > 236 && Math.max(r, g, b) - m < 14; };
    const ek = i => { if (!z[i] && beyaz(i)) { z[i] = 1; q.push(i); } };
    for (let i = 0; i < w; i++) { ek(i); ek(w * (w - 1) + i); ek(i * w); ek(i * w + w - 1); }
    if (n === 3) ek(Math.round(w * .19) * w + Math.round(w * .474)); // kovanın sapının içi
    while (q.length) { const i = q.pop(), k = i % w; if (k) ek(i - 1); if (k < w - 1) ek(i + 1); if (i >= w) ek(i - w); if (i < w * (w - 1)) ek(i + w); }
    let x0 = w, x1 = 0, y0 = w, y1 = 0; // kenardaki 2 piksellik beyaz haleyi de at
    for (let y = 0; y < w; y++) for (let k = 0; k < w; k++) { let s = 0; for (let j = -2; j <= 2 && !s; j++) s = z[y * w + Math.min(w - 1, Math.max(0, k + j))] || z[Math.min(w - 1, Math.max(0, y + j)) * w + k]; if (s) a[(y * w + k) * 4 + 3] = 0; else { x0 = Math.min(x0, k); x1 = Math.max(x1, k); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } }
    x.putImageData(d, 0, 0); const bw = x1 - x0 + 1, bh = y1 - y0 + 1, o = N / Math.max(bw, bh), e = document.createElement("canvas"); e.width = e.height = N; const f = e.getContext("2d"); f.imageSmoothingQuality = "high";
    f.drawImage(c, x0, y0, bw, bh, (N - bw * o) / 2, (N - bh * o) / 2, bw * o, bh * o); out[AD[n]] = e.toDataURL("image/webp", .86); say.push(AD[n] + " " + bw + "x" + bh);
  }
  return { out, say };
};
const r = await ev(`(${kod})(${JSON.stringify(src)})`); if (r.exceptionDetails) console.log(r.exceptionDetails.exception.description); else { console.log(r.result.value.say.join(", ")); for (const [k, v] of Object.entries(r.result.value.out)) { const b = Buffer.from(v.split(",")[1], "base64"); fs.writeFileSync(path.join(OUT, "kg-" + k + ".webp"), b); console.log("✔", k, b.length, "bayt"); } }
ws.close(); ch.kill(); process.exit(0);
