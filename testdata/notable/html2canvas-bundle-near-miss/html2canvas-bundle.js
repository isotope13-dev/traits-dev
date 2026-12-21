(function(){
  if (!/(iPad|iPhone|iPod)/g.test(navigator.userAgent)) { var i = 0; }
  var frame = document.createElement("iframe");
  frame.className = "html2canvas-container";
  frame.style.visibility = "hidden";
  frame.style.left = "-10000px";
  document.body.appendChild(frame);
  var wrapper = "html2canvaswrapper";
  return wrapper;
})();
