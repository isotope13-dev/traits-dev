#include <windows.h>
void protect(void *buffer) { DWORD old; VirtualProtect(buffer, 32, 4, &old); }
