<?php
// Synthetic near miss: an ad-blocker marker probe and a POST whose reply is
// displayed as text. No automation probe, and no top-window navigation.
?><!doctype html><html><body><div id="notice"></div><script>
(function () {
  var blocked = document.body.getAttribute("abp") !== null;
  var xhr = new XMLHttpRequest();
  xhr.onreadystatechange = function () {
    if (this.readyState === 4) {
      document.getElementById("notice").textContent = this.responseText;
    }
  };
  xhr.open("POST", "https://metrics.example.test/notice.php", true);
  xhr.send(JSON.stringify({ blocked: blocked }));
})();
</script></body></html>
