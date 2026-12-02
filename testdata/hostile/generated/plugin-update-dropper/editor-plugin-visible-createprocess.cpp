// Detection fixture: inert stub of a plugin "self-update" step in C++ that
// runs the decoded program in a normal window. The buffer is a parameter.
#include <windows.h>
#include <wincrypt.h>
#include <cstdio>
#include <vector>

void apply_update(const char *b64, const wchar_t *path, const char *path_a) {
  DWORD size = 0;
  CryptStringToBinaryA(b64, 0, CRYPT_STRING_BASE64, NULL, &size, NULL, NULL);
  std::vector<BYTE> buf(size);
  CryptStringToBinaryA(b64, 0, CRYPT_STRING_BASE64, buf.data(), &size, NULL, NULL);
  FILE *out = std::fopen(path_a, "wb");
  fwrite(buf.data(), 1, size, out);
  std::fclose(out);
  STARTUPINFOW si = { sizeof si };
  PROCESS_INFORMATION pi = {};
  CreateProcessW(path, NULL, NULL, NULL, FALSE, 0, NULL, NULL, &si, &pi);
}
