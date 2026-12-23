// Read-only process inspection: opens a process and reads its memory, never writes or starts threads.
use windows_sys::Win32::Foundation::CloseHandle;
use windows_sys::Win32::System::Diagnostics::Debug::ReadProcessMemory;
use windows_sys::Win32::System::Threading::{OpenProcess, PROCESS_VM_READ, PROCESS_QUERY_INFORMATION};

pub fn read_header(pid: u32, addr: *const std::ffi::c_void, out: &mut [u8]) -> bool {
    unsafe {
        let process = OpenProcess(PROCESS_VM_READ | PROCESS_QUERY_INFORMATION, 0, pid);
        if process.is_null() {
            return false;
        }
        let mut read = 0usize;
        let ok = ReadProcessMemory(process, addr, out.as_mut_ptr().cast(), out.len(), &mut read);
        CloseHandle(process);
        ok != 0
    }
}
