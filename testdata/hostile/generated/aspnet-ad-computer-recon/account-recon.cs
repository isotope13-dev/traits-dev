using System;
using System.DirectoryServices;
using System.Web;

public class A {
    public A() {
        var req = HttpContext.Current.Request.Headers["X-Token"];
        using (var root = new DirectoryEntry("LDAP://RootDSE")) {
            var nc = root.Properties["defaultNamingContext"].Value.ToString();
            using (var ds = new DirectorySearcher(new DirectoryEntry("LDAP://" + nc))) {
                ds.Filter = "(objectCategory=person)";
                var res = ds.FindAll();
                HttpContext.Current.Response.Write(req + ":" + res.Count);
            }
        }
    }
}
