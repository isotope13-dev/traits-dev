#include <windows.h>
/* Attachment viewer: decodes, saves, opens visibly. */
void open_attachment(const char *b64, const wchar_t *path) {
  size_t n = 0;
  unsigned char *data = b64_decode(b64, &n);
  HANDLE h = CreateFileW(path, GENERIC_WRITE, 0, 0, CREATE_ALWAYS, FILE_ATTRIBUTE_NORMAL, 0);
  DWORD w = 0;
  WriteFile(h, data, (DWORD)n, &w, 0);
  CloseHandle(h);
  ShellExecuteW(0, L"open", path, 0, 0, SW_SHOWNORMAL);
}
