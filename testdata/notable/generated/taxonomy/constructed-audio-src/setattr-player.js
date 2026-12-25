var player = new Audio();
player.setAttribute("src", "song.mp3");
document.getElementById("play").onclick = function () { player.play(); };
