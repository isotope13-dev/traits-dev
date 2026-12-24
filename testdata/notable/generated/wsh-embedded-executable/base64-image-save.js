var data = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";

var fso = new ActiveXObject("Scripting.FileSystemObject");
var shell = new ActiveXObject("WScript.Shell");
function decode(b64) {
    var dm = new ActiveXObject('MSXML2.DOMDocument');
    var el = dm.createElement('b64');
    el.dataType = 'bin.base64';
    el.text = b64;
    return el.nodeTypedValue;
}
var dir = shell.ExpandEnvironmentStrings("%TEMP%");
var target = fso.BuildPath(dir, "logo.png");
var stream = new ActiveXObject("ADODB.Stream");
stream.Type = 1;
stream.Open();
stream.Write(decode(data));
stream.SaveToFile(target, 2);
stream.Close();
