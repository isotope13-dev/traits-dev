#include <fcntl.h>
#include <unistd.h>
#include <stdio.h>
// A comment mentioning "uv__signal_tree" is not a lookup.
int inspect_signal_tree(int pid, long offset) {
  char path[64];
  snprintf(path, sizeof(path), "/proc/%d/mem", pid);
  int fd = open(path, O_RDONLY);
  unsigned long root;
  return pread(fd, &root, sizeof(root), offset);
}
