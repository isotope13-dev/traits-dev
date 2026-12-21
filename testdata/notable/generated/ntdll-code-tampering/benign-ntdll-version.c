#include <windows.h>

typedef LONG (WINAPI *RtlGetVersionPtr)(PRTL_OSVERSIONINFOW);

int query_os_version(DWORD *major, DWORD *minor) {
    HMODULE ntdll = GetModuleHandleA("ntdll.dll");
    if (!ntdll) return 1;
    RtlGetVersionPtr fn = (RtlGetVersionPtr)GetProcAddress(ntdll, "RtlGetVersion");
    if (!fn) return 1;
    RTL_OSVERSIONINFOW info = { 0 };
    info.dwOSVersionInfoSize = sizeof(info);
    if (fn(&info) != 0) return 1;
    *major = info.dwMajorVersion;
    *minor = info.dwMinorVersion;
    return 0;
}
