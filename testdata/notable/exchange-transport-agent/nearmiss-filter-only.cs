using Microsoft.Exchange.Data.Transport;
using Microsoft.Exchange.Data.Transport.Routing;

public class SubjectAuditFactory : RoutingAgentFactory
{
    public override RoutingAgent CreateAgent(SmtpServer server) => new SubjectAuditAgent();
}

public class SubjectAuditAgent : RoutingAgent
{
    public SubjectAuditAgent()
    {
        OnSubmittedMessage += (sender, e) =>
        {
            string s = e.MailItem.Message.Subject;
            if (s.StartsWith("invoice"))
            {
                System.Console.WriteLine("matched");
            }
        };
    }
}
