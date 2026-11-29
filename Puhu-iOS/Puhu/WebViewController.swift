import UIKit
import WebKit
import AVFoundation

/// Uygulamanın web dosyalarını (www klasörü) ve telefonda oluşturulan kitapçık sayfalarını
/// "app://local/..." adresinden sunar.
final class AssetSchemeHandler: NSObject, WKURLSchemeHandler {
    private let wwwURL: URL
    private let cacheURL: URL

    init(www: URL, cache: URL) {
        wwwURL = www
        cacheURL = cache
    }

    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url else { return }
        var path = url.path
        if path.isEmpty || path == "/" { path = "/index.html" }
        if path.contains("..") { notFound(task, url); return }

        let fileURL: URL
        if path.hasPrefix("/pdfcache/") {
            fileURL = cacheURL.appendingPathComponent(String(path.dropFirst("/pdfcache/".count)))
        } else {
            fileURL = wwwURL.appendingPathComponent(String(path.dropFirst()))
        }
        guard let data = try? Data(contentsOf: fileURL) else { notFound(task, url); return }
        let headers = ["Content-Type": Self.mime(fileURL.pathExtension), "Cache-Control": "no-cache"]
        let resp = HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1", headerFields: headers)!
        task.didReceive(resp)
        task.didReceive(data)
        task.didFinish()
    }

    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {}

    private func notFound(_ task: WKURLSchemeTask, _ url: URL) {
        let resp = HTTPURLResponse(url: url, statusCode: 404, httpVersion: "HTTP/1.1", headerFields: ["Content-Type": "text/plain"])!
        task.didReceive(resp)
        task.didReceive(Data())
        task.didFinish()
    }

    static func mime(_ ext: String) -> String {
        switch ext.lowercased() {
        case "html": return "text/html; charset=utf-8"
        case "js": return "text/javascript; charset=utf-8"
        case "css": return "text/css; charset=utf-8"
        case "json": return "application/json"
        case "svg": return "image/svg+xml"
        case "png": return "image/png"
        case "jpg", "jpeg": return "image/jpeg"
        default: return "application/octet-stream"
        }
    }
}

/// WKUserContentController'ın tuttuğu referans döngüsünü önler.
final class WeakScriptHandler: NSObject, WKScriptMessageHandler {
    weak var target: WKScriptMessageHandler?
    init(_ target: WKScriptMessageHandler) { self.target = target }
    func userContentController(_ ucc: WKUserContentController, didReceive message: WKScriptMessage) {
        target?.userContentController(ucc, didReceive: message)
    }
}

final class WebViewController: UIViewController, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler {
    private var web: WKWebView!
    private let speech = AVSpeechSynthesizer()
    private lazy var pdf = PdfRenderer(cacheDir: Self.pdfCacheDir) { [weak self] js in self?.run(js) }

    static var pdfCacheDir: URL {
        FileManager.default.urls(for: .cachesDirectory, in: .userDomainMask)[0]
            .appendingPathComponent("pdf", isDirectory: true)
    }

    /// Android sürümündeki "window.Android" köprüsünün aynısı; web kodu değişmeden çalışır.
    private static let bridgeJS = """
    window.__IOS__ = true;
    (function () {
      function post(m) { window.webkit.messageHandlers.app.postMessage(m); }
      window.Android = {
        speak: function (t) { post({ fn: 'speak', t: String(t) }); },
        stop: function () { post({ fn: 'stop' }); },
        ttsOk: function () { return true; },
        openUrl: function (u) { post({ fn: 'open', u: String(u) }); },
        preparePdf: function (id, u) { post({ fn: 'pdf', id: String(id), u: String(u) }); },
        canRenderPdf: function () { return true; },
        playVideo: function (u, t) { post({ fn: 'video', u: String(u), t: String(t || '') }); }
      };
    })();
    """

