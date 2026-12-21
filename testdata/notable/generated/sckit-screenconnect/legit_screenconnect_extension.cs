using System;
using ScreenConnect;

namespace DiagnosticMonitor
{
    public class SessionWatcher
    {
        public void OnStatus(EndPointStatusMessage status)
        {
            if (status == null || status.Connections == null) return;
            int hostCount = 0;
            foreach (var c in status.Connections)
            {
                if (c.ProcessType == ProcessType.Host)
                {
                    hostCount++;
                }
            }
            Console.WriteLine("Active host connections: " + hostCount);
        }
    }
}
