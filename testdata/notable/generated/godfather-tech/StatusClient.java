import okhttp3.WebSocket;
import okhttp3.OkHttpClient;
import okhttp3.Request;
class StatusClient {
    WebSocket relay;
    void connect(OkHttpClient client, okhttp3.WebSocketListener listener) {
        relay = client.newWebSocket(new Request.Builder().url("wss://status.invalid/events").build(), listener);
    }
    void heartbeat() { this.relay.send("online"); }
}
