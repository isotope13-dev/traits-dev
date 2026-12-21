using System;
using System.Net.Http;

namespace AdminAuditTool
{
    public class PanelSessionAudit
    {
        public static void QuerySessions(string panelUrl, string apiKey)
        {
            using (var client = new HttpClient())
            {
                client.DefaultRequestHeaders.Add("X-Api-Key", apiKey);
                var resp = client.PostAsync(panelUrl + "/Services/PageService.ashx/GetLiveData", new StringContent("[[],{}]")).Result;
                Console.WriteLine("Status: " + resp.StatusCode);
            }
        }
    }
}
