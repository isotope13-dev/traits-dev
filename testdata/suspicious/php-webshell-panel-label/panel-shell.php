<?php
echo "<h1>Webshell Manager Panel</h1>";
echo "<p>this host runs a backdoor</p>";
$raw = $_GET['cmd'];
echo "<form>" . $raw . "</form>";
