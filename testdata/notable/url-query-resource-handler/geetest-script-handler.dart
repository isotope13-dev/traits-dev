// Captcha loader builds a script tag for its verification widget.
String captchaScript(String challengeId, String callbackId) {
  return '<script src="https://verify.example.test/gettype.php?gt=$challengeId&callback=cb_$callbackId" onerror="showError()"></script>';
}
