#include <stdlib.h>
int main(void) {
  return system("sysctl -w kernel.yama.ptrace_scope=0");
}
