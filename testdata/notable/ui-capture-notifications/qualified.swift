import UIKit

func notificationNames() -> [Notification.Name] {
    return [UIKit.UIApplication.userDidTakeScreenshotNotification,
            UIKit.UIScreen.capturedDidChangeNotification]
}
