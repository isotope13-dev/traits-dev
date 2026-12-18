const deps = "https://cdn.docs-helper.net/pdf";
async function loadPdf(data) {
  const pdfjs = await import("./pdfjs.js");
  pdfjs.GlobalWorkerOptions.workerSrc = deps + "/pdf.worker.min.mjs";
  return pdfjs.getDocument({ data }).promise;
}
