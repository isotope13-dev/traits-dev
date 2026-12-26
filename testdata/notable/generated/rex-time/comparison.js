function compare(shellcode, animation) {
  var markup = "<t:ANIMATECOLOR id='animation'/>";
  var buf = '';
  buf += shellcode;
  return animation.values === buf;
}
