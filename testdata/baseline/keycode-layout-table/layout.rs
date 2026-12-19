// Synthetic regression fixture (near miss): a keyboard layout table maps
// evdev keycodes to labels for an on-screen keyboard. It attaches to nothing
// in the kernel, so the eBPF input_event composite must not fire.
pub const KEYMAP_LABELS: [(u32, &str); 3] = [(30, "A"), (48, "B"), (46, "C")];

pub fn label_for_keycode(code: u32) -> Option<&'static str> {
    KEYMAP_LABELS.iter().find(|(k, _)| *k == code).map(|(_, v)| *v)
}
