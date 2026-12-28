import UIKit
import WebKit
import AVFoundation
import Speech
import LocalAuthentication
import UniformTypeIdentifiers

/// Uygulamanın web dosyalarını (www klasörü) ve telefonda oluşturulan kitapçık sayfalarını
/// "app://local/..." adresinden sunar.
final class AssetSchemeHandler: NSObject, WKURLSchemeHandler {
    private let wwwURL: URL
    private let cacheURL: URL
    /// Kitap sayfasını (id, sayfa no) gerektiğinde çizen fonksiyon; WebViewController ayarlar.
    var renderPage: ((String, Int) -> Data?)?
    private var pending = Set<ObjectIdentifier>() // çizilmekte olan sayfa istekleri (ana iş parçacığı)
    private var stopped = Set<ObjectIdentifier>()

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
            let rel = String(path.dropFirst("/pdfcache/".count))
            fileURL = cacheURL.appendingPathComponent(rel)
            let parts = rel.split(separator: "/")
            if !FileManager.default.fileExists(atPath: fileURL.path), parts.count == 2, parts[1].hasSuffix(".jpg"),
               let n = Int(parts[1].dropLast(4)), let render = renderPage {
                let id = String(parts[0]), key = ObjectIdentifier(task)
                pending.insert(key)
                DispatchQueue.global(qos: .userInitiated).async {
                    let data = render(id, n)
                    DispatchQueue.main.async {
                        self.pending.remove(key)
                        if self.stopped.remove(key) != nil { return }
                        guard let data = data else { self.notFound(task, url); return }
                        self.respond(task, url, data, "image/jpeg")
                    }
                }
                return
            }
        } else {
            fileURL = wwwURL.appendingPathComponent(String(path.dropFirst()))
        }
        guard let data = try? Data(contentsOf: fileURL) else { notFound(task, url); return }
        respond(task, url, data, Self.mime(fileURL.pathExtension))
    }

    private func respond(_ task: WKURLSchemeTask, _ url: URL, _ data: Data, _ type: String) {
        let total = data.count
        if let rangeHdr = task.request.value(forHTTPHeaderField: "Range"),
           rangeHdr.hasPrefix("bytes="), total > 0 {
            let parts = rangeHdr.dropFirst(6).split(separator: "-", omittingEmptySubsequences: false)
            let start = max(0, Int(parts.first ?? "0") ?? 0)
            let reqEnd = parts.count > 1 && !parts[1].isEmpty ? (Int(parts[1]) ?? (total - 1)) : (total - 1)
            let end = min(total - 1, max(start, reqEnd))
            let slice = data.subdata(in: start..<(end + 1))
            let headers = [
                "Content-Type": type,
                "Content-Length": "\(slice.count)",
                "Content-Range": "bytes \(start)-\(end)/\(total)",
                "Accept-Ranges": "bytes",
                "Cache-Control": "no-cache"
            ]
            let resp = HTTPURLResponse(url: url, statusCode: 206, httpVersion: "HTTP/1.1", headerFields: headers)!
            task.didReceive(resp)
            task.didReceive(slice)
            task.didFinish()
            return
        }
        let headers = [
            "Content-Type": type,
            "Content-Length": "\(total)",
            "Accept-Ranges": "bytes",
            "Cache-Control": "no-cache"
        ]
        let resp = HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1", headerFields: headers)!
        task.didReceive(resp)
        task.didReceive(data)
        task.didFinish()
    }

    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {
        let key = ObjectIdentifier(task)
        if pending.contains(key) { stopped.insert(key) }
    }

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
        case "mp3": return "audio/mpeg"
        case "ogg": return "audio/ogg"
        case "wav": return "audio/wav"
        case "m4a": return "audio/mp4"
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
    private let audio = AVAudioEngine()
    private var recRequest: SFSpeechAudioBufferRecognitionRequest?
    private var recTask: SFSpeechRecognitionTask?
    private var silenceTimer: Timer?
    private var lastText = ""
    private let recognizer = SFSpeechRecognizer(locale: Locale(identifier: "tr-TR"))

    /// Cihazdaki Türkçe sesler; en kaliteli olan başta.
    private static var turkishVoices: [AVSpeechSynthesisVoice] {
        AVSpeechSynthesisVoice.speechVoices().filter { $0.language.hasPrefix("tr") }
            .sorted { $0.quality.rawValue > $1.quality.rawValue }
    }

    private static func jsString(_ t: String) -> String {
        let data = (try? JSONSerialization.data(withJSONObject: [t], options: [])) ?? Data("[\"\"]".utf8)
        let arr = String(data: data, encoding: .utf8) ?? "[\"\"]"
        return String(arr.dropFirst().dropLast())
    }

    private static func voiceListJS() -> String {
        let saved = UserDefaults.standard.string(forKey: "voice") ?? ""
        let cur = turkishVoices.first(where: { $0.identifier == saved }) ?? turkishVoices.first
        let items = turkishVoices.prefix(12).map { v -> String in
            "{\"n\":" + jsString(v.identifier) + ",\"l\":" + jsString(v.name) + ",\"q\":" + String(v.quality.rawValue * 100) +
                ",\"on\":" + (v.identifier == cur?.identifier ? "true" : "false") + "}"
        }
        return "window.__IOS_VOICES__ = [" + items.joined(separator: ",") + "];"
    }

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
        setRate: function (r) { post({ fn: 'rate', r: String(r) }); },
        voices: function () { return JSON.stringify(window.__IOS_VOICES__ || []); },
        setVoice: function (n) { post({ fn: 'voice', n: String(n) }); },
        canListen: function () { return !!window.__IOS_CAN_LISTEN__; },
        listen: function () { post({ fn: 'listen' }); },
        stop: function () { post({ fn: 'stop' }); },
        ttsOk: function () { return true; },
        openUrl: function (u) { post({ fn: 'open', u: String(u) }); },
        preparePdf: function (id, u) { post({ fn: 'pdf', id: String(id), u: String(u) }); },
        canRenderPdf: function () { return true; },
        playVideo: function (u, t) { post({ fn: 'video', u: String(u), t: String(t || '') }); },
        canCheckOwner: function () { return !!window.__IOS_CAN_OWNER__; },
        checkOwner: function () { post({ fn: 'owner' }); },
        saveFile: function (n, t) { post({ fn: 'save', n: String(n), t: String(t) }); },
        pickFile: function () { post({ fn: 'pick' }); }
      };
    })();
    """

    override func loadView() {
        let cfg = WKWebViewConfiguration()
        let www = Bundle.main.resourceURL!.appendingPathComponent("www", isDirectory: true)
        let assets = AssetSchemeHandler(www: www, cache: Self.pdfCacheDir)
        let renderer = pdf // tembel değişkeni ana iş parçacığında oluştur
        assets.renderPage = { id, n in renderer.pageJPEG(id: id, page: n) }
        cfg.setURLSchemeHandler(assets, forURLScheme: "app")
        cfg.allowsInlineMediaPlayback = true
        cfg.mediaTypesRequiringUserActionForPlayback = []
        cfg.websiteDataStore = .default()

        let ucc = WKUserContentController()
        ucc.add(WeakScriptHandler(self), name: "app")
        let canListen = (recognizer?.isAvailable ?? false) ? "true" : "false"
        ucc.addUserScript(WKUserScript(source: Self.bridgeJS + Self.voiceListJS() + "window.__IOS_CAN_LISTEN__ = " + canListen + ";" + Self.canOwnerJS(),
                                       injectionTime: .atDocumentStart, forMainFrameOnly: true))
        cfg.userContentController = ucc

        web = WKWebView(frame: .zero, configuration: cfg)
        web.navigationDelegate = self
        web.uiDelegate = self
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.scrollView.bounces = false
        web.isOpaque = false
        web.backgroundColor = UIColor(red: 0.96, green: 0.95, blue: 1.0, alpha: 1)
        #if DEBUG
        if #available(iOS 16.4, *) { web.isInspectable = true }
        #endif
        view = web
    }

    override func viewDidLoad() {
        super.viewDidLoad()
        speech.delegate = self
        web.load(URLRequest(url: URL(string: "app://local/index.html")!))
    }

    override var preferredStatusBarStyle: UIStatusBarStyle { .lightContent }

    override func viewSafeAreaInsetsDidChange() {
        super.viewSafeAreaInsetsDidChange()
        pushInsets()
    }

    /// Tarayıcıda açılabilecek adresler (yalnızca https): MEB/EBA/okul siteleri ve birkaç eğitim sitesi.
    static func isExternalAllowed(_ url: URL) -> Bool {
        if PdfRenderer.isAllowed(url) { return true }
        guard url.scheme == "https", let h = url.host?.lowercased() else { return false }
        return ["www.ozlemcankurt.com.tr", "ozlemcankurt.com.tr", "www.tudem.com", "tudem.com", "disk.yandex.com.tr"].contains(h)
    }

    private func pushInsets() {
        let i = view.safeAreaInsets
        run("document.documentElement.style.setProperty('--sat','\(Int(i.top))px');" +
            "document.documentElement.style.setProperty('--sab','\(Int(i.bottom))px');" +
            "document.documentElement.style.setProperty('--sal','\(Int(i.left))px');" +
            "document.documentElement.style.setProperty('--sar','\(Int(i.right))px');")
    }

    func run(_ js: String) {
        DispatchQueue.main.async { [weak self] in self?.web.evaluateJavaScript(js, completionHandler: nil) }
    }

    // MARK: - Web sayfasından gelen istekler

    func userContentController(_ ucc: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.frameInfo.isMainFrame, message.frameInfo.securityOrigin.protocol == "app",
              let m = message.body as? [String: Any], let fn = m["fn"] as? String else { return }
        switch fn {
        case "speak":
            speak(m["t"] as? String ?? "")
        case "stop":
            speech.stopSpeaking(at: .immediate)
        case "rate":
            if let r = Float(m["r"] as? String ?? "") { UserDefaults.standard.set(max(0.6, min(1.4, r)), forKey: "rate") }
        case "voice":
            UserDefaults.standard.set(m["n"] as? String ?? "", forKey: "voice")
        case "listen":
            startListening()
        case "open":
            if let s = m["u"] as? String, let u = URL(string: s), Self.isExternalAllowed(u) {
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
        case "owner":
            checkOwner()
        case "save":
            if let n = m["n"] as? String, let t = m["t"] as? String { saveBackup(name: n, text: t) }
        case "pick":
            pickBackup()
        default:
            break
        }
    }

    private func speak(_ text: String) {
        speech.stopSpeaking(at: .immediate)
        try? AVAudioSession.sharedInstance().setCategory(.playback, mode: .spokenAudio, options: [.duckOthers])
        let saved = UserDefaults.standard.string(forKey: "voice") ?? ""
        let tr = Self.turkishVoices.first(where: { $0.identifier == saved }) ?? Self.turkishVoices.first ?? AVSpeechSynthesisVoice(language: "tr-TR")
        // İngilizce konularda ⟪ ⟫ arasındaki parçalar İngiliz aksanıyla okunur
        let en = Self.englishVoice
        let r = UserDefaults.standard.object(forKey: "rate") as? Float ?? 0.95
        var parts: [(String, Bool)] = []
        var rest = Substring(text)
        while let a = rest.firstIndex(of: "⟪") {
            parts.append((String(rest[..<a]), false))
            let after = rest[rest.index(after: a)...]
            if let b = after.firstIndex(of: "⟫") {
                parts.append((String(after[..<b]), en != nil))
                rest = after[after.index(after: b)...]
            } else { rest = after; break }
        }
        parts.append((String(rest), false))
        let items = parts.filter { $0.0.rangeOfCharacter(from: .alphanumerics) != nil }
        firstUtt = nil; lastUtt = nil
        for (i, p) in items.enumerated() {
            let u = AVSpeechUtterance(string: p.0.trimmingCharacters(in: .whitespaces))
            u.voice = p.1 ? en : tr
            u.rate = AVSpeechUtteranceDefaultSpeechRate * r
            u.pitchMultiplier = 1.0
            u.postUtteranceDelay = i == items.count - 1 ? 0.1 : 0.02
            if i == 0 { firstUtt = u }
            if i == items.count - 1 { lastUtt = u }
            speech.speak(u)
        }
    }
    private var firstUtt: AVSpeechUtterance?
    private var lastUtt: AVSpeechUtterance?

    /// Cihazdaki en kaliteli İngiliz (en-GB) sesi; yoksa başka bir İngilizce ses.
    private static var englishVoice: AVSpeechSynthesisVoice? {
        let all = AVSpeechSynthesisVoice.speechVoices().filter { $0.language.hasPrefix("en") }
            .sorted { $0.quality.rawValue > $1.quality.rawValue }
        return all.first(where: { $0.language == "en-GB" }) ?? AVSpeechSynthesisVoice(language: "en-GB") ?? all.first
    }

    // MARK: - Sesli soru (konuşmayı yazıya çevirme)

    private func startListening() {
        speech.stopSpeaking(at: .immediate)
        if audio.isRunning { finishListening(); return }
        SFSpeechRecognizer.requestAuthorization { [weak self] status in
            DispatchQueue.main.async {
                guard status == .authorized else { self?.run("window.onSpeechError&&onSpeechError('izin')"); return }
                AVAudioSession.sharedInstance().requestRecordPermission { ok in
                    DispatchQueue.main.async {
                        if ok { self?.beginRecognition() } else { self?.run("window.onSpeechError&&onSpeechError('izin')") }
                    }
                }
            }
        }
    }

    private func beginRecognition() {
        guard let recognizer = recognizer, recognizer.isAvailable else { run("window.onSpeechError&&onSpeechError('yok')"); return }
        do {
            let session = AVAudioSession.sharedInstance()
            try session.setCategory(.playAndRecord, mode: .measurement, options: [.duckOthers, .defaultToSpeaker])
            try session.setActive(true, options: .notifyOthersOnDeactivation)
            let req = SFSpeechAudioBufferRecognitionRequest()
            req.shouldReportPartialResults = true
            recRequest = req
            lastText = ""
            let input = audio.inputNode
            input.removeTap(onBus: 0)
            input.installTap(onBus: 0, bufferSize: 1024, format: input.outputFormat(forBus: 0)) { buf, _ in req.append(buf) }
            audio.prepare()
            try audio.start()
            run("window.onSpeechState&&onSpeechState('listening')")
            restartSilenceTimer(after: 6)
            recTask = recognizer.recognitionTask(with: req) { [weak self] result, error in
                guard let self = self else { return }
                if let result = result {
                    self.lastText = result.bestTranscription.formattedString
                    self.restartSilenceTimer(after: 1.6)
                    if result.isFinal { self.finishListening() }
                } else if error != nil {
                    self.finishListening()
                }
            }
        } catch {
            run("window.onSpeechError&&onSpeechError('yok')")
        }
    }

    private func restartSilenceTimer(after seconds: TimeInterval) {
        DispatchQueue.main.async {
            self.silenceTimer?.invalidate()
            self.silenceTimer = Timer.scheduledTimer(withTimeInterval: seconds, repeats: false) { [weak self] _ in self?.finishListening() }
        }
    }

    private func finishListening() {
        DispatchQueue.main.async {
            guard self.recRequest != nil || self.audio.isRunning else { return }
            self.silenceTimer?.invalidate(); self.silenceTimer = nil
            if self.audio.isRunning { self.audio.stop(); self.audio.inputNode.removeTap(onBus: 0) }
            self.recRequest?.endAudio(); self.recRequest = nil
            self.recTask?.cancel(); self.recTask = nil
            try? AVAudioSession.sharedInstance().setCategory(.playback, mode: .spokenAudio, options: [.duckOthers])
            let t = self.lastText.trimmingCharacters(in: .whitespacesAndNewlines)
            self.lastText = ""
            if t.isEmpty { self.run("window.onSpeechError&&onSpeechError('iptal')"); return }
            self.run("window.onSpeech&&onSpeech(" + Self.jsString(t) + ")")
        }
    }

    // MARK: - Veli şifresi unutulunca: telefonun ekran kilidiyle doğrulama
    // Kilidi (Face ID, Touch ID ya da parola) iOS sorar; uygulama yalnızca sonucu öğrenir.

    private static func canOwnerJS() -> String {
        let ok = LAContext().canEvaluatePolicy(.deviceOwnerAuthentication, error: nil)
        return "window.__IOS_CAN_OWNER__ = " + (ok ? "true" : "false") + ";"
    }

    private func checkOwner() {
        LAContext().evaluatePolicy(.deviceOwnerAuthentication,
                                   localizedReason: "Yeni veli şifresi belirlemek için telefonun sahibi olduğunu doğrula.") { [weak self] ok, _ in
            self?.run("window.onOwnerCheck&&onOwnerCheck(" + (ok ? "true" : "false") + ")")
        }
    }

    // MARK: - İlerleme yedeği: dosyanın yerini kullanıcı iOS'un Dosyalar penceresinde seçer

    private var savePicker: UIDocumentPickerViewController?
    private var backupTemp: URL?
    private static let backupMax = 20 * 1024 * 1024

    private func saveBackup(name: String, text: String) {
        guard name.range(of: "^[A-Za-z0-9._-]{1,60}$", options: .regularExpression) != nil else { return }
        let url = FileManager.default.temporaryDirectory.appendingPathComponent(name)
        do { try Data(text.utf8).write(to: url, options: .atomic) } catch {
            run("window.onBackupSaved&&onBackupSaved('hata')")
            return
        }
        let p = UIDocumentPickerViewController(forExporting: [url], asCopy: true)
        p.delegate = self
        savePicker = p
        backupTemp = url
        present(p, animated: true)
    }

    private func pickBackup() {
        // Bazı uygulamalar dosyayı .json olarak tanıtmaz; hepsi gösterilir, içeriği web kodu denetler
        let p = UIDocumentPickerViewController(forOpeningContentTypes: [.item], asCopy: true)
        p.delegate = self
        p.allowsMultipleSelection = false
        present(p, animated: true)
    }

    private func finishSave(_ result: String) {
        if let u = backupTemp { try? FileManager.default.removeItem(at: u) }
        backupTemp = nil
        savePicker = nil
        run("window.onBackupSaved&&onBackupSaved('" + result + "')")
    }

    private func readBackup(_ url: URL) {
        DispatchQueue.global(qos: .userInitiated).async { [weak self] in
            var text: String?
            if let size = (try? url.resourceValues(forKeys: [.fileSizeKey]))?.fileSize, size <= Self.backupMax,
               let data = try? Data(contentsOf: url) { text = String(decoding: data, as: UTF8.self) }
            try? FileManager.default.removeItem(at: url) // iOS'un uygulama için çıkardığı geçici kopya
            if let t = text {
                self?.run("window.onBackupPicked&&onBackupPicked('tamam'," + Self.jsString(t) + ")")
            } else {
                self?.run("window.onBackupPicked&&onBackupPicked('hata')")
            }
        }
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
        if Self.isExternalAllowed(url) { UIApplication.shared.open(url) } // okul PDF'leri vb. Safari'de açılır
        decisionHandler(.cancel)
    }

    func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration,
                 for navigationAction: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
        if let url = navigationAction.request.url, Self.isExternalAllowed(url) {
            UIApplication.shared.open(url)
        }
        return nil
    }
}

// MARK: - Dosyalar penceresinin sonucu
extension WebViewController: UIDocumentPickerDelegate {
    func documentPicker(_ controller: UIDocumentPickerViewController, didPickDocumentsAt urls: [URL]) {
        if controller === savePicker { finishSave(urls.isEmpty ? "hata" : "tamam"); return }
        guard let u = urls.first else { run("window.onBackupPicked&&onBackupPicked('iptal')"); return }
        readBackup(u)
    }

    func documentPickerWasCancelled(_ controller: UIDocumentPickerViewController) {
        if controller === savePicker { finishSave("iptal"); return }
        run("window.onBackupPicked&&onBackupPicked('iptal')")
    }
}

// MARK: - Konuşma durumu ("Puhu Anlatıyor" ekranı konuşma bitince sonraki adıma geçer)
extension WebViewController: AVSpeechSynthesizerDelegate {
    // Metin birden çok parçaya (Türkçe / İngilizce) bölünebildiğinden ilk parçanın başı ve son parçanın sonu bildirilir
    func speechSynthesizer(_ s: AVSpeechSynthesizer, didStart u: AVSpeechUtterance) {
        if u === firstUtt { run("window.onTtsState&&onTtsState('start')") }
    }
    func speechSynthesizer(_ s: AVSpeechSynthesizer, didFinish u: AVSpeechUtterance) {
        if u === lastUtt { run("window.onTtsState&&onTtsState('done')") }
    }
    func speechSynthesizer(_ s: AVSpeechSynthesizer, didCancel u: AVSpeechUtterance) {
        if u === lastUtt { run("window.onTtsState&&onTtsState('stop')") }
    }
}
