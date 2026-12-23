<?php
class Tpl { function render($file, $vars) { extract($vars); $code = file_get_contents($file); $code = preg_replace('/\{\{\s*(.+?)\s*\}\}/', '<?= htmlspecialchars($1) ?>', $code); ob_start(); eval('?>' . $code); return ob_get_clean(); } }
