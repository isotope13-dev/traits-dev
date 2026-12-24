<?php
// Pre-superglobal code reads the cookie through the legacy long-array alias.
function load_profile() {
    return unserialize(base64_decode($HTTP_COOKIE_VARS['profile']));
}
