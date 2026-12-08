#include <windows.h>
#include <tlhelp32.h>
#include <wchar.h>
void list_processes(void) {
 HANDLE snapshot = ::CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0);
 PROCESSENTRY32W entry = {0};
 entry.dwSize = sizeof(entry);
 if (::Process32FirstW(snapshot, &entry)) {
  do { wprintf(L"%ls\n", entry.szExeFile); }
  while (::Process32NextW(snapshot, &entry));
 }
 CloseHandle(snapshot);
}
