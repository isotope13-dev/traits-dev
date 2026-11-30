#include <unistd.h>
void run(void) { execlp("/usr/bin/dbus-daemon", "dbus-daemon", "--nofork", 0); }
