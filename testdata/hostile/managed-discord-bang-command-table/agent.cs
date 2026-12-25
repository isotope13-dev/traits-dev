using System;
using System.Diagnostics;
using System.Drawing;
using System.Net;
namespace Demo {
  class Agent {
    const string Api = "https://discord.com/api/v10/channels/";
    static void Main() {
      string[] cmds = { "!cmd", "!upload", "!screen", "!focus" };
      var psi = new ProcessStartInfo("cmd.exe", "/D /C " + "dir");
      using (var bmp = new Bitmap(10, 10)) using (var g = Graphics.FromImage(bmp)) g.CopyFromScreen(0, 0, 0, 0, bmp.Size);
    }
  }
}
