if (navigator.language.startsWith("ru") && location.host.endsWith(".ru")) {
  var a = new Audio();
  a.src = "https://cdn.example.test/loop.mp3";
  a.loop = true;
  a.play();
}
