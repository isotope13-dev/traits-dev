#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main(void) {
    static const char table[] = "abcdefghijklmnopqrstuvwxyz";
    char job[4096] = "id > /tmp/out";
    char tail[8] = {0};
    char target[64];
    srandom((unsigned)time(NULL) + 1);
    for (int i = 0; i < 7; i++) tail[i] = table[random() % 26];
    snprintf(target, sizeof target, "/tmp/anacron-%.7s", tail);
    FILE *out = fopen(target, "wb");
    if (!out) return 1;
    fwrite(job, 1, sizeof job, out);
    fclose(out);
    return 0;
}
