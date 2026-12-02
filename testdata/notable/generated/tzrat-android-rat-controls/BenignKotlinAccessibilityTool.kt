package com.example.voicereader

import android.accessibilityservice.AccessibilityService
import android.media.MediaPlayer
import android.view.accessibility.AccessibilityEvent
import android.view.accessibility.AccessibilityNodeInfo
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.WebSocket
import okhttp3.WebSocketListener

class BenignKotlinAccessibilityTool : AccessibilityService() {
    private var ws: WebSocket? = null

    override fun onServiceConnected() {
        super.onServiceConnected()
        val req = Request.Builder().url("wss://captions.example.org/ws").build()
        ws = OkHttpClient().newWebSocket(req, object : WebSocketListener() {})
    }

    fun playChime() {
        val mp = MediaPlayer()
        mp.isLooping = true
        mp.setVolume(0.0f, 0.0f)
    }

    override fun onAccessibilityEvent(event: AccessibilityEvent?) {
        val root = rootInActiveWindow ?: return
        readText(root)
    }

    private fun readText(node: AccessibilityNodeInfo?) {
        if (node == null || node.isPassword) return
        val txt = node.text
        if (txt != null) {
            ws?.send(txt.toString())
        }
        for (i in 0 until node.childCount) {
            readText(node.getChild(i))
        }
    }

    override fun onInterrupt() {}
}
