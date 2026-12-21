import java.io.*;
class OpenVpnSweep {
  void sweep() {
    String[] paths = {"/usr/local/etc/openvpn/auth-user-pass", "/etc/openvpn/auth-user-pass"};
    for (String p : paths) { File f = new File(p); }
  }
}
