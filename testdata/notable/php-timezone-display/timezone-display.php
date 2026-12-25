<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
function plugin_show_timezone() {
    ?>
    <script>
    var zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    document.getElementById('tz').textContent = zone;
    </script>
    <?php
}
