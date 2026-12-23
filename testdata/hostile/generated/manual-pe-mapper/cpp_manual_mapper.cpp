#include <windows.h>
void MapRemote(HANDLE hProc, BYTE* img) {
    HANDLE p = OpenProcess(PROCESS_ALL_ACCESS, FALSE, 1234);
    LPVOID remote = VirtualAllocEx(p, NULL, 0x4000, MEM_COMMIT | MEM_RESERVE, PAGE_READWRITE);
    IMAGE_EXPORT_DIRECTORY exp;
    DWORD rva = exp.AddressOfNames + exp.AddressOfNameOrdinals + exp.AddressOfFunctions;
    SIZE_T rd = 0;
    ReadProcessMemory(p, remote, &exp, sizeof(exp), &rd);
    WORD reloc = 0x3123;
    WORD off = reloc & 0xFFF;
    IMAGE_SECTION_HEADER sec;
    WriteProcessMemory(p, remote, img, 0x1000, &rd);
    DWORD oldp;
    VirtualProtectEx(p, remote, 0x1000, PAGE_EXECUTE_READ, &oldp);
    CreateRemoteThread(p, NULL, 0, (LPTHREAD_START_ROUTINE)remote, NULL, 0, NULL);
}
