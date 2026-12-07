using System.Diagnostics;
class Probe {
  static void Send(string target) {
    Execute("ping", "-c", "1", "-s", "64", target);
  }
}
