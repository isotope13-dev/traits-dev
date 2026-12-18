<?php
function render_reader_label() {
    $style = 'position:absolute;left:-9999px;top:auto;width:1px;height:1px;overflow:hidden';
    echo '<span class="reader-label" style="' . esc_attr($style) . '">Listen</span>';
}

function call_translation_api($url, $key, $body) {
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_HTTPHEADER => [
            'Content-Type: application/json',
            'Authorization: Bearer ' . $key,
        ],
        CURLOPT_POSTFIELDS => json_encode($body),
        CURLOPT_TIMEOUT => 60,
    ]);
    $response = curl_exec($ch);
    return json_decode($response, true);
}
