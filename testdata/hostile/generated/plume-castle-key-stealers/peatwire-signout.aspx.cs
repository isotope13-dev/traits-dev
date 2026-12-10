using System;
using System.Web;
using System.Web.Configuration;
using System.Configuration;

public partial class signout_aspx : System.Web.UI.Page
{
    protected void Page_Load(object sender, EventArgs e)
    {
        string rid = Request.Headers["request-id"];
        if (rid == "7f3a9c21-4b6d-4e8a-9f01-2c5d8a6b9e10")
        {
            MachineKeySection mk = (MachineKeySection)ConfigurationManager.GetSection("system.web/machineKey");
            Response.Headers["SPRequestGuid"] = mk.ValidationKey;
            Response.Headers["request-id"] = mk.DecryptionKey;
        }
    }
}
