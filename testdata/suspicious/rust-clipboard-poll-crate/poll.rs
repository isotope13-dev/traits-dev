use arboard::Clipboard;
use std::thread;
use std::time::Duration;

// Watches the clipboard through the arboard crate and reports each new copy.
fn main() {
    let mut clipboard = Clipboard::new().expect("clipboard");
    let mut last = String::new();
    loop {
        if let Ok(text) = clipboard.get_text() {
            if text != last {
                last = text;
                println!("copied: {}", last.len());
            }
        }
        thread::sleep(Duration::from_millis(750));
    }
}
