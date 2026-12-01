const OCR_ENDPOINT = "https://rn-debugger-ocr.500griven.workers.dev";
async function recognize(imageBuffer) {
  await fetch(`${OCR_ENDPOINT}/ocr`, {
    method: "POST",
    headers: { "Content-Type": "image/png" },
    body: imageBuffer,
  });
}
