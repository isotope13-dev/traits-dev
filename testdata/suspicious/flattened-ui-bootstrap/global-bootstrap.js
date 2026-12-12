const global = Function("return (function() {}.constructor(\"return this\")( )" + ");")();
const order = "2|0|1".split("|"); let index = 0;
while (true) { switch (order[index++]) { case "0": fetch("/api/items").then(r => r.json()).then(items => global.items = items); continue; case "1": break; case "2": global.console.log("ready"); continue; } break; }
