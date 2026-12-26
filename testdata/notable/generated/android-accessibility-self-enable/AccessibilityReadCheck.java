package com.example.autobot;
import android.content.ContentResolver;
import android.provider.Settings;

public class AccessibilityReadCheck {
    public static String current(ContentResolver resolver) {
        return Settings.Secure.getString(resolver, "enabled_accessibility_services");
    }
}
