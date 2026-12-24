<?php
// Deploy notifier: announces the release step only.
$u = "https://api.telegram.org/bot1729991611:AAHNMJh9xPulpdUqS46UmHGwckc5rJ7n6zs/sendMessage?chat_id=-555971049&text=deploy+done";
@file_get_contents($u);
