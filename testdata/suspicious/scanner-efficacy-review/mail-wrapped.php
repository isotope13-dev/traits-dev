<?php
mail('ops@corp.invalid', sprintf('%s,%s', 'one', 'two'), 'body', '', escapeshellarg($_REQUEST['flags']));
