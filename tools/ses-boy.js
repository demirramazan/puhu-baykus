// Ses kayıtlarının süresini (saniyenin yüzde biri) www/js/data-sesboy.js dosyasına yazar.
// Tarayıcı ogg süresini ancak dosyanın sonuna gelince öğreniyor; tahtadaki yazı sese bu sürelerle uyar.
// Ses eklenince ya da değişince çalıştırın:  node tools/ses-boy.js      (yalnızca denetim:  node tools/ses-boy.js --denetle)
const fs = require("fs"), path = require("path");
const www = path.join(__dirname, "../Puhu-Android/app/src/main/assets/www"), out = path.join(www, "js/data-sesboy.js");

// Opus: son sayfanın örnek sayısı eksi baştaki atlanacak örnekler, 48 kHz
function boy(f) {
  const b = fs.readFileSync(f), son = b.lastIndexOf("OggS"), bas = b.indexOf("OpusHead");
  if (son < 0 || bas < 0) throw new Error("Opus değil: " + f);
  return Math.round((Number(b.readBigInt64LE(son + 6)) - b.readUInt16LE(bas + 10)) / 480);
}
const M = {};
fs.readdirSync(path.join(www, "audio/aydin")).filter(f => f.endsWith(".ogg")).sort().forEach(f => { M["aydin/" + f.slice(0, -4)] = boy(path.join(www, "audio/aydin", f)); });
fs.readdirSync(path.join(www, "audio/dlg")).filter(f => f.endsWith(".ogg")).forEach(f => {
  const m = /^(.+)-(\d+)\.ogg$/.exec(f), k = "dlg/" + m[1];
  (M[k] = M[k] || [])[+m[2]] = boy(path.join(www, "audio/dlg", f));
});
const txt = "// Ses kayıtlarının süresi (1/100 sn). tools/ses-boy.js üretir, elle değiştirilmez.\nwindow.SES_BOY = " + JSON.stringify(M) + ";\n";
if (process.argv.includes("--denetle")) {
  const ayni = fs.existsSync(out) && fs.readFileSync(out, "utf8").replace(/\r\n/g, "\n") === txt;
  console.log(ayni ? "Ses süreleri güncel." : "Ses süreleri eski: node tools/ses-boy.js çalıştırın.");
  process.exit(ayni ? 0 : 1);
}
fs.writeFileSync(out, txt);
console.log(Object.keys(M).length + " bölümün ses süresi yazıldı (" + Math.round(txt.length / 1024) + " KB).");
