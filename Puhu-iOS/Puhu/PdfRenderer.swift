import UIKit
import PDFKit

/// Okulun resmî PDF kitapçığını / MEB kitabını indirir; sayfaları gerektiğinde (görüntülenince) JPEG'e çevirir.
/// Sonuçları web sayfasına onPdfProgress / onPdfReady / onPdfError ile bildirir (Android sürümüyle aynı).
final class PdfRenderer {
    static let maxBytes: Int64 = 160 * 1024 * 1024

    private let dir: URL
    private let js: (String) -> Void
    private var busy = Set<String>() // yalnızca ana iş parçacığında kullanılır
    private let queue = DispatchQueue(label: "puhu.pdf")
    private var openId: String?
    private var openDoc: PDFDocument?

    init(cacheDir: URL, js: @escaping (String) -> Void) {
        dir = cacheDir
        self.js = js
    }

    /// Yalnızca MEB, EBA ve okul sitelerinden (https) indirmeye izin ver.
    static func isAllowed(_ url: URL?) -> Bool {
        guard let u = url, u.scheme == "https", let h = u.host?.lowercased() else { return false }
        return h == "meb.gov.tr" || h.hasSuffix(".meb.gov.tr") || h.hasSuffix(".meb.k12.tr") || h == "eba.gov.tr" || h.hasSuffix(".eba.gov.tr")
            // Bazı okullar kitapçıklarını Google Drive ya da Yandex Disk'te paylaşıyor
            || h == "drive.google.com" || h == "drive.usercontent.google.com"
            // Özel okulların kendi sitelerindeki sınav kitapçıkları
            || h == "oss.abc.k12.tr" || h == "ozelkorfezim.com.tr"
            || h == "cloud-api.yandex.net" || h == "downloader.disk.yandex.ru" || h.hasSuffix(".storage.yandex.net")
    }

    private static func safeId(_ id: String) -> Bool {
        id.range(of: "^[A-Za-z0-9_-]{1,80}$", options: .regularExpression) != nil
    }

    func prepare(id: String, url: String) {
        guard Self.safeId(id), let remote = URL(string: url), Self.isAllowed(remote) else {
            let safe = id.filter { $0.isLetter || $0.isNumber || $0 == "_" || $0 == "-" }
            js("window.onPdfError&&onPdfError('\(safe)')")
            return
        }
        let folder = dir.appendingPathComponent(id, isDirectory: true)
        let countFile = folder.appendingPathComponent("count.txt")
        let local = folder.appendingPathComponent("doc.pdf")
        if FileManager.default.fileExists(atPath: local.path),
           let s = try? String(contentsOf: countFile, encoding: .utf8) {
            let v = s.trimmingCharacters(in: .whitespacesAndNewlines).split(separator: ",")
            if let n = Int(v.first ?? "") {
                js("window.onPdfReady&&onPdfReady('\(id)',\(n),\(v.count > 1 ? String(v[1]) : "1414"))")
                return
            }
        }
        if busy.contains(id) { return }
        busy.insert(id)
        js("window.onPdfProgress&&onPdfProgress('\(id)','indir',-1)")

        if remote.host == "cloud-api.yandex.net" {
            // Yandex Disk paylaşımında indirme adresi geçicidir: API'den o anki adresi al
            URLSession.shared.dataTask(with: remote) { [weak self] data, _, _ in
                DispatchQueue.main.async {
                    guard let self = self else { return }
                    self.busy.remove(id)
                    if let d = data, let j = try? JSONSerialization.jsonObject(with: d) as? [String: Any],
                       let href = j["href"] as? String, let u = URL(string: href), Self.isAllowed(u) {
                        self.prepare(id: id, url: href)
                    } else {
                        self.js("window.onPdfError&&onPdfError('(id)')")
                    }
                }
            }.resume()
            return
        }
        var req = URLRequest(url: remote)
        req.setValue("Mozilla/5.0 (iPhone) Puhu/1.0", forHTTPHeaderField: "User-Agent")
        req.timeoutInterval = 120

        URLSession.shared.downloadTask(with: req) { [weak self] tmp, resp, err in
            guard let self = self else { return }
            defer { DispatchQueue.main.async { self.busy.remove(id) } }
            let fm = FileManager.default
            guard err == nil, let tmp = tmp, let http = resp as? HTTPURLResponse, http.statusCode == 200,
                  Self.isAllowed(http.url) else {
                self.js("window.onPdfError&&onPdfError('\(id)')")
                return
            }
            do {
                let size = (try? fm.attributesOfItem(atPath: tmp.path)[.size] as? Int64) ?? 0
                if size > Self.maxBytes { throw CocoaError(.fileReadTooLarge) }
                try fm.createDirectory(at: folder, withIntermediateDirectories: true)
                try? fm.removeItem(at: local)
                try fm.moveItem(at: tmp, to: local)
                guard let doc = PDFDocument(url: local), doc.pageCount > 0, let first = doc.page(at: 0) else {
                    throw CocoaError(.fileReadCorruptFile)
                }
                let n = doc.pageCount
                let box = first.bounds(for: .mediaBox)
                let rotated = first.rotation % 180 != 0
                let w = rotated ? box.height : box.width, h = rotated ? box.width : box.height
                let ratio = w > 0 ? Int((h / w * 1000).rounded()) : 1414
                try "\(n),\(ratio)".write(to: countFile, atomically: true, encoding: .utf8)
                self.queue.sync { if self.openId == id { self.openId = nil; self.openDoc = nil } }
                self.js("window.onPdfReady&&onPdfReady('\(id)',\(n),\(ratio))")
            } catch {
                self.js("window.onPdfError&&onPdfError('\(id)')")
            }
        }.resume()
    }

    /// Bir sayfayı (1'den başlar) JPEG olarak döndürür; daha önce çizildiyse önbellekten okur.
    func pageJPEG(id: String, page: Int) -> Data? {
        guard Self.safeId(id), page >= 1 else { return nil }
        let folder = dir.appendingPathComponent(id, isDirectory: true)
        let out = folder.appendingPathComponent("\(page).jpg")
        if let d = try? Data(contentsOf: out) { return d }
        return queue.sync { () -> Data? in
            if openId != id {
                openDoc = PDFDocument(url: folder.appendingPathComponent("doc.pdf"))
                openId = openDoc == nil ? nil : id
            }
            guard let doc = openDoc, page <= doc.pageCount, let p = doc.page(at: page - 1) else { return nil }
            var data: Data?
            autoreleasepool { data = Self.renderJPEG(page: p, width: 1800) }
            if let data = data { try? data.write(to: out) }
            return data
        }
    }

    private static func renderJPEG(page: PDFPage, width: CGFloat) -> Data? {
        let box = page.bounds(for: .mediaBox)
        let rotated = page.rotation % 180 != 0
        let pw = rotated ? box.height : box.width
        let ph = rotated ? box.width : box.height
        guard pw > 0, ph > 0 else { return nil }
        let scale = width / pw
        let size = CGSize(width: width, height: (ph * scale).rounded())
        let format = UIGraphicsImageRendererFormat()
        format.scale = 1
        format.opaque = true
        let renderer = UIGraphicsImageRenderer(size: size, format: format)
        return renderer.jpegData(withCompressionQuality: 0.82) { ctx in
            UIColor.white.setFill()
            ctx.fill(CGRect(origin: .zero, size: size))
            let cg = ctx.cgContext
            cg.translateBy(x: 0, y: size.height)
            cg.scaleBy(x: scale, y: -scale)
            page.draw(with: .mediaBox, to: cg)
        }
    }
}
