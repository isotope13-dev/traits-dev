#include <stdlib.h>
#include <stdio.h>
int main(int argc, char **argv) {
  char cmd[256];
  snprintf(cmd, sizeof cmd, "rm -f %s", argv[0]);
  system(cmd);
  system("rm -f /tmp/x /proc/self/exe");
  return 0;
}
