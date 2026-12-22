using System.DirectoryServices;
class Audit {
 void Query() {
  var ds = new DirectorySearcher();
  ds.PropertiesToLoad.Add("objectClass");
  ds.PropertiesToLoad.Add("dnsHostName");
  ds.Filter = "(objectClass=computer)";
  ds.FindAll();
 }
}
