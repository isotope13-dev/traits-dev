fn run(program: &str, args: &[&str]) {}
const RESOLV: &str = "/etc/resolv.conf";
fn route() { run("ip", &["route", "replace", "default", "dev", "tun0"]); }
fn firewall() { run("nft", &["-f", "-"]); }
fn ruleset() -> String { "table inet demo { chain output { policy accept; } }".into() }
fn dns(i: &str, gw: &str) { run("resolvectl", &["dns", i, gw]); }
