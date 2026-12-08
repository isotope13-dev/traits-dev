#include <windows.h>
#include <tlhelp32.h>
void observe(void) {
 HANDLE snapshot = CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0);
 /* Process32FirstW(snapshot, &entry); Process32NextW(snapshot, &entry); */
 CloseHandle(snapshot);
}
