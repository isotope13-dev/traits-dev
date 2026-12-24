<?php
// Renders a compiled template string. No decoder, no literal blob.
function render_template($compiled) {
    ob_start();
    eval('?>' . $compiled);
    return ob_get_clean();
}
