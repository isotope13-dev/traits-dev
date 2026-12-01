var pool = "https://a.example/s;https://b.example/s;https://c.example/s";
var hosts = pool.split(";");
var xhr = new XMLHttpRequest();
xhr.open("GET", hosts[0]);
xhr.onload = function () {
  var body = JSON.parse(xhr.responseText);
  localStorage.setItem("scode", body.code);
};
xhr.send();
