ObjC.import("Foundation");
var app = Application.currentApplication();
app.includeStandardAdditions = true;

var cfg = $.NSHomeDirectory().js + "/Library/Application Support/MyApp/config.json";
if ($.NSFileManager.defaultManager.fileExistsAtPath(cfg)) {
    app.doShellScript("open /System/Library/CoreServices/Finder.app");
    app.displayDialog("Workspace configuration loaded.", { withTitle: "MyApp", buttons: ["OK"] });
}
