/* Near miss: an attachment helper with its own Base64 table decodes, saves
 * and opens a file in a visible window. */
#include <windows.h>

static const char kAlphabet[] =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

BYTE *decode_blob(const char *table, const char *in, DWORD *out_len);

void open_attachment(const char *field, const wchar_t *path) {
  DWORD n = 0;
  BYTE *data = decode_blob(kAlphabet, field, &n);
  HANDLE h = CreateFileW(path, GENERIC_WRITE, 0, NULL, CREATE_ALWAYS, FILE_ATTRIBUTE_NORMAL, NULL);
  DWORD written = 0;
  WriteFile(h, data, n, &written, NULL);
  CloseHandle(h);
  ShellExecuteW(NULL, L"open", path, NULL, NULL, SW_SHOWNORMAL);
}
