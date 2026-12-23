// Starts a child suspended, writes code into it, then resumes its main thread.
use windows_sys::Win32::Foundation::CloseHandle;
use windows_sys::Win32::System::Diagnostics::Debug::WriteProcessMemory;
use windows_sys::Win32::System::Threading::{
    CreateProcessA, ResumeThread, PROCESS_INFORMATION, STARTUPINFOA,
};

const CREATE_SUSPENDED: u32 = 0x0000_0004;

pub fn run_patched(image: &str, code: &[u8], entry: *mut std::ffi::c_void) -> bool {
    unsafe {
        let mut si: STARTUPINFOA = std::mem::zeroed();
        si.cb = std::mem::size_of::<STARTUPINFOA>() as u32;
        let mut pi: PROCESS_INFORMATION = std::mem::zeroed();
        let mut image_c = image.as_bytes().to_vec();
        image_c.push(0);
        if CreateProcessA(
            std::ptr::null(),
            image_c.as_mut_ptr(),
            std::ptr::null(),
            std::ptr::null(),
            0,
            CREATE_SUSPENDED,
            std::ptr::null(),
            std::ptr::null(),
            &si,
            &mut pi,
        ) == 0
        {
            return false;
        }
        let mut written = 0usize;
        WriteProcessMemory(pi.hProcess, entry, code.as_ptr().cast(), code.len(), &mut written);
        ResumeThread(pi.hThread);
        CloseHandle(pi.hThread);
        CloseHandle(pi.hProcess);
        true
    }
}
