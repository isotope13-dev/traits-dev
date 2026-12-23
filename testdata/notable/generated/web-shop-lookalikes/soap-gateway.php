<?php
$sent = $_POST['payment']; $gw = new SoapClient('https://ics2ws.ic3.com/commerce/1.x/transactionProcessor/CyberSourceTransaction_1.26.wsdl');
$req->card = (object)['accountNumber' => $sent['cc_number'], 'cvNumber' => $sent['cc_cid'], 'expirationMonth' => $sent['cc_exp_month']]; $gw->runTransaction($req);
mail(Mage::getStoreConfig('sales/email'), 'Payment failed', 'Order ' . $orderId . ' failed with ' . $e->getMessage());
