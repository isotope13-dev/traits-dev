use std::env;

fn main() {
    if let Ok(out_dir) = env::var("OUT_DIR") {
        println!("cargo:warning=building into {}", out_dir);
    }
}
