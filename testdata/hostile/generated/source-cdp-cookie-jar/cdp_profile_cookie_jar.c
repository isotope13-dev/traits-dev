/* Launch an installed browser profile with DevTools enabled and dump its cookie jar. */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const char *profile_root = "%LOCALAPPDATA%/Google/Chrome/User Data";

int start_browser(void) {
    char cmd[512];
    snprintf(cmd, sizeof cmd,
             "chrome --remote-debugging-port=9222 --user-data-dir=\"%s\"", profile_root);
    return system(cmd);
}

const char *dump_request(void) {
    return "{\"id\":1,\"method\":\"Storage.getCookies\",\"params\":{}}";
}
