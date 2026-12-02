// Near miss: a certificate helper decodes a Base64 certificate, saves it and
// runs a fixed system tool on it. The command line is one literal held in a
// writable buffer, as CreateProcessW requires.
#include <windows.h>
#include <wincrypt.h>
#include <cstdio>
#include <vector>

void dump_certificate(const char *pem_body) {
  DWORD size = 0;
  CryptStringToBinaryA(pem_body, 0, CRYPT_STRING_BASE64, NULL, &size, NULL, NULL);
  std::vector<BYTE> der(size);
  CryptStringToBinaryA(pem_body, 0, CRYPT_STRING_BASE64, der.data(), &size, NULL, NULL);
  FILE *out = std::fopen("cert.cer", "wb");
  fwrite(der.data(), 1, size, out);
  std::fclose(out);
  STARTUPINFOW si = { sizeof si };
  PROCESS_INFORMATION pi = {};
  wchar_t cmd[] = L"certutil.exe -dump cert.cer";
  CreateProcessW(NULL, cmd, NULL, NULL, FALSE, 0, NULL, NULL, &si, &pi);
}
