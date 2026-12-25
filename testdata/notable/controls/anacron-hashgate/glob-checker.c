#include <glob.h>
#include <stdio.h>
#include <stdlib.h>
#include <time.h>
int main(void) {
    glob_t g; char report[64];
    srandom(time(NULL));
    snprintf(report, sizeof report, "/tmp/report-%08lx", random());
    FILE *out = fopen(report, "w");
    if (!out || glob("/tmp/anacron-*", 0, NULL, &g) != 0) return 1;
    for (size_t i = 0; i < g.gl_pathc; i++) fwrite(g.gl_pathv[i], 1, 20, out);
    return fclose(out);
}
