package com.example.reader

import android.content.Context
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient

class BenignOfflineWebView(private val context: Context, private val webView: WebView) {
    fun init() {
        webView.settings.javaScriptEnabled = true
        webView.settings.mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
        webView.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse? {
                if (request.url.path == "/offline.css") {
                    return WebResourceResponse("text/css", "utf-8", context.assets.open("offline.css"))
                }
                return super.shouldInterceptRequest(view, request)
            }
        }
    }
}
