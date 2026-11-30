import android.content.Context;
import android.database.Cursor;
import android.provider.Telephony;
abstract class LocalViewer extends Context {
    String showInbox() {
        StringBuilder result = new StringBuilder();
        try (Cursor cursor = getContentResolver().query(Telephony.Sms.Inbox.CONTENT_URI,
                null, null, null, null)) {
            while (cursor.moveToNext()) {
                String sender = cursor.getString(cursor.getColumnIndexOrThrow("address"));
                String body = cursor.getString(cursor.getColumnIndexOrThrow("body"));
                result.append(sender).append(body);
            }
        }
        return result.toString();
    }
}
