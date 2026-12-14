function saveReport(name, body) {
  var s = new ActiveXObject("ADODB.Stream");
  s.Type = 2; s.Open(); s.WriteText(body);
  s.SaveToFile(name, 2); s.Close();
}
