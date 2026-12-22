const probe = document.createElement("div");
let tripped = false;
probe.__defineGetter__("id", function () { tripped = true; });
setInterval(function () {
  tripped = false;
  console.log(probe);
  if (tripped) {
    console.clear();
  }
}, 500);
