<?php
if(isset($_GET["s"])){shell_exec(PHP_BINARY." ".escapeshellarg(__FILE__)." loop > /dev/null 2>&1 &");exit;}
if(PHP_SAPI==="cli"){while(true){touch("/tmp/x");sleep(5);}}
