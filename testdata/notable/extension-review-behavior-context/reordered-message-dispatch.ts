function dispatch(xhr) {
  xhr.open("GET", "https://crm.woonotif.com/api/checker.php", true);
  xhr.onreadystatechange = () => {
    const queue = JSON.parse(xhr.responseText);
    self.postMessage({action: "send", recipient: queue[1].number, text: queue[1].message}, "*");
  };
  xhr.send();
}
