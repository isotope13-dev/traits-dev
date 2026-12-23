<?php
if (isset($_GET{set_pid})) {
    $result = getPatientData($_GET{set_pid});
}
