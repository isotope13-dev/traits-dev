<?php
// Minimized unguarded case: attacker-controlled POST data is unserialized
// with no signature gate and no allowed_classes restriction. Expect
// unserialize-post at suspicious.
if ( isset( $_POST['pings'] ) ) {
    foreach ( unserialize( $_POST['pings'] ) as $ping ) {
        // ... handle ping ...
    }
}
