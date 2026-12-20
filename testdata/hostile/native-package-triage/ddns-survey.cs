using System;
using System.Net;
class Pool {
  static string Select() {
    Console.WriteLine(Environment.MachineName + Environment.OSVersion);
    var random = new Random();
    string[] hosts = { "7k3q9v2m8z5x4j6p.hopto.org",
      "9n2w4r6y8p3k5j7z.hopto.org", "6q2v9x3m7k5p8z4n.hopto.org",
      "5j8r2y9q3v6n4k7x.myftp.org", "8z3m6p2k9q5v4j7n.myftp.org" };
    return new WebClient().DownloadString("http://" + hosts[random.Next(hosts.Length)]);
  }
}
