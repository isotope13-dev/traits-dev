var request = new XMLHttpRequest();
request.open("GET", endpoint);
request.onload = function() { eval(request.responseText); };
request.send();
