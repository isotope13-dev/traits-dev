fn run(program: &str, args: &[&str]) {}
fn inspect() {
    run("ip", &["route", "show"]);
    run("resolvectl", &["status"]);
    let _ = "nftables documentation";
}
