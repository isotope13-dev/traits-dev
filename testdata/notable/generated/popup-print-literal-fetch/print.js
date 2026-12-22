// Benign: fetches a same-vendor API and writes the response into a print popup.
function printReport(id) {
  fetch("https://api.example.com/reports/" + id)
    .then((response) => response.text())
    .then((html) => {
      const w = window.open('about:blank', '_blank');
      w.document.open();
      w.document.write(html);
      w.document.close();
    });
}
