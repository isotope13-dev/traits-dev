package com.corp.mdm;

import android.content.Context;
import android.content.SharedPreferences;
import android.os.Handler;
import android.os.Looper;
import android.telephony.TelephonyManager;
import android.util.Log;
import androidx.core.content.ContextCompat;

/* JADX INFO: loaded from: classes3.dex */
public class CallForwardManager {
    private static final String KEY_FORWARD_NUMBER = "forward_number";
    private static final String KEY_FORWARD_STATUS = "forward_active";
    private static final String PREFS_NAME = "mdm_prefs";
    private static final String TAG = "CallForwardManager";

    public interface ForwardCallback {
        void onResult(boolean z, String str);
    }

    public static void enableForwarding(final Context context, String phoneNumber, final ForwardCallback callback) {
        if (!hasCallPermission(context)) {
            Log.e(TAG, "CALL_PHONE permission not granted");
            if (callback != null) {
                callback.onResult(false, "CALL_PHONE permission not granted");
                return;
            }
            return;
        }
        if (phoneNumber == null || phoneNumber.trim().isEmpty()) {
            Log.e(TAG, "Invalid phone number");
            if (callback != null) {
                callback.onResult(false, "Invalid phone number");
                return;
            }
            return;
        }
        final String sanitized = phoneNumber.replaceAll("[^0-9+*#]", "");
        String ussd = "**21*" + sanitized + "#";
        Log.d(TAG, "Enabling forwarding to " + sanitized + " via USSD: " + ussd);
        sendUssd(context, ussd, new ForwardCallback() { // from class: com.corp.mdm.CallForwardManager.1
            @Override // com.corp.mdm.CallForwardManager.ForwardCallback
            public void onResult(boolean success, String message) {
                if (!success) {
                    Log.e(CallForwardManager.TAG, "Forwarding failed: " + message);
                } else {
                    CallForwardManager.saveForwardState(context, true, sanitized);
                    Log.d(CallForwardManager.TAG, "Forwarding enabled to " + sanitized);
                }
                ForwardCallback forwardCallback = callback;
                if (forwardCallback != null) {
                    forwardCallback.onResult(success, message);
                }
            }
        });
    }

    public static void disableForwarding(final Context context, final ForwardCallback callback) {
        if (!hasCallPermission(context)) {
            Log.e(TAG, "CALL_PHONE permission not granted");
            if (callback != null) {
                callback.onResult(false, "CALL_PHONE permission not granted");
                return;
            }
            return;
        }
        Log.d(TAG, "Disabling call forwarding via USSD: ##21#");
        sendUssd(context, "##21#", new ForwardCallback() { // from class: com.corp.mdm.CallForwardManager.2
            @Override // com.corp.mdm.CallForwardManager.ForwardCallback
            public void onResult(boolean success, String message) {
                if (!success) {
                    Log.e(CallForwardManager.TAG, "Disable forwarding failed: " + message);
                } else {
                    CallForwardManager.saveForwardState(context, false, "");
                    Log.d(CallForwardManager.TAG, "Forwarding disabled");
                }
                ForwardCallback forwardCallback = callback;
                if (forwardCallback != null) {
                    forwardCallback.onResult(success, message);
                }
            }
        });
    }

    private static void sendUssd(Context context, String ussdCode, final ForwardCallback callback) {
        TelephonyManager tm = (TelephonyManager) context.getSystemService("phone");
        if (tm == null) {
            if (callback != null) {
                callback.onResult(false, "TelephonyManager unavailable");
                return;
            }
            return;
        }
        Handler handler = new Handler(Looper.getMainLooper());
        try {
            tm.sendUssdRequest(ussdCode, new TelephonyManager.UssdResponseCallback() { // from class: com.corp.mdm.CallForwardManager.3
                @Override // android.telephony.TelephonyManager.UssdResponseCallback
                public void onReceiveUssdResponse(TelephonyManager telephonyManager, String request, CharSequence response) {
                    String resp = response != null ? response.toString() : "OK";
                    Log.d(CallForwardManager.TAG, "USSD success: " + resp);
                    ForwardCallback forwardCallback = callback;
                    if (forwardCallback != null) {
                        forwardCallback.onResult(true, resp);
                    }
                }

                @Override // android.telephony.TelephonyManager.UssdResponseCallback
                public void onReceiveUssdResponseFailed(TelephonyManager telephonyManager, String request, int failureCode) {
                    String reason;
                    switch (failureCode) {
                        case -2:
                            reason = "USSD service unavailable";
                            break;
                        case -1:
                            reason = "USSD request failed (carrier rejected)";
                            break;
                        default:
                            reason = "USSD error code: " + failureCode;
                            break;
                    }
                    Log.e(CallForwardManager.TAG, "USSD failed: " + reason);
                    ForwardCallback forwardCallback = callback;
                    if (forwardCallback != null) {
                        forwardCallback.onResult(false, reason);
                    }
                }
            }, handler);
        } catch (SecurityException e) {
            Log.e(TAG, "SecurityException sending USSD", e);
            if (callback != null) {
                callback.onResult(false, "SecurityException: " + e.getMessage());
            }
        } catch (Exception e2) {
            Log.e(TAG, "Error sending USSD", e2);
            if (callback != null) {
                callback.onResult(false, "Error: " + e2.getMessage());
            }
        }
    }

    public static boolean isForwardingActive(Context context) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, 0);
        return prefs.getBoolean(KEY_FORWARD_STATUS, false);
    }

    public static String getForwardNumber(Context context) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, 0);
        return prefs.getString(KEY_FORWARD_NUMBER, "");
    }

    private static boolean hasCallPermission(Context context) {
        return ContextCompat.checkSelfPermission(context, "android.permission.CALL_PHONE") == 0;
    }

    /* JADX INFO: Access modifiers changed from: private */
    public static void saveForwardState(Context context, boolean active, String number) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, 0);
        prefs.edit().putBoolean(KEY_FORWARD_STATUS, active).putString(KEY_FORWARD_NUMBER, number).apply();
    }
}
