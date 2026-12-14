// Ordinary popup placement: small coordinates stay on desktop.
var w = window.open("about:blank", "docs", "width=800,height=600,screenX=100,screenY=100");
w.moveTo(100, 100);
w.focus();
