using System.Diagnostics;
class Probe {
  static void Send(int value, string target) {
    Execute("ping", "-c", "1", "-s", $"{80 + (value & 0x0f)}", target);
  }
}
