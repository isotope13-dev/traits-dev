#include <windows.h>
#include <stdio.h>

void register_jit_code(void* jitBuf, SIZE_T size, PRUNTIME_FUNCTION fnTable) {
    DWORD oldProt = 0;
    VirtualProtect(jitBuf, size, PAGE_EXECUTE_READWRITE, &oldProt);
    RtlAddFunctionTable(fnTable, 1, (DWORD64)jitBuf);
}

void* lookup_module_for_pc(void* pc) {
    void* base = NULL;
    return RtlPcToFileHeader(pc, &base);
}
