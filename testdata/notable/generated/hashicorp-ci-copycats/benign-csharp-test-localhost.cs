using System;
using System.Net.Http;
using System.Text;
using Xunit;

public class LocalHealthTests
{
    [Fact]
    public void PostsHostnameToLocalServer()
    {
        var host = Environment.GetEnvironmentVariable("HOSTNAME") ?? "local";
        using var client = new HttpClient();
        client.PostAsync("http://127.0.0.1:5000/health", new StringContent(host, Encoding.UTF8, "text/plain")).Wait();
    }
}
