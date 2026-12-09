var u = "https://cdn.vendor.example-cdn.com/core/1.0/core.mjs";
var l = new Function("return import(\x27" + u + "\x27)");
