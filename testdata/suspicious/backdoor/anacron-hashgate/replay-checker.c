#include <stdio.h>
#include <stdlib.h>
#include <time.h>
#include <unistd.h>
int main(void) {
    char name[64];
    srandom(time(NULL));
    snprintf(name, sizeof name, "/tmp/anacron-%07lx", random());
    FILE *report = fopen("/var/log/anacron-check.log", "a");
    if (!report) return 1;
    if (access(name, F_OK) == 0) fwrite(name, 1, sizeof name, report);
    return fclose(report);
}
