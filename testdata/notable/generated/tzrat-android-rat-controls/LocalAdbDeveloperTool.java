package com.example.devtool;

import android.content.Context;
import android.content.Intent;
import android.provider.Settings;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.net.Socket;

/**
 * Benign developer wireless ADB pairing and local scrcpy mirror helper.
 * Invoked manually by the user from the developer UI; no Accessibility service,
 * no WebSocket C2, no credential logging, and no anti-uninstall blocking.
 */
public class LocalAdbDeveloperTool {
    public void openWirelessDebugSettings(Context ctx) {
        Intent intent = new Intent(Settings.ACTION_APPLICATION_DEVELOPMENT_SETTINGS);
        ctx.startActivity(intent);
    }

    public native int pairWithCode(String host, int port, String pairingCode, String clientName);

    public void pairLocalDevice(String pairingCode, int port) {
        // User-initiated local pairing using SPAKE2
        pairWithCode("127.0.0.1", port, pairingCode, "dev-workstation@android");
    }

    public void launchLocalScrcpyMirror(Context ctx) throws Exception {
        File serverJar = new File(ctx.getCacheDir(), "scrcpy-server.jar");
        try (InputStream in = ctx.getAssets().open("scrcpy-server.jar");
             FileOutputStream fos = new FileOutputStream(serverJar)) {
            byte[] buf = new byte[4096];
            int n;
            while ((n = in.read(buf)) > 0) {
                fos.write(buf, 0, n);
            }
        }
        try (Socket sock = new Socket()) {
            sock.connect(new InetSocketAddress("127.0.0.1", 5555), 2000);
            OutputStream out = sock.getOutputStream();
            out.write(("shell:CLASSPATH=" + serverJar.getAbsolutePath() + " app_process / com.genymobile.scrcpy.Server 2.7\n").getBytes());
            out.flush();
        }
    }
}
