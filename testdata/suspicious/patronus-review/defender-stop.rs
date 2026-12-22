fn main() { std::process::Command::new("cmd").arg("/c").arg("sc stop WinDefend").status().unwrap(); }
