use windows_sys::Win32::System::Threading::*;
// CREATE_SUSPENDED is mentioned only in documentation.
fn observations() { unsafe { CreateProcessW(0, 0, 0, 0, 0, 0, 0, 0, 0, 0); WriteProcessMemory(0, 0, 0, 0, 0); ResumeThread(0); } }
