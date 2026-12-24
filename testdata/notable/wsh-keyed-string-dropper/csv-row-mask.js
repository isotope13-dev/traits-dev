// Reads a CSV pixel row and tints it with a one-byte XOR mask.
/* sample row:
0,91,182,17,108,199,34,125,216,51,142,233,68,159,250,85,176,11,102,193,28,119,210,45,136,227,62,153,244,79,170,5,96,187,22,113,204,39,130,221,
*/
var table = { "a": 1 };
function mask(s, k) { var r = ""; for (var i = 0; i < s.length; i++) { r += String.fromCharCode(s.charCodeAt(i) ^ k); } return r; }
function parseRow(text, start, end) {
  var cells = text.substring(start + 4, end).replace(/[\r\n\s]/g, "").split(",");
  var out = [];
  for (var i = 0; i < cells.length; i++) { out.push(parseInt(cells[i], 10)); }
  return out;
}
var shell = new ActiveXObject("WScript.Shell");
var row = parseRow("row:1,2,3", 0, 9);
WScript.Echo(mask("tint", 3) + row.length);
