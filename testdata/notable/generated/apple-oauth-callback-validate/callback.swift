import Foundation

// Legitimate Apple OAuth client: validates the authorization callback
// host only. No credential form is collected by this code.
struct OAuthCallback {
    func isAppleCallback(_ url: URL) -> Bool {
        url.host == "appleid.apple.com"
            && url.absoluteString.hasPrefix("https://appleid.apple.com/auth/authorize")
    }
}
