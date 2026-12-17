class Helper {
    void check(String urlBarId) {
        AccessibilityNodeInfo root = getRootInActiveWindow();
        for (AccessibilityNodeInfo bar : root.findAccessibilityNodeInfosByViewId("com.android.chrome:id/url_bar")) {
            String shown = bar.getText().toString();
            if (!shown.startsWith("https://app.example/")) {
                throw new IllegalStateException("Chrome's address bar does not show the pinned site");
            }
        }
    }
}
