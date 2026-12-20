using System;
using System.Net;
class Catalog {
  static readonly string[] Suffixes = { "hopto.org", "myftp.org", "www.duckdns.org" };
  static int Sample() { return new Random().Next(10); }
  static string Update() { return new WebClient().DownloadString("https://example.net/status"); }
}
