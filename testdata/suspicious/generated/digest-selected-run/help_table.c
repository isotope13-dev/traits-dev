#include <stdio.h>
#include <string.h>
#include "peers.h"

static char out[1400];

static const char *text_for(int topic)
{
    static const char *topics[] = {
        "peers <file>: read a peer list\n",
        "peer entry: name key, e.g.\n"
        "  hub 6f4b6612125fb3a0daecd2799dfd6c9c299424fd920f9b308110a2c1fbd8f443\n",
    };
    return topics[topic];
}

void help_show(int topic)
{
    strncpy(out, text_for(topic), sizeof out - 1);
    puts(out);
}

int peers_builtin(struct peers *p)
{
    char *line = strtok(out, "\n");
    while (line) { peers_add(p, line); line = strtok(NULL, "\n"); }
    return p->n;
}
