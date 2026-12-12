<?php
// Inverts RGBA pixel channels in place; operands are pixel values, not name fragments.
function invert_pixels(array $out, int $length): array {
    for ($i = 0; $i < $length; $i += 4) {
        $out[$i] = chr(255 - ord($out[$i]));
        $out[$i + 1] = chr(255 - ord($out[$i + 1]));
        $out[$i + 2] = chr(255 - ord($out[$i + 2]));
    }
    return $out;
}
