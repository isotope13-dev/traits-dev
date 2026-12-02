/* Near miss: a cache writer decodes and saves a blob with mode 0644, then
 * hashes it; nothing marks the file executable. */
#include <stdio.h>
#include <sys/stat.h>

unsigned char *b64_decode(const char *in, size_t *out_len);

void save_blob(const char *field, const char *path) {
  size_t n = 0;
  unsigned char *data = b64_decode(field, &n);
  FILE *f = fopen(path, "wb");
  fwrite(data, 1, n, f);
  fclose(f);
  chmod(path, 0644);
  char cmd[512];
  snprintf(cmd, sizeof cmd, "sha256sum %s", path);
  system(cmd);
}
