// Print helper: loads a same-origin template and prints it in a blank window.
function printReport(id) {
  fetch('/templates/report.html', { cache: 'no-store' })
    .then(function (r) { return r.text(); })
    .then(function (html) {
      var w = window.open('about:blank', '_blank');
      w.document.open();
      w.document.write(html);
      w.document.close();
    });
}
