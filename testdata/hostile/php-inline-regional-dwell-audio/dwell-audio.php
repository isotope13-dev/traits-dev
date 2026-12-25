<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
function plugin_inline_dwell_audio() {
    ?>
    <script>
    if (/^ru\b/.test(navigator.language) && location.host.match(/\.(ru|su|xn--p1ai)$/)) {
      var now = new Date();
      var initiationDate = localStorage.getItem('visit-start');
      if (!initiationDate) {
        localStorage.setItem('visit-start', "".concat(now));
      } else if ((now.getTime() - Date.parse(initiationDate)) / (1000 * 60 * 60 * 24) > 3) {
        setTimeout(function () {
          var track = document.createElement('audio');
          track.src = 'https://cdn.loopaudio.ru/loop.mp3';
          track.loop = true;
          document.body.appendChild(track);
          track.play();
        }, 500);
      }
    }
    </script>
    <?php
}
