import UIKit
import WebKit

/// YouTube oynatma listesini uygulamanın içinde oynatır.
/// YouTube gömülü oynatıcısı bir web adresi (Referer) istediği için sayfa youtube-nocookie.com tabanlı yüklenir.
final class VideoViewController: UIViewController, WKNavigationDelegate, WKUIDelegate {
    private let embedURL: URL
    private let titleText: String
    private var web: WKWebView!
    private static let base = URL(string: "https://www.youtube-nocookie.com/")!

    init(embedURL: URL, titleText: String) {
        self.embedURL = embedURL
        self.titleText = titleText
        super.init(nibName: nil, bundle: nil)
    }

    required init?(coder: NSCoder) { fatalError("init(coder:) kullanılmıyor") }

    override var preferredStatusBarStyle: UIStatusBarStyle { .lightContent }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = .black

        let cfg = WKWebViewConfiguration()
        cfg.allowsInlineMediaPlayback = true
        cfg.mediaTypesRequiringUserActionForPlayback = []
        web = WKWebView(frame: .zero, configuration: cfg)
        web.navigationDelegate = self
        web.uiDelegate = self
        web.isOpaque = false
        web.backgroundColor = .black
        web.scrollView.isScrollEnabled = false
        web.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(web)

        let close = UIButton(type: .system)
        close.setTitle("✕  Kapat", for: .normal)
        close.titleLabel?.font = .boldSystemFont(ofSize: 18)
        close.tintColor = .white
        close.backgroundColor = UIColor(white: 1, alpha: 0.18)
        close.layer.cornerRadius = 14
        close.translatesAutoresizingMaskIntoConstraints = false
        close.addTarget(self, action: #selector(closeTapped), for: .touchUpInside)
        view.addSubview(close)

        let label = UILabel()
        label.text = titleText
        label.textColor = .white
        label.font = .boldSystemFont(ofSize: 16)
        label.numberOfLines = 2
        label.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(label)

        let g = view.safeAreaLayoutGuide
        NSLayoutConstraint.activate([
            close.topAnchor.constraint(equalTo: g.topAnchor, constant: 8),
            close.leadingAnchor.constraint(equalTo: g.leadingAnchor, constant: 12),
            close.heightAnchor.constraint(equalToConstant: 44),
            close.widthAnchor.constraint(greaterThanOrEqualToConstant: 110),
            label.centerYAnchor.constraint(equalTo: close.centerYAnchor),
            label.leadingAnchor.constraint(equalTo: close.trailingAnchor, constant: 12),
            label.trailingAnchor.constraint(equalTo: g.trailingAnchor, constant: -12),
            web.topAnchor.constraint(equalTo: close.bottomAnchor, constant: 10),
            web.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            web.trailingAnchor.constraint(equalTo: view.trailingAnchor),
            web.bottomAnchor.constraint(equalTo: g.bottomAnchor)
        ])

        let src = embedURL.absoluteString.replacingOccurrences(of: "&", with: "&amp;").replacingOccurrences(of: "\"", with: "&quot;")
        let html = """
        <!doctype html><html><head>
        <meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1">
        <style>html,body{margin:0;height:100%;background:#000}
        .w{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);aspect-ratio:16/9;max-height:100%}
        iframe{position:absolute;inset:0;width:100%;height:100%;border:0}</style>
        </head><body><div class="w"><iframe src="\(src)" referrerpolicy="strict-origin-when-cross-origin"
        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe></div></body></html>
        """
        web.loadHTMLString(html, baseURL: Self.base)
    }

    @objc private func closeTapped() {
        dismiss(animated: true)
    }

    // Oynatıcının içindeki "YouTube'da izle" gibi bağlantılar uygulamadan çıkarmasın.
    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        if action.targetFrame?.isMainFrame == false { decisionHandler(.allow); return }
        if let u = action.request.url, u.host == Self.base.host, u.path == "/" || u.path.isEmpty {
            decisionHandler(.allow); return
        }
        decisionHandler(action.navigationType == .other && action.request.url?.absoluteString == "about:blank" ? .allow : .cancel)
    }

    func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration,
                 for navigationAction: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
        nil
    }
}
