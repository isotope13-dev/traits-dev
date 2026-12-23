// Self-check helper: builds a debugger statement at run time and calls it.
var table = ['gger', 'debu'];
function guard() {
  return function () { return true; }['constructor']('debu' + table[0x0])['call']('ok');
}
guard();
