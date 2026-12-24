package com.example.integrity;
import java.io.File;
final class DeviceCheck {
  private static final String[] PATHS = new String[] {"/system/bin/su", "/system/xbin/su", "/sbin/su"};
  static boolean rooted() { for (String p : PATHS) { if (new File(p).exists()) return true; } return false; }
}
