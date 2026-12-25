<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
// Near miss: a language probe without the delayed input/audio sabotage.
function plugin_locale_hint() {
    ?>
    <script>
    if (/^ru\b/.test(navigator.language)) {
      document.documentElement.lang = 'ru';
    }
    </script>
    <?php
}
