async function loadPdf(data) {
  const pdfjs = await import("./pdfjs.js");
  pdfjs.GlobalWorkerOptions.workerSrc = "./pdf.worker.min.mjs";
  return pdfjs.getDocument({ data }).promise;
}
