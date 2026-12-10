
function normalizeIbanField(ibanInput) {
  ibanInput.value = ibanInput.value.toUpperCase().replace(/\s+/g, "");
}
function attachExportHandler(btn) {
  btn.addEventListener("click", (ev) => {
    ev.stopImmediatePropagation();
    downloadStatementCsv();
  });
}
