var player = new window.Audio();
player.src = "song.mp3";
document.getElementById("play").onclick = function () { player.play(); };
