var chunks = [];
function growBuffer(text, heapBlockSize) {
  var slide = unescape(text);
  while (slide.length < heapBlockSize) { slide += slide; }
  chunks[0] = slide + text;
}
