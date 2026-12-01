#include <windows.h>
#include <stdint.h>

void query_tapi_handoff(void) {
    HKEY hk = NULL;
    DWORD valType = 0;
    BYTE buf[64] = {0};
    DWORD len = sizeof(buf);
    if (RegOpenKeyExW(HKEY_CURRENT_USER, L"Software\\Microsoft\\Windows\\CurrentVersion\\Telephony\\HandoffPriorities", 0, KEY_READ, &hk) == ERROR_SUCCESS) {
        RegQueryValueExW(hk, L"RequestMakeCall", NULL, &valType, buf, &len);
        RegCloseKey(hk);
    }
}
