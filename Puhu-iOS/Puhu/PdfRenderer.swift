import UIKit
import PDFKit

/// Okulun resmî PDF kitapçığını indirir ve sayfalarını uygulama içinde gösterilecek JPEG görüntülerine çevirir.
/// Sonuçları web sayfasına onPdfProgress / onPdfReady / onPdfError ile bildirir (Android sürümüyle aynı).
final class PdfRenderer {
    private let dir: URL
    private let js: (String) -> Void
    private var busy = Set<String>() // yalnızca ana iş parçacığında kullanılır

    init(cacheDir: URL, js: @escaping (String) -> Void) {
        dir = cacheDir
        self.js = js
    }

    func prepare(id: String, url: String) {
        guard id.range(of: "^[A-Za-z0-9_-]{1,80}$", options: .regularExpression) != nil,
              url.hasPrefix("https://"), let remote = URL(string: url) else {
            let safe = id.filter { $0.isLetter || $0.isNumber || $0 == "_" || $0 == "-" }
            js("window.onPdfError&&onPdfError('\(safe)')")
            return
        }
        let folder = dir.appendingPathComponent(id, isDirectory: true)
        let countFile = folder.appendingPathComponent("count.txt")
        if let s = try? String(contentsOf: countFile, encoding: .utf8),
           let n = Int(s.trimmingCharacters(in: .whitespacesAndNewlines)) {
            js("window.onPdfReady&&onPdfReady('\(id)',\(n))")
            return
        }
        if busy.contains(id) { return }
        busy.insert(id)

        var req = URLRequest(url: remote)
        req.setValue("Mozilla/5.0 (iPhone) Puhu/1.0", forHTTPHeaderField: "User-Agent")
        req.timeoutInterval = 90

        URLSession.shared.downloadTask(with: req) { [weak self] tmp, resp, err in
            guard let self = self else { return }
            defer { DispatchQueue.main.async { self.busy.remove(id) } }
            let fm = FileManager.default
            guard err == nil, let tmp = tmp, (resp as? HTTPURLResponse)?.statusCode == 200 else {
                self.js("window.onPdfError&&onPdfError('\(id)')")
                return
            }
            do {
                try fm.createDirectory(at: folder, withIntermediateDirectories: true)
                let local = folder.appendingPathComponent("doc.pdf")
                try? fm.removeItem(at: local)
                try fm.moveItem(at: tmp, to: local)
                guard let doc = PDFDocument(url: local) else { throw CocoaError(.fileReadCorruptFile) }
                let n = doc.pageCount
                for i in 0..<n {
                    autoreleasepool {
                        guard let page = doc.page(at: i) else { return }
                        if let data = Self.renderJPEG(page: page, width: 1240) {
                            try? data.write(to: folder.appendingPathComponent("\(i + 1).jpg"))
                        }
                    }
                    self.js("window.onPdfProgress&&onPdfProgress('\(id)','sayfa',\((i + 1) * 100 / max(n, 1)))")
                }
                try "\(n)".write(to: countFile, atomically: true, encoding: .utf8)
                try? fm.removeItem(at: local)
                self.js("window.onPdfReady&&onPdfReady('\(id)',\(n))")
            } catch {
                self.js("window.onPdfError&&onPdfError('\(id)')")
            }
        }.resume()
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
