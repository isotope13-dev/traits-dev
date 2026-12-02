/* Detection fixture: inert stub of a plugin "self-update" step in C.
 * DecodeBase64 is declared only; the reply buffer is a parameter. */
#include <windows.h>

BYTE *DecodeBase64(const char *in, DWORD *out_len);

void install_update(const char *field, char *path) {
  DWORD n = 0;
  BYTE *data = DecodeBase64(field, &n);
  HANDLE h = CreateFileA(path, GENERIC_WRITE, 0, NULL, CREATE_ALWAYS, FILE_ATTRIBUTE_NORMAL, NULL);
  DWORD written = 0;
  WriteFile(h, data, n, &written, NULL);
  CloseHandle(h);
  STARTUPINFOA si = { sizeof si };
  PROCESS_INFORMATION pi;
  CreateProcessA(NULL, path, NULL, NULL, FALSE, CREATE_NO_WINDOW, NULL, NULL, &si, &pi);
}
