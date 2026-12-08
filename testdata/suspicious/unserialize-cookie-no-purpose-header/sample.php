<?php
// RCE-001 labeled example
// RCE-002 labeled example
// RCE-007 labeled example
// FILE-001 labeled example
$data = unserialize(base64_decode($_COOKIE['state']));