    override func loadView() {
        let cfg = WKWebViewConfiguration()
        let www = Bundle.main.resourceURL!.appendingPathComponent("www", isDirectory: true)
        cfg.setURLSchemeHandler(AssetSchemeHandler(www: www, cache: Self.pdfCacheDir), forURLScheme: "app")
        cfg.allowsInlineMediaPlayback = true
        cfg.mediaTypesRequiringUserActionForPlayback = []
        cfg.websiteDataStore = .default()

        let ucc = WKUserContentController()
        ucc.add(WeakScriptHandler(self), name: "app")
        ucc.addUserScript(WKUserScript(source: Self.bridgeJS, injectionTime: .atDocumentStart, forMainFrameOnly: true))
        cfg.userContentController = ucc

        web = WKWebView(frame: .zero, configuration: cfg)
        web.navigationDelegate = self
        web.uiDelegate = self
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.scrollView.bounces = false
        web.isOpaque = false
        web.backgroundColor = UIColor(red: 0.96, green: 0.95, blue: 1.0, alpha: 1)
        if #available(iOS 16.4, *) { web.isInspectable = true }
        view = web
    }

    override func viewDidLoad() {
        super.viewDidLoad()
        web.load(URLRequest(url: URL(string: "app://local/index.html")!))
    }

    override var preferredStatusBarStyle: UIStatusBarStyle { .lightContent }

    override func viewSafeAreaInsetsDidChange() {
        super.viewSafeAreaInsetsDidChange()
        pushInsets()
    }

    private func pushInsets() {
        let i = view.safeAreaInsets
        run("document.documentElement.style.setProperty('--sat','\(Int(i.top))px');" +
            "document.documentElement.style.setProperty('--sab','\(Int(i.bottom))px');")
    }

    func run(_ js: String) {
        DispatchQueue.main.async { [weak self] in self?.web.evaluateJavaScript(js, completionHandler: nil) }
    }

    // MARK: - Web sayfasından gelen istekler

    func userContentController(_ ucc: WKUserContentController, didReceive message: WKScriptMessage) {
        guard let m = message.body as? [String: Any], let fn = m["fn"] as? String else { return }
        switch fn {
        case "speak":
            speak(m["t"] as? String ?? "")
        case "stop":
            speech.stopSpeaking(at: .immediate)
        case "open":
            if let s = m["u"] as? String, s.hasPrefix("https://"), let u = URL(string: s) {
                UIApplication.shared.open(u)
            }
        case "pdf":
            if let id = m["id"] as? String, let u = m["u"] as? String { pdf.prepare(id: id, url: u) }
        case "video":
            if let s = m["u"] as? String, let u = URL(string: s), s.hasPrefix("https://www.youtube-nocookie.com/") {
                let vc = VideoViewController(embedURL: u, titleText: m["t"] as? String ?? "")
                vc.modalPresentationStyle = .fullScreen
                present(vc, animated: true)
            }
        default:
            break
        }
    }

    private func speak(_ text: String) {
        speech.stopSpeaking(at: .immediate)
        try? AVAudioSession.sharedInstance().setCategory(.playback, mode: .spokenAudio, options: [.duckOthers])
        let u = AVSpeechUtterance(string: text)
        u.voice = AVSpeechSynthesisVoice(language: "tr-TR")
        u.rate = AVSpeechUtteranceDefaultSpeechRate * 0.9
        speech.speak(u)
    }

    // MARK: - Gezinme kuralları

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        pushInsets()
    }

    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        guard let url = action.request.url, let scheme = url.scheme else { decisionHandler(.allow); return }
        if ["app", "about", "blob", "data"].contains(scheme) { decisionHandler(.allow); return }
        if action.targetFrame?.isMainFrame == false { decisionHandler(.allow); return }
        let host = url.host ?? ""
        if host.contains("youtube") || host.contains("youtu.be") || host.hasSuffix("google.com") {
            decisionHandler(.cancel) // YouTube uygulamasına/sitesine gitme
            return
        }
        UIApplication.shared.open(url) // okul PDF'leri vb. Safari'de açılır
        decisionHandler(.cancel)
    }

    func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration,
                 for navigationAction: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
        if let url = navigationAction.request.url, url.scheme == "https", !(url.host ?? "").contains("youtube") {
            UIApplication.shared.open(url)
        }
        return nil
    }
}
