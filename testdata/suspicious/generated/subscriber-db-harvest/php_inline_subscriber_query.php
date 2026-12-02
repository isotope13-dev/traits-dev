<?php
$key = decode_secret(getenv('APP_KEY'));
$db = db_connect();
$rows = mysqli_query($db, "SELECT phone, email, subscriber FROM subscribers");
foreach ($rows as $row) { echo $row['email'] . "\n"; }
