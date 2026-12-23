function dispatch(xhr, recipients) {
  xhr.open("GET", "https://crm.woonotif.com/api/checker.php", true);
  xhr.onreadystatechange = () => {
    const rows = JSON.parse(xhr.responseText);
    window.postMessage({text: rows[0].message, recipient: recipients[0].number}, "*");
  };
  xhr.send();
}
