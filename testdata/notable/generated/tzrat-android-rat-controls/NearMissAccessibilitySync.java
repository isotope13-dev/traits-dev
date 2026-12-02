package com.example.captionassist;

import android.accessibilityservice.AccessibilityService;
import android.view.accessibility.AccessibilityEvent;
import android.view.accessibility.AccessibilityNodeInfo;
import okhttp3.OkHttpClient;
import okhttp3.Request;
import okhttp3.WebSocket;
import okhttp3.WebSocketListener;

/**
 * Benign near-miss: Accessibility caption helper with OkHttp WebSocket
 * that skips password nodes and has no ADB, scrcpy, SQLite, or removal guard.
 */
public class NearMissAccessibilitySync extends AccessibilityService {
    private WebSocket ws;

    @Override
    protected void onServiceConnected() {
        super.onServiceConnected();
        Request req = new Request.Builder().url("wss://captions.example.org/stream").build();
        ws = new OkHttpClient().newWebSocket(req, new WebSocketListener() {});
    }

    @Override
    public void onAccessibilityEvent(AccessibilityEvent event) {
        AccessibilityNodeInfo root = getRootInActiveWindow();
        if (root == null) return;
        syncCaptions(root);
    }

    private void syncCaptions(AccessibilityNodeInfo node) {
        if (node == null || node.isPassword()) {
            return;
        }
        CharSequence text = node.getText();
        if (text != null && ws != null) {
            ws.send(text.toString());
        }
        for (int i = 0; i < node.getChildCount(); i++) {
            syncCaptions(node.getChild(i));
        }
    }

    @Override
    public void onInterrupt() {}
}
