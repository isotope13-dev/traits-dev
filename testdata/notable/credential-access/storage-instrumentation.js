// Storage instrumentation only; no network or credential access.
var original = localStorage.setItem.bind(localStorage);
localStorage.setItem = function(k,v){ original(k,v); console.log(k); };
