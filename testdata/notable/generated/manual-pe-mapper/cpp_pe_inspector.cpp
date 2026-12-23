#include <windows.h>
// Benign PE export table viewer / debugger helper (no VirtualProtectEx / no CreateRemoteThread / no WriteProcessMemory)
void InspectRemoteExports(DWORD pid, LPVOID modBase) {
    HANDLE p = OpenProcess(PROCESS_VM_READ | PROCESS_QUERY_INFORMATION, FALSE, pid);
    IMAGE_EXPORT_DIRECTORY exp;
    SIZE_T rd = 0;
    ReadProcessMemory(p, modBase, &exp, sizeof(exp), &rd);
    DWORD names = exp.AddressOfNames;
    DWORD ords = exp.AddressOfNameOrdinals;
    DWORD funcs = exp.AddressOfFunctions;
    IMAGE_SECTION_HEADER sec;
    DWORD pageOff = names & 0xFFF;
    CloseHandle(p);
}
