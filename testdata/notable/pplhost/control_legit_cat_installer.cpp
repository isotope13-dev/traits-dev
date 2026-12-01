#include <windows.h>
#include <wincrypt.h>
#include <winsvc.h>
#include <mscat.h>

int install_driver_catalog_and_service(void) {
    HCATADMIN hCatAdmin = NULL;
    static const GUID DRIVER_ACTION_VERIFY = {
        0xF750E6C3, 0x38EE, 0x11D1,
        {0x85, 0xE5, 0x00, 0xC0, 0x4F, 0xC2, 0x95, 0xEE}
    };
    if (!CryptCATAdminAcquireContext(&hCatAdmin, &DRIVER_ACTION_VERIFY, 0))
        return 1;
    CryptCATAdminAddCatalog(hCatAdmin, L"C:\\Drivers\\mydriver.cat", NULL, 0);
    CryptCATAdminReleaseContext(hCatAdmin, 0);

    SC_HANDLE hScm = OpenSCManagerW(NULL, NULL, SC_MANAGER_CONNECT);
    SC_HANDLE hSvc = OpenServiceW(hScm, L"MyStorageDriver", SERVICE_CHANGE_CONFIG | SERVICE_START);
    ChangeServiceConfigW(hSvc, SERVICE_NO_CHANGE, SERVICE_DEMAND_START, SERVICE_NO_CHANGE,
                         NULL, NULL, NULL, NULL, NULL, NULL, L"My Storage Driver");
    StartServiceW(hSvc, 0, NULL);
    return 0;
}
