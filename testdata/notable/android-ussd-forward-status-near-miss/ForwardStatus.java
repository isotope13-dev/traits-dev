package com.example.carrier;

import android.content.Context;
import android.os.Handler;
import android.os.Looper;
import android.telephony.TelephonyManager;

public class ForwardStatus {
    // Interrogate (*#21#) and erase (##21#) only; never registers a destination.
    public static void check(Context context) {
        TelephonyManager tm = (TelephonyManager) context.getSystemService("phone");
        tm.sendUssdRequest("*#21#", null, new Handler(Looper.getMainLooper()));
    }
    public static void clear(Context context) {
        TelephonyManager tm = (TelephonyManager) context.getSystemService("phone");
        tm.sendUssdRequest("##21#", null, new Handler(Looper.getMainLooper()));
    }
}
