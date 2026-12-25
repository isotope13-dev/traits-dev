using System;
using System.Net.Http;
using System.Threading;

namespace HelpBot
{
    internal static class Program
    {
        private const string ChannelUrl = "https://discord.com/api/v9/channels/1234567890123456789/messages";

        private static void Main()
        {
            using (var http = new HttpClient())
            {
                while (true)
                {
                    var text = http.GetStringAsync(ChannelUrl + "?limit=5").Result;
                    if (text.Contains("!help")) Reply(http, "Commands: !help, !ping");
                    if (text.Contains("!ping")) Reply(http, "pong");
                    Thread.Sleep(5000);
                }
            }
        }

        private static void Reply(HttpClient http, string content)
        {
            var body = new StringContent("{\"content\":\"" + content + "\"}");
            http.PostAsync(ChannelUrl, body).Wait();
        }
    }
}
