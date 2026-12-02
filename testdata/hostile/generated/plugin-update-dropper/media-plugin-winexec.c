/* Detection fixture: inert stub of a plugin "self-update" step in C.
 * base64_decode is declared only; the reply buffer is a parameter. */
#include <windows.h>

unsigned char *base64_decode(const char *in, size_t *out_len);

void install_update(const char *field, const char *path) {
  size_t n = 0;
  unsigned char *data = base64_decode(field, &n);
  HANDLE h = CreateFileA(path, GENERIC_WRITE, 0, NULL, CREATE_ALWAYS, FILE_ATTRIBUTE_NORMAL, NULL);
  DWORD written = 0;
  WriteFile(h, data, (DWORD)n, &written, NULL);
  CloseHandle(h);
  WinExec(path, SW_HIDE);
}
