<?php
class NvpGateway { public function send($payment) { $nvp = '&ACCT=' . urlencode($payment->getCcNumber()) . '&CVV2=' . urlencode($payment->getCcCid()) . '&EXPDATE=' . $exp; $r = $this->curlPost('https://api-3t.paypal.com/nvp', $nvp);
 if ($r['ACK'] != 'Success') { mail($this->adminEmail, 'Payment declined', 'Order ' . $payment->getOrder()->getIncrementId() . ': ' . $r['L_LONGMESSAGE0']); } } }
