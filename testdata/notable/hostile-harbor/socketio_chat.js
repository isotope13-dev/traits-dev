(function () {
  var socket = io("https://chat.example.org", { path: "/socket.io/" });
  socket.on("connect", function () {
    socket.emit("chat:join", { room: "general" });
  });
  var cfg = JSON.parse(atob("eyJ0aGVtZSI6ImxpZ2h0In0="));
  fetch("/api/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ room: cfg.theme })
  }).then(function (r) { return r.text(); }).then(function (html) {
    document.getElementById("feed").innerHTML = html;
  });
})();
