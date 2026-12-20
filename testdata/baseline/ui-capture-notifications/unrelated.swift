import UIKit

func observeLifecycle(_ owner: Any, callback: Selector) {
    NotificationCenter.default.addObserver(owner, selector: callback,
        name: UIApplication.didBecomeActiveNotification, object: nil)
}
