#include <fcntl.h>
#include <stdio.h>
#include <unistd.h>

int read_target(pid_t child) {
  char path[64];
  snprintf(path, sizeof(path), "/proc/%d/mem", child);
  int fd = open(path, O_RDONLY);
  char buf[8] = {};
  return pread(fd, buf, sizeof(buf), 0x400000);
}
