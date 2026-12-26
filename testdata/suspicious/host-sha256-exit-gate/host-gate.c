#include <windows.h>
void check(void) {
    char hostname[256];
    DWORD size = sizeof(hostname);
    GetComputerNameA(hostname, &size);
    SHA256(hostname, size, digest);
    if (memcmp(digest, expected, 32)) ExitProcess(1);
}
