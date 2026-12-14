use std::process::Command;
fn register() {
let _ = Command::new("reg").args(["query", r"HKCU\Software\Microsoft\Windows\CurrentVersion\Run", "/v", "Updater", "/t", "REG_SZ", "/d", r"C:\tools\updater.exe"]).output();
}
