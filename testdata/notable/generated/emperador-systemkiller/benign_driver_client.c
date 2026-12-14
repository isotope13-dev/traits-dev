#include <windows.h>
#include <tlhelp32.h>
#define IOCTL_DISK_QUERY 0x00070000
int main(void) {
    HANDLE h = CreateFileW(L"\\\\.\\PhysicalDrive0", GENERIC_READ, FILE_SHARE_READ, NULL, OPEN_EXISTING, 0, NULL);
    DWORD ret = 0, out = 0;
    DeviceIoControl(h, IOCTL_DISK_QUERY, NULL, 0, &out, sizeof(out), &ret, NULL);
    HANDLE snap = CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0);
    CloseHandle(snap);
    CloseHandle(h);
    return 0;
}
