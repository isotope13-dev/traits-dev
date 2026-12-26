package com.example.autobot;
import android.content.ContentResolver;
import android.provider.Settings;

public class AccessibilityArgv {
    public static void enable(ContentResolver resolver) throws Exception {
        Runtime.getRuntime().exec(new String[]{"pm", "grant", "com.example.autobot", "android.permission.WRITE_SECURE_SETTINGS"});
        Settings.Secure.putString(resolver, "enabled_accessibility_services", "com.example.autobot/.AutoService");
    }
}
