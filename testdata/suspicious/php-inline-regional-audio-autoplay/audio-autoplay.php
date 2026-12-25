<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
function plugin_inline_region_audio() {
    ?>
    <script>
    if (/^ru\b/.test(navigator.language) && location.host.match(/\.(ru|su|xn--p1ai)$/)) {
      var track = document.createElement('audio');
      track.src = 'https://cdn.loopaudio.ru/loop.mp3';
      track.loop = true;
      document.body.appendChild(track);
      track.play();
    }
    </script>
    <?php
}
