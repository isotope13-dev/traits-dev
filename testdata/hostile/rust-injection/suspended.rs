use windows_sys::Win32::System::Threading::*;
fn observations() { unsafe { CreateProcessW(0, 0, 0, 0, 0, CREATE_SUSPENDED, 0, 0, 0, 0); WriteProcessMemory(0, 0, 0, 0, 0); ResumeThread(0); } }
