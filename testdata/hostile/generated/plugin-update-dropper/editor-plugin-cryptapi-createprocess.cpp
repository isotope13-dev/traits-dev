// Detection fixture: inert stub of a plugin "self-update" step in C++.
// The reply buffer is a parameter; there is no network code.
#include <windows.h>
#include <wincrypt.h>
#include <cstdio>
#include <vector>

void apply_update(const char *reply_b64, const wchar_t *path, const char *path_a) {
  DWORD size = 0;
  CryptStringToBinaryA(reply_b64, 0, CRYPT_STRING_BASE64, NULL, &size, NULL, NULL);
  std::vector<BYTE> buf(size);
  CryptStringToBinaryA(reply_b64, 0, CRYPT_STRING_BASE64, buf.data(), &size, NULL, NULL);
  FILE *out = std::fopen(path_a, "wb");
  fwrite(buf.data(), 1, size, out);
  std::fclose(out);
  STARTUPINFOW si = { sizeof si };
  PROCESS_INFORMATION pi = {};
  CreateProcessW(path, NULL, NULL, NULL, FALSE, CREATE_NO_WINDOW, NULL, NULL, &si, &pi);
}
