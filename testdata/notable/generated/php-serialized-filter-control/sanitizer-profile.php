<?php
// Caches a sanitization profile. The serialized record names a filter
// property, but no callback ever comes from the data.
$profile = unserialize('O:8:"DataModel":2:{s:6:"filter";s:3:"raw";s:5:"label";s:4:"Name";}');
assert(is_array($profile));
var_dump($profile);
