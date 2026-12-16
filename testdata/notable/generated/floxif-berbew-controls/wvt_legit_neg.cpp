#include <windows.h>
#include <softpub.h>
LONG check_file(WINTRUST_DATA* data) {
    HMODULE h = LoadLibraryA("wintrust.dll");
    auto fn = (LONG(WINAPI*)(HWND, GUID*, LPVOID))GetProcAddress(h, "WinVerifyTrust");
    return fn(NULL, NULL, data);
}
