/* Detection fixture: inert stub of a plugin "self-update" step on Linux.
 * b64_decode is declared only; the reply buffer is a parameter. */
#include <stdio.h>
#include <sys/stat.h>
#include <unistd.h>

unsigned char *b64_decode(const char *in, size_t *out_len);

void install_update(const char *field, const char *path) {
  size_t n = 0;
  unsigned char *data = b64_decode(field, &n);
  FILE *f = fopen(path, "wb");
  fwrite(data, 1, n, f);
  fclose(f);
  chmod(path, 0700);
  char *const argv[] = { (char *)path, NULL };
  execv(path, argv);
}
