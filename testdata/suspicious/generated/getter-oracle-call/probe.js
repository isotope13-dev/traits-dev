const element = document.createElement("div");
let seen = false;
element.__defineGetter__("id", () => { seen = true; return ""; });
console.log(element);
