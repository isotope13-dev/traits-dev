package com.example.benign;

import android.content.Context;
import android.net.Uri;
import android.os.Bundle;
import android.util.Log;
import okhttp3.OkHttpClient;
import okhttp3.Request;

public class BenignProviderCaller {
    private static final String TAG = "Settings";

    public void loadTheme(Context context, String reqId) throws Exception {
        Bundle out = context.getContentResolver().call(
            Uri.parse("content://com.example.settings.provider"),
            "get_theme_config",
            null,
            null
        );
        if (out != null) {
            String theme = out.getString("theme_mode");
            Log.d(TAG, "theme: " + theme);
            OkHttpClient client = new OkHttpClient();
            Request req = new Request.Builder()
                .url("https://api.example.com/v1/user-info/profile")
                .addHeader("X-Request-Id", reqId)
                .get()
                .build();
            client.newCall(req).execute();
        }
    }
}
