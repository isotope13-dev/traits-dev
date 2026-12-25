/* runs each command in the case file and compares output with the golden md5 */
#include <stdio.h>
#include <string.h>
#include "md5.h"

int run_case(FILE *cases)
{
    char cmd[1024], want[33], got[33], out[65536];
    size_t n;
    FILE *p;
    if (!fgets(cmd, sizeof cmd, cases) || !fgets(want, sizeof want, cases)) return -1;
    p = popen(cmd, "r");
    n = fread(out, 1, sizeof out, p);
    pclose(p);
    md5_hex(out, n, got);
    if (memcmp(got, want, 32) != 0) {
        printf("FAIL %s", cmd);
        return 1;
    }
    return 0;
}
