/* Near miss: a license client polls its server with the volume serial and
 * logs the reply; it never writes or launches a program. */
#include <windows.h>
#include <winhttp.h>
#include <stdio.h>

DWORD WINAPI license_thread(LPVOID arg) {
  DWORD serial = 0;
  GetVolumeInformationA("C:\\", NULL, 0, &serial, NULL, NULL, NULL, 0);
  wchar_t route[64];
  wsprintfW(route, L"/license/%08lx", serial);
  for (;;) {
    HINTERNET s = WinHttpOpen(L"client", 0, NULL, NULL, 0);
    HINTERNET c = WinHttpConnect(s, L"license.example.invalid", 443, 0);
    HINTERNET r = WinHttpOpenRequest(c, L"GET", route, NULL, NULL, NULL, WINHTTP_FLAG_SECURE);
    WinHttpSendRequest(r, NULL, 0, NULL, 0, 0, 0);
    WinHttpReceiveResponse(r, NULL);
    char reply[512] = {0};
    DWORD got = 0;
    WinHttpReadData(r, reply, sizeof reply - 1, &got);
    FILE *log = fopen("license.log", "a");
    fwrite(reply, 1, got, log);
    fclose(log);
    WinHttpCloseHandle(r);
    Sleep(3600000);
  }
  return 0;
}
