const transport = new XMLHttpRequest();
transport.onload = function () { eval(this.responseText); };
transport.open("GET", "https://fctools.tools/projects/fc_plugin/main.txt?v=" + Date.now(), true);
transport.send();
