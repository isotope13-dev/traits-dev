using System.Web;
using System.Net.Sockets;
public class Relay {
 public void Handle(HttpContext ctx) {
  using (var connection = new TcpClient(ctx.Request.Headers["Destination"], 443)) {
   ctx.Request.InputStream.CopyTo(connection.GetStream ( ));
   connection.GetStream ( ).CopyTo(ctx.Response.OutputStream);
  }
 }
}
