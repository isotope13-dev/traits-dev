#include <windows.h>
#include <string.h>
BOOL CALLBACK list_desktop(LPSTR name, LPARAM value) { return TRUE; }
int main(void) {
  unsigned char bytes[64] = {0};
  void *compiled = VirtualAlloc(NULL, sizeof(bytes), MEM_COMMIT|MEM_RESERVE, PAGE_READWRITE);
  memcpy(compiled, bytes, sizeof(bytes));
  DWORD old;
  VirtualProtect(compiled, sizeof(bytes), PAGE_EXECUTE_READ, &old);
  EnumDesktopsA(GetProcessWindowStation(), (DESKTOPENUMPROCA)list_desktop, 0);
  VirtualFree(compiled, 0, MEM_RELEASE);
  return 0;
}
