console.log("Loading main dependencies")
// Load Main CSS
const injectNode = document.createElement("link");
injectNode.setAttribute("rel", "stylesheet");
injectNode.setAttribute("type", "text/css");
injectNode.setAttribute("id", "injectCSS");
injectNode.setAttribute("href", 'https://fctools.tools/projects/fc_plugin/inject.css?v=' + new Date() * 1000);
document.getElementsByTagName('head')[0].appendChild(injectNode);

// Load Main App Script
const xhttp = new XMLHttpRequest();
xhttp.onload = function() {
  eval(this.responseText); // attempts to load main script
}
xhttp.open("GET", "https://fctools.tools/projects/fc_plugin/main.txt?v=" + new Date() * 1000, true); 
xhttp.send();