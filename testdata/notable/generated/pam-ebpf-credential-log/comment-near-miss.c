#include <stdio.h>
#include <sys/resource.h>

/* quoted dump, not a call: fprintf(stderr, "%s %s\n", e->username, e->password); */

void status(void) {
    fprintf(stderr, "probe attached\n");
}

void limits(void) {
    struct rlimit files = { .rlim_cur = RLIM_INFINITY, .rlim_max = RLIM_INFINITY };
    setrlimit(RLIMIT_NOFILE, &files);
    struct rlimit mem = { .rlim_cur = 8192, .rlim_max = 8192 };
    setrlimit(RLIMIT_MEMLOCK, &mem);
}

void attach(void *prog, const char *path, long offset) {
    bpf_program__attach_uprobe(prog, false, -1, path, offset);
}
