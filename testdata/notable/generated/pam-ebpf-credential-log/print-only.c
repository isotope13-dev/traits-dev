#include <stdio.h>

struct row { char username[32]; char password[64]; };

void show(struct row *e) {
    fprintf(stderr, "%s %s\n", e->username, e->password);
}
