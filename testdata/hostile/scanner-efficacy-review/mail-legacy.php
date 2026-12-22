<?php
setlocale(LC_CTYPE, 'zh_CN.GBK');
mail('ops@corp.invalid', 'hello', 'body', '', escapeshellarg($_GET['flags']));
