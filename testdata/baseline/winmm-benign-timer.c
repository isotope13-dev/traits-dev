#include <windows.h>
#include <mmsystem.h>

void set_timer_precision(void) {
    timeBeginPeriod(1);
    DWORD now = timeGetTime();
    (void)now;
    timeEndPeriod(1);
}
