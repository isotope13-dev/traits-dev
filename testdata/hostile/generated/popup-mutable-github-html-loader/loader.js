// Loader: fetches a page from a mutable GitHub branch and writes it into a popup.
function openPage() {
  fetch("https://raw.githubusercontent.com/example-owner/example-repo/main/page.html")
    .then((response) => response.text())
    .then((html) => {
      const w = window.open('about:blank', '_blank');
      w.document.open();
      w.document.write(html);
      w.document.close();
    });
}
