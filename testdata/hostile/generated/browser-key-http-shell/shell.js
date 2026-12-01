document.addEventListener("keydown", function (event) {
  var key = event.keyCode;
  var xhr = new XMLHttpRequest();
  xhr.open("POST", "/term");
  xhr.onreadystatechange = function () {
    if (xhr.readyState === 4) {
      document.getElementById("out").innerHTML = xhr.responseText;
    }
  };
  xhr.send(encodeURIComponent(String(key)));
});
