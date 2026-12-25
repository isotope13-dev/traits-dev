#include <crypt.h>
#include <shadow.h>
#include <string.h>
#include <unistd.h>
#include "login.h"

int check_password(const struct spwd *sp, const char *pass)
{
    const char *hash = crypt(pass, sp->sp_pwdp);
    return hash && strcmp(hash, sp->sp_pwdp) == 0;
}

void start_shell(const struct account *a, const char *command)
{
    if (command)
        execl(a->shell, a->shell, "-c", command, (char *)NULL);
    execl(a->shell, a->shell, (char *)NULL);
}
