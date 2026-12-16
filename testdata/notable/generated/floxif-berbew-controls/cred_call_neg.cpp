#include <windows.h>
#include <wincred.h>
bool read_saved(LPCWSTR target) {
    PCREDENTIALW cred = nullptr;
    if (CredReadW(target, CRED_TYPE_GENERIC, 0, &cred)) {
        CredFree(cred);
        return true;
    }
    return false;
}
