# Upload hardening notes

## Why extension checks fail

Renaming a PHP file to .jpg defeats extension checks alone.

## Polyglot files

A JPEG with PHP appended still parses as an image. The payload quoted here:

```php
<?php system($_GET['c']); ?>
```

## Rejecting polyglots

Re-encode uploads so trailing bytes are dropped.

## Summary

Check magic bytes and re-encode.
