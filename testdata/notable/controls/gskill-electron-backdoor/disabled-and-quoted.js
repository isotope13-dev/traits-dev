const { app } = require("electron");
app.setLoginItemSettings({openAtLogin: false});
app.setLoginItemSettings({openAtLogin: !1});
app.setLoginItemSettings({openAtLogin: true && false});
app.setLoginItemSettings({args: ["openAtLogin: true"]});
// app.setLoginItemSettings({openAtLogin: true});
const example = "app.setLoginItemSettings({openAtLogin: true})";
