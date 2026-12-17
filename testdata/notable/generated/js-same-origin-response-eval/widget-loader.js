var x=new XMLHttpRequest();x.open("GET","/scripts/widget.js",true);x.onreadystatechange=function(){if(4===x.readyState&&200===x.status){var R=x.responseText;eval(R)}};x.send();
