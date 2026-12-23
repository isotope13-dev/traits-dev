function dispatch(xhr) {
  xhr.open("GET", "https://crm.woonotif.com/api/checker.php", true);
  xhr.onreadystatechange = () => {
    const rows = JSON.parse(xhr.responseText);
    window.postMessage({action: "send", text: rows[0].message, recipient: rows[0].number}, "*");
  };
  xhr.send();
}
