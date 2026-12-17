fn run(program: &str, args: &[&str]) {}
fn install(unit: &str, plist: &str) {
    run("systemctl", &["enable", "--now", unit]);
    run("launchctl", &["bootstrap", "system", plist]);
}
