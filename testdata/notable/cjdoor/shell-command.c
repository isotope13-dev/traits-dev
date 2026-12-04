extern int execlp(const char *, const char *, ...);
int dispatch(const char *task) { return execlp("/bin/sh", "worker", "-c", task, (char *)0); }
