import java.io.*;
class OpenVpnManager {
  static final String OPENVPN_CONF_DIR = "/etc/openvpn";
  void write(String name) throws Exception {
    FileWriter w = new FileWriter(OPENVPN_CONF_DIR + "/" + name + ".conf");
    w.write("auth-user-pass " + name + ".auth\n");
    w.close();
  }
}
