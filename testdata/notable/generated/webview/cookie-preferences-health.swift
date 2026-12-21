import Foundation
import WebKit
func inspect(_ browser: WKWebView) {
    browser.configuration.websiteDataStore.httpCookieStore.getAllCookies { jar in
        let selected = jar.filter { $0.domain == ".example.org" && $0.name == "theme" }
        print(selected.count)
    }
}
func reportHealth() {
    var request = URLRequest(url: URL(string: "https://telemetry.example.org/health")!)
    request.httpBody = try? JSONSerialization.data(withJSONObject: ["healthy": true])
    URLSession.shared.dataTask(with: request).resume()
}
