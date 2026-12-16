var el = new Image();
Object.defineProperty(el, "id", {get: function(){ window.devtoolsOpen = true; setTimeout(function(){ debugger; }, 100); return "x"; }});
console.log(el);
