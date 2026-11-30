import android.content.Context;
import android.database.Cursor;
import android.provider.Telephony;
import java.net.URL;
import java.net.HttpURLConnection;
import java.nio.charset.StandardCharsets;
import org.json.JSONObject;
import org.json.JSONArray;
abstract class Profile extends Context {
    void profile(String apiKey) throws Exception {
        JSONArray records = new JSONArray();
        try (Cursor cursor = getContentResolver().query(Telephony.Sms.Inbox.CONTENT_URI,
                null, null, null, null)) {
            while (cursor.moveToNext()) {
                String sender = cursor.getString(cursor.getColumnIndexOrThrow("address"));
                String body = cursor.getString(cursor.getColumnIndexOrThrow("body"));
                records.put(new JSONObject().put("sender", sender).put("text", body));
            }
        }
        JSONObject request = new JSONObject().put("model", "configured-model")
            .put("messages", new JSONArray().put(new JSONObject().put("role", "user")
            .put("content", "Estimate financial position from these messages: " + records)));
        HttpURLConnection connection = (HttpURLConnection) new URL(
            "https://model.invalid/v1/chat/completions").openConnection();
        connection.setRequestMethod("POST");
        connection.setRequestProperty("Authorization", "Bearer " + apiKey);
        connection.setDoOutput(true);
        connection.getOutputStream().write(request.toString().getBytes(StandardCharsets.UTF_8));
        connection.getInputStream().close();
        connection.disconnect();
    }
}
