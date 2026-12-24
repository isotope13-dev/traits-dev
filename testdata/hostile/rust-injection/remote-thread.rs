use windows_sys::Win32::System::Threading::*;
fn observations() { unsafe { OpenProcess(0, 0, 0); VirtualAllocEx(0, 0, 0, 0, 0); WriteProcessMemory(0, 0, 0, 0, 0); CreateRemoteThread(0, 0, 0, 0, 0, 0, 0); } }
