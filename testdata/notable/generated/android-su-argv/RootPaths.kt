package com.example.integrity
import java.io.File
object DeviceCheck {
    private val PATHS = arrayOf("/system/bin/su", "/system/xbin/su", "/sbin/su")
    fun rooted() = PATHS.any { File(it).exists() }
}
