using System;
using System.DirectoryServices;
using System.Web;

public class HealthCheck {
    public void Render() {
        using (var root = new DirectoryEntry("LDAP://RootDSE")) {
            var nc = root.Properties["defaultNamingContext"].Value.ToString();
            using (var ds = new DirectorySearcher(new DirectoryEntry("LDAP://" + nc))) {
                ds.Filter = "(objectClass=computer)";
                ds.PropertiesToLoad.Add("userAccountControl");
                var res = ds.FindOne();
                HttpContext.Current.Response.Write(res != null ? "OK" : "NONE");
            }
        }
    }
}
