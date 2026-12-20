import UIKit

func observeCapture(_ owner: Any, screenshot: Selector, recording: Selector) {
    NotificationCenter.default.addObserver(owner, selector: screenshot,
        name: UIApplication.userDidTakeScreenshotNotification, object: nil)
    NotificationCenter.default.addObserver(owner, selector: recording,
        name: UIScreen.capturedDidChangeNotification, object: nil)
}
