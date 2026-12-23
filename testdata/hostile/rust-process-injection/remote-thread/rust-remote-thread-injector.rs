// Minimal Windows x64 DLL injector written against windows-sys paths.
use std::ffi::c_void;
use windows_sys::Win32::Foundation::CloseHandle;
use windows_sys::Win32::System::Diagnostics::Debug::WriteProcessMemory;
use windows_sys::Win32::System::Memory::{MEM_COMMIT, MEM_RESERVE, PAGE_READWRITE, VirtualAllocEx};
use windows_sys::Win32::System::Threading::{CreateRemoteThread, OpenProcess, PROCESS_ALL_ACCESS};

pub fn inject_dll(pid: u32, dll_path: &[u8], load_entry: *const c_void) -> bool {
    unsafe {
        let process = OpenProcess(PROCESS_ALL_ACCESS, 0, pid);
        if process.is_null() {
            return false;
        }
        let remote = VirtualAllocEx(
            process,
            std::ptr::null(),
            dll_path.len(),
            MEM_COMMIT | MEM_RESERVE,
            PAGE_READWRITE,
        );
        let mut written = 0usize;
        WriteProcessMemory(process, remote, dll_path.as_ptr().cast(), dll_path.len(), &mut written);
        let thread = CreateRemoteThread(
            process,
            std::ptr::null(),
            0,
            std::mem::transmute(load_entry),
            remote,
            0,
            std::ptr::null_mut(),
        );
        CloseHandle(thread);
        CloseHandle(process);
        true
    }
}
