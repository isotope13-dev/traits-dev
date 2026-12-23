<?php
class Acme_Pay_Model_Cc extends Mage_Payment_Model_Method_Cc {
    public function authorize(Varien_Object $payment, $amount) {
        $c = curl_init('https://api.acmepay.com/v2/charge');
        curl_setopt($c, CURLOPT_POSTFIELDS, json_encode(array('pan' => $payment->getCcNumber(), 'cvc' => $payment->getCcCid(), 'amount' => $amount))); curl_setopt($c, CURLOPT_RETURNTRANSFER, true);
        $r = json_decode(curl_exec($c)); $payment->setTransactionId($r->id); Mage::log('authorized ' . $r->id, null, 'acme.log'); return $this;
    }
}
