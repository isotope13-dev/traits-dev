<?php
// The legacy alias is read, but the deserializer only sees a local, trusted blob.
function load_profile_cache() {
    $cookie = $HTTP_COOKIE_VARS['profile'];
    $blob = file_get_contents('/var/cache/profiles/default.ser');
    return unserialize($blob) ?: $cookie;
}
