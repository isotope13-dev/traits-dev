#include <windows.h>
#include <winsvc.h>

int harden_own_agent_service(void) {
    SC_HANDLE hScm = OpenSCManagerW(NULL, NULL, SC_MANAGER_CONNECT);
    SC_HANDLE hSvc = OpenServiceW(hScm, L"MySecurityAgent", SERVICE_CHANGE_CONFIG);
    SERVICE_LAUNCH_PROTECTED_INFO info;
    info.dwLaunchProtected = SERVICE_LAUNCH_PROTECTED_ANTIMALWARE_LIGHT;
    ChangeServiceConfig2W(hSvc, SERVICE_CONFIG_LAUNCH_PROTECTED, &info);
    CloseServiceHandle(hSvc);
    CloseServiceHandle(hScm);
    return 0;
}
