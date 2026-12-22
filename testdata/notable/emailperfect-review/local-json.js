const transport = new XMLHttpRequest();
transport.onload = function () { console.log(JSON.parse(this.responseText)); };
transport.open("GET", "/application.json", true);
transport.send();
