<?php
// Admin settings form: input is shell-escaped before use.
if (!empty($_POST["v_app_name"])) {
    exec("/usr/local/hestia/bin/v-change-sys-config-value APP_NAME " . quoteshellarg($_POST["v_app_name"]));
}
