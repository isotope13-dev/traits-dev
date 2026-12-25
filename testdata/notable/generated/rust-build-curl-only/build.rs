use std::process::Command;

fn main() {
    // Records the toolchain's curl version for a build report; fetches nothing.
    let out = Command::new("curl").arg("--version").output().unwrap();
    println!("cargo:rustc-env=CURL_VERSION_LINE={}", String::from_utf8_lossy(&out.stdout).lines().next().unwrap_or(""));
}
