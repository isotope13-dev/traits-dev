using System;
using System.IO;
class LogClear {
  static void Main() {
    string[] logs = { "/var/log/auth.log", "/var/log/messages", "/var/log/cron" };
    foreach (string log in logs) File.WriteAllText(log, "");
  }
}
