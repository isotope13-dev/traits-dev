using Microsoft.Exchange.Data.Transport;
using Microsoft.Exchange.Data.Transport.Routing;

public class DeliveryAuditFactory : RoutingAgentFactory
{
    public override RoutingAgent CreateAgent(SmtpServer server) => new DeliveryAuditAgent();
}

public class DeliveryAuditAgent : RoutingAgent
{
    public DeliveryAuditAgent()
    {
        OnSubmittedMessage += (sender, e) =>
        {
            System.Console.WriteLine(e.MailItem.Message.Subject);
        };
    }
}
