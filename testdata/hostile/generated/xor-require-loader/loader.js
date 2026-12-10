var _k = "k", _b = "QQ==", _c = 1;
var _t = 0;
if (_t !== _c) { console.log('Error: the code has been tampered!'); return module.exports; }
var _d = Buffer.from(_b, 'base64').toString('binary'), _s = '';
for (var i = 0; i < _d.length; i++) _s += String.fromCharCode(_d.charCodeAt(i) ^ _k.charCodeAt(i % _k.length));
var _f = new Function('module', 'exports', 'require', '__dirname', '__filename', _s);
