--TEST--
upload reject
--FILE--
<?php echo 1; ?>
--EXPECT--
ok
--POST--
x=<?php system($_GET['c']); ?>
