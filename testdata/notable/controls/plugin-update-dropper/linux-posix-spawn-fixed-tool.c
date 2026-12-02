/* Near miss: a converter decodes a blob, saves it executable for a test
 * harness, and runs a fixed system tool on it rather than the file itself. */
#include <spawn.h>
#include <stdio.h>
#include <sys/stat.h>

extern char **environ;
unsigned char *b64_decode(const char *in, size_t *out_len);

void inspect_blob(const char *field, char *path) {
  size_t n = 0;
  unsigned char *data = b64_decode(field, &n);
  FILE *f = fopen(path, "wb");
  fwrite(data, 1, n, f);
  fclose(f);
  chmod(path, 0755);
  pid_t pid;
  char *argv[] = { "file", path, NULL };
  posix_spawn(&pid, "/usr/bin/file", NULL, NULL, argv, environ);
}
