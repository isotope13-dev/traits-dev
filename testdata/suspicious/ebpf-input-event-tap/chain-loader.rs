// Synthetic regression fixture: a loader attaches an eBPF program to the
// kernel input_event path and names the keymap it records keycodes into.
const ATTACH_CHAIN: [&str; 2] = ["fentry:input_event", "kprobe:input_event"];

fn attach_keymap_tap(keymap_fd: i32) {
    for target in ATTACH_CHAIN.iter() {
        if attach_program(target, keymap_fd).is_ok() {
            return;
        }
    }
}

fn attach_program(_target: &str, _keymap_fd: i32) -> Result<(), ()> {
    Err(())
}
