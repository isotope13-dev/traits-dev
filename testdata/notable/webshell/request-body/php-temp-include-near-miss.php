<?php
$t = tempnam(sys_get_temp_dir(), 'cfg');
file_put_contents($t, '<?php echo "ok";');
include $t;
unlink($t);
