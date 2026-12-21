const profile = {adBlockingDetected: false};
const request = new XMLHttpRequest();
request.onreadystatechange = function () {
  if (this.readyState === 4) {
    const t = this.responseText;
    window.location.replace(t);
  }
};
request.open("POST", "https://router.parklogic.com/painel/files/route.php", true);
request.send(JSON.stringify(profile));
