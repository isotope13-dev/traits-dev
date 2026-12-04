#include <windows.h>
#include <string.h>
int main(void) {
  unsigned char code[64] = {0};
  void *arena;
  arena = (LPVOID)VirtualAlloc(NULL, sizeof(code), MEM_COMMIT|MEM_RESERVE, PAGE_READWRITE);
  memcpy(arena, code, sizeof(code));
  DWORD old;
  VirtualProtect(arena, sizeof(code), 0x04, &old);
  EnumDesktopsW(GetProcessWindowStation(), (DESKTOPENUMPROCW)arena, 0);
  VirtualFree(arena, 0, MEM_RELEASE);
  return 0;
}
