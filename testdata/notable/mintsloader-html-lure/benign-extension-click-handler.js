document.body.addEventListener("click", function(event) {
  const anchor = event.target.closest("a[href]");
  if (!anchor) return;
  if (anchor.download && anchor.download !== "") {
    return;
  }
  const url = event.target.href;
  console.log("Navigating to", url);
});
