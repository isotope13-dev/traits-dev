<?php
class License {
    const SECURE_KEY = '1c9d3e7f5a2b4c6d8e0f1a2b3c4d5e6f';
    const SIGN_KEY = '9f8e7d6c5b4a39281706f5e4d3c2b1a0';
    protected function adminUploadLicense() {
        if (md5($_POST['sign'].self::SIGN_KEY) !== $_POST['check']) { return; }
        move_uploaded_file($_FILES['license']['tmp_name'], BP.'/var/license.php');
    }
    protected function adminLoadLicense($licenseFile) {
        $data = include_once($licenseFile);
        return $data;
    }
}
