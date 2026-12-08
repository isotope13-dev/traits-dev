<?php
add_filter('xmlrpc_methods', 'my_hook');
function my_hook($r){ return $r; }
function send($u,$args){ $b = json_encode($args); wp_remote_post($u, ['body'=>$b]); }
