function build(shellcode, animation) {
  var markup = "<t:ANIMATECOLORFUL id='animation'/>";
  var buf = '';
  buf += shellcode;
  animation.values = buf;
}
